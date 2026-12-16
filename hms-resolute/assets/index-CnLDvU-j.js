(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const l1={storm:"M2 11q2.5-3 5 0t5 0t5 0t5 0M2 16q2.5-3 5 0t5 0t5 0t5 0M2 21q2.5-3 5 0t5 0t5 0t5 0M3 5l2-3m3 5 3-5m3 4 2-4m3 4 2-3",barque:"M3 16h18l-4 4H6z M11 3v13 M11 4L4 13h7 M14 5l5 8h-5z",bottle:"M5 6h8c3 0 3 3 5 3h4v6h-4c-2 0-2 3-5 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z M20 9v6 M5 21h10 M6 9h6",cutaway:"M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10M7.5 9v10m9-10v10",xray:"M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4M12 11v10 M3 17l9-4 9 4M12 3v10",pause:"M8 5v14M16 5v14",play:"M7 4v16l13-8z",plus:"M12 5v14M5 12h14",minus:"M5 12h14",reset:"M4 9a8.3 8.3 0 1 1 .8 8m-.8-8V3m0 6h6",tag:"M3 3h9l10 10-9 9L3 12zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",expand:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",contract:"M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3",close:"M5 5l14 14M19 5L5 19",flip:"M3 8h17l-4-4M21 16H4l4 4",eye:"M2 12Q12-3 22 12Q12 27 2 12M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.01",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",sails:"M3 18h18l-4 3H6zM12 2v16M4 15q5-6 6-11v11z M14 4q1 6 6 11h-6zM12 3h5l-2 2h-3",bell:"M4 18q3-2 3-9a5 5 0 0 1 10 0q0 7 3 9H4M11 4V2h2v2m-3 16q2 4 4 0M6 15h12",burst:"M12 2l2 7 6-5-3 7 6 2-7 2 3 6-6-4-3 6-1-7-7 2 5-6-5-4 7 1z",flag:"M5 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0M3 22h4",crew:"M15 8a3.4 3.4 0 1 1-6.8 0A3.4 3.4 0 1 1 15 8M5 20c0-8 14-8 14 0zM5 7q-4 3 0 6m14-6q4 3 0 6M2 19q0-3 3-4m17 4q0-3-3-4",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 .5M5 12l4 .5m6-3 4-.5m-4 3.5 4-.5",next:"M9 5l7 7-7 7",back:"M15 5l-7 7 7 7"};function ys(n){if(["ship","upper","lower","hold"].includes(n)){const t=n==="upper"?9:n==="lower"?13:17;return`<svg viewBox="0 0 24 22"><path d="M1 9q11 2 22 0l-4 7q-1 2-4 2H6q-3 0-4-4z"/>${n==="ship"?'<path d="M7 10V4m6 6V1m6 9V3M4 6h5m1-2h6m0 2h5"/>':`<path stroke-width="2.4" d="M${t===17?5:2} ${t}H${t===17?17:22}"/>`}</svg>`}return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${l1[n]}"/></svg>`}function F0(n){const t=Array.from({length:60},(s,o)=>`<path d="M50 7v${o%5?2:5}" transform="rotate(${o*6} 50 50)"/>`).join(""),e=Array.from({length:8},(s,o)=>`<g transform="rotate(${o*45} 50 50)"><path d="M50 50l-7-7 7-${o%2?19:39}z" fill="currentColor"/><path d="M50 50l7-7-7-${o%2?19:39}z"/></g>`).join("");return`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="37"/>${t}${n?'<g id="needle"><path d="M50 17l-8 39 8-5 8 5z" fill="currentColor"/><path d="M50 80l8-24-8-5-8 5z"/></g><text x="50" y="14">N</text>':e}<circle cx="50" cy="50" r="4" fill="currentColor"/></svg>`}function c1(){for(const n of document.querySelectorAll("[data-icon]"))n.innerHTML=ys(n.dataset.icon);for(const n of document.querySelectorAll(".rose"))n.innerHTML=F0(!1);document.getElementById("dial").innerHTML=F0(!0)}const ti=86400,Ke=3600,Ha=[{start:0,name:"Middle watch"},{start:4,name:"Morning watch"},{start:8,name:"Forenoon watch"},{start:12,name:"Afternoon watch"},{start:16,name:"First dog watch"},{start:18,name:"Last dog watch"},{start:20,name:"First watch"}];function Dh(n){const t=n%ti/Ke;let e=0;for(;e+1<Ha.length&&Ha[e+1].start<=t;)e++;const i=e+Math.floor(n/ti)*Ha.length,s=Ha[e],r=Math.floor((t-s.start)*2)||(s.start===18?4:8);return{name:s.name,number:i,on:i%2===0?"Port":"Starboard",bells:r}}const h1=["Captain","First lieutenant","Lieutenant","Lieutenant","Sailing master","Surgeon","Mate","Mate","Clerk in charge","French naval ensign"],u1=["Boatswain","Carpenter","Sailmaker","Cooper","Cook","Cook’s mate","Steward","Quartermaster","Quartermaster","Carpenter’s mate"],d1=["Captain of the foretop","Captain of the maintop","Able seaman","Able seaman","Ice quartermaster","Able seaman","Able seaman","Able seaman","Able seaman","Able seaman","Able seaman","Able seaman","Able seaman","Boatswain’s mate","Ordinary seaman","Ordinary seaman","Ship’s boy","Marine corporal","Royal Marine","Royal Marine"],O0="Edwin Thomas John William Henry James Samuel Robert Frederick George Nathan Arthur Charles Francis Joseph Alfred David Isaac Richard Walter Hugh Benjamin Daniel Alexander Albert Matthew Lewis Oliver Simon Jack".split(" "),f1="Harcourt Vale Cooke Foster Alden North Bell Hardy Pearce Girard Morrow Pike Finch Marsh Webb Brooks Perry Grange Collins Mills Bailey West Reed Martin Gale Clarke Watts Cross Dunn Shaw Elliott Brown Dodds Spencer Doyle Wilkes Wells Reeves Black Harris Oakes Scott Ford Lane Reid Holmes Wade Grey Baxter Cobb Evans Ellis Briggs Hunter Moore Leach Green Pratt Short Ward".split(" ");function p1(n){return n===0?27:n===9?7:n<6?12+n*9%11:n<20||n<30&&n%2===0?6+n*13%14:n<48?3+n*11%12:n<52?1+n%3:n<54?n-52:2+n%8}function m1(){return f1.map((n,t)=>{const e=h1[t]??u1[t-10]??d1[Math.floor((t-20)/2)];let i="sailor";t<10?i="officer":t>=54?i="marine":t===14||t===15?i="cook":[11,12,13,19].includes(t)&&(i="artisan");const s=[0,4,5,8,10,11,12,13,14,15,16,19].includes(t)?"Day duty":t%2===0?"Port":"Starboard";return{id:t,name:`${O0[(t*7+Math.floor(t/30)*9)%O0.length]} ${n}`,role:e,uniform:i,division:s,x:0,y:0,z:0,yaw:0,pose:"stand",deck:"upper",path:[],stride:0,bellSwing:0,station:{deck:"upper",point:[0,0,0],yaw:0,pose:"stand",task:"Reporting for duty",effort:0},energy:69+t*13%27,satiety:63+t*11%25,warmth:74+t*3%23,morale:72+t*17%24,health:100,lastMeal:0,lastDrink:0,lastSleep:0,sleepToday:0,workToday:0,lessons:0,mess:Math.floor(t/10),yearsAtSea:p1(t),thirst:12+t*7%19,wet:0,waiting:!1,fuel:0,rations:0,sick:!1,dutySince:0,history:[]}})}const g1=[7,12,17.5],Jf=900,Ih=.7,x1={name:"Breakfast",food:"porridge and cocoa",stove:"Making cocoa and porridge",colour:14268023},v1={name:"Dinner",food:"preserved beef and potatoes",stove:"Simmering the preserved beef",colour:9062704},_1={name:"Supper",food:"soup and ship’s biscuit",stove:"Making soup and ship’s biscuit",colour:11957558};function xc(n){const t=n%ti/Ke;return t<4||t>=15?_1:t<10?x1:v1}function ku(n){return n.station.activity==="meal"&&n.lastMeal>=n.dutySince}const ee={upper:0,lower:-2.22,hold:-4.72},qe={fore:11,main:-2.4,mizzen:-11.8},kn={fore:{lowerTop:13,crosstrees:21,topgallantTop:26,truck:29.5},main:{lowerTop:14,crosstrees:23,topgallantTop:28,truck:31},mizzen:{lowerTop:11,crosstrees:18,topgallantTop:22,truck:22}},uo=.21,go=[qe.fore-1.34,17,0],Cl=[1.25,3.45,5.65,7.85,10.05],Vl=Cl.length*6;function Qf(n){const t=Math.floor(n/Cl.length);return[Cl[n%Cl.length],ee.lower+1.657,(t<3?-1:1)*(2.05+.67*(t%3))]}const _o=[-7.7,-1,8.25],Wl={upper:"Upper deck",lower:"Lower deck",hold:"Hold & platforms"},Ga=[[-17.5,2.34],[-16,2.78],[-13,3.44],[-10,3.87],[-6,4.18],[-1,4.34],[5,4.32],[9,4.13],[12,3.8],[14,3.33],[15.5,2.59],[16.5,1.76],[17.5,.12]];function di(n){const t=Ga.findIndex(([r])=>r>=n);if(t<0)return 0;if(t===0)return Ga[0][1];const[e,i]=Ga[t-1],[s,o]=Ga[t];return i+(o-i)*(n-e)/(s-e)}function fi(n,t){const e=Math.max(0,-t),i=Math.min(1,e/6.28),s=Math.min(1,Math.max(0,(-n-10)/7.5)),o=Math.max(0,(n-11)/6.5);return di(n)*Math.sqrt(1-i**5)*(1-s**3*Math.min(1,e/3.8))*(1-o**3*i**2)}const Oe=Math.PI/2,oi=-Oe,Ge=Math.PI,Fe=0,Ie=.34,oe=.62,fo=.93;function lt(n,t,e,i,s,o="work",r=oe,a){return{deck:n,point:[t,ee[n],e],yaw:i,pose:o,task:s,effort:r,activity:a}}function jf(n,t,e){const i=qe[n],s=kn[n].lowerTop,o=t*(di(i)+uo),r=e&&n==="fore",a=r?[go[0]-.17,go[1]-.46,.42*t]:[e?i-.61:i,s+.12,t*.72],l=[[i-.38,0,o-t*.8],[i-.38,1.05,o],[i-.16,s+.12,t*.99]];return r&&l.push([go[0],a[1],t*.56]),e||l.push([i,s,t]),{deck:"upper",point:a,yaw:e?Oe:t>0?Ge:Fe,aloft:l,task:e?"Keeping ice lookout aloft":n==="fore"?"Working the fore topsail":"Working the main topsail",pose:e?"look":"haul",effort:e?oe:fo,activity:e?"observe":"reef"}}function B0(n,t){return n===0?lt("upper",14.75,-1.63,Oe,t?"Conning the anchor party":"Standing by to let go the bower","stand",oe):n<=2?lt("upper",12.87,n===1?-.63:.63,Oe,t?"Heaving at the windlass":"Checking the run of the cable","work",t?fo:oe,"windlass"):n===3?lt("upper",14.38,2.03,Fe,t?"Bringing the anchor to the cathead":"Clearing the starboard anchor","work",oe,"inspect"):lt("upper",14.28,-.41,Oe,t?"Flaking down the cable":"Veering the cable","kneel",oe,"splice")}function M1(n,t){if(t&&n===4)return lt("upper",-5.5,1.72,Oe,"Calling the braces","stand",Ie);const e=n%2?1:-1;if(n<4)return jf(n<2?"fore":"main",e,!1);if(n===4)return lt("upper",-5.5,1.72,Oe,"Directing the sail party","stand");const i=Math.floor((n-5)/2),s=[9.22,10.3,-3.24,-4.32,-12.8,13.45][i];return lt("upper",s,e*(i>=4?2.3:3.36),e>0?Fe:Ge,["Hauling the fore braces","Tending the fore sheets","Bracing the main yards","Hauling the main sheets","Tending the spanker","Tending the headsails"][i],"haul",fo)}function y1(n){if(n<4)return lt("upper",-11.35,[-2.35,-1.42,1.42,2.35][n],Oe,n===0?"Inspecting the divisions":"Taking the roll","stand",Ie);const t=(n-4)%4;return lt("upper",-9.84+Math.floor((n-4)/4)*1.49,[-2.97,-2.25,2.25,2.97][t],oi,"Standing to muster","stand",Ie)}function w1(n,t,e){const i=n%2?1:-1;if(n===3)return lt("upper",-12.24,-2.21,oi,"Checking the ship’s wake","look",Ie,"observe");if(n<4)return lt("upper",-10.42,i*2.42,Oe,"Keeping the officer’s watch","look",Ie,"observe");if(n===6||n===7)return lt("upper",-8.42,i*2.92,Oe,"Taking bearings on the ice","look",Ie,"survey");if(n===9)return t%4===1?lt("upper",-12.6,2.5,Ge,"Relaying signals to the squadron","stand",oe,"signal"):t%2===0?lt("upper",-6.63,2.61,oi,"Recording cloud and wind","work",Ie,"write"):lt("lower",-13.78,-.54,oi,"Comparing the barometer and thermometer","work",Ie,"inspect");if(n>=54)return n<56?lt("upper",-14.68,-1.75,Oe,"Supervising the sentries","stand",Ie,"guard"):n<58?lt("upper",-7.03,-1.16,oi,"Standing guard at the companion","stand",Ie):lt("upper",12.14,2.37,Oe,"Keeping the forward sentry","stand",Ie);const s=Math.floor((n-20)/2);if(e.sea.track.moored&&s>=0&&s<5)switch(s){case 0:return lt("upper",13.22,1.95,Oe,"Watching for the ice closing in","look",Ie,"observe");case 1:return lt("upper",-3.64,-2.2,oi,"Mending the harbour awning","kneel",oe,"stitch");case 2:return lt("upper",15.78,-.71,Oe,"Checking the shore fasts","stand",oe,"inspect");case 3:return lt("upper",2.81,-2.32,Ge,"Examining the boats’ gripes","kneel",oe,"splice");default:return lt("upper",-6.56,1.55,Ge,"Overhauling the climbing ropes","kneel",oe,"splice")}const o=Math.floor(t/2)%2===1;if(s===0||s===1||s===3||s===4){const r=s===0||s===3?"fore":"main";return s>=3===o?jf(r,i,!0):r==="fore"?lt("upper",9.91,-3.22,Ge,"Inspecting the foretop gear","kneel",oe,"splice"):lt("upper",-2.68,3.42,Fe,"Inspecting the maintop gear","kneel",oe,"splice")}if(s===2)return t%3===1&&e.sea.ice>.5?lt("upper",14.77,-2.09,Ge,"Casting the lead at the bow","stand",fo,"lead"):lt("upper",16.05,-.54,Oe,e.sea.mist>.55?"Listening for breakers in the mist":e.sea.ice>.15?"Watching the lead through the ice":"Watching for berg pieces","look",oe,"observe");if(s===16){const r=t%48;return r===16||r===37?lt("upper",-8.8,2.24,Fe,"Feeding the sledge dogs","kneel",oe,"dogs"):r===14||r===24||r===35?lt("lower",9.01,-1.16,Oe,"Carrying hot food to the messes","stand",oe,"service"):t%2===0?lt("lower",5.36,-1.29,Fe,"Cleaning the mess tables","work",oe,"scrub"):lt("upper",11.46,-.82,Fe,"Keeping the half-hour glass","stand",Ie)}switch((s-5+t)%11){case 0:return lt("upper",-15.3,.56,Ge,"Reading the binnacle","work",Ie);case 3:return lt("upper",10.31,3.19,Fe,"Checking the fore shrouds","haul");case 4:return lt("upper",-3.56,-3.38,Ge,"Coiling running rigging","kneel",oe,"splice");case 5:return e.stores.firebox<4.95&&e.stores.coal>0&&!e.people.some(r=>r.fuel>0)?lt("hold",1.75,-.91,Ge,"Filling the coal scuttle","kneel",oe,"coal"):lt("upper",-5.82,1.13,Ge,"Inspecting the capstan pawls","kneel",oe,"inspect");case 6:return e.stores.deckCleanliness>94?lt("upper",6.23,2.97,Fe,"Checking the davit falls","haul",oe):lt("upper",6.28,-2.6,Oe,e.stores.snowDepth>.35||e.sea.snow>.25?"Sweeping snow off the gangway":"Scrubbing the deck","kneel",fo,"scrub");case 7:return lt("upper",2.39,2.81,oi,"Splicing a worn line","kneel",oe,"splice");case 8:return e.stores.hullWater<12?lt("hold",-1.45,1.32,Ge,"Checking the pump well","kneel",oe,"inspect"):lt("upper",-.39,-1.955,Fe,"Taking a turn at the pumps","work",fo,"pump");case 9:return lt("hold",1.57,.82,Fe,"Inspecting the water tanks","kneel");case 10:return e.sea.track.moored?lt("upper",-14.4,1.89,oi,"Entering the anchor bearings","work",Ie,"write"):e.time%1800>240?lt("upper",-14.4,1.89,oi,"Recording the distance run","work",Ie,"write"):lt("upper",-16.82,1.7,oi,"Heaving the log for a 28-second glass","stand",oe,"chipLog");case 1:return lt("upper",4.91,3.44,Fe,"Checking the boat lashings");default:return lt("upper",12.81,-2.25,Fe,e.sea.temperature<0?"Clearing ice at the windlass":"Overhauling the anchor cable","kneel",fo)}}function b1(n,t,e){const i=t%2===0;switch(n){case 0:return i?lt("lower",-14.44,-.68,oi,"Reviewing the search charts","work",Ie,"read"):lt("upper",-11.1,-1.87,Oe,e.sea.ice>.2?"Surveying the pack ice":"Checking the horizon for land","look",Ie,"observe");case 4:return t%48===38?lt("lower",.17,0,Oe,"Teaching navigation at mess","stand",Ie,"teach"):i||e.sea.mist>.46?lt("lower",-9.67,-1.13,Fe,"Plotting the ship’s track","work",Ie,"write"):e.sea.cloud>.8?lt("upper",-9.74,-2.86,Ge,"Checking the compass bearing","look",oe,"survey"):lt("upper",-9.74,Math.sin(e.sea.sunlightAngle)>0?2.86:-2.86,Oe,"Measuring the sun’s altitude","look",oe,"sextant");case 5:return i?lt("lower",14.28,0,Fe,"Inspecting the sick berth","work",Ie):lt("lower",5.34,1.22,Fe,"Checking ventilation below","look",Ie);case 8:return i?lt("hold",9.71,-.79,Ge,"Checking the bread-room tally","work",Ie,"write"):lt("lower",-3.96,-1.04,Ge,"Writing the issue ledger","work",Ie,"write");case 10:return i?lt("upper",8.24,2.45,Oe,"Inspecting the standing rigging","look"):lt("upper",2.8,-2.34,oi,"Supervising deck work","stand",Ie);case 11:return e.stores.planking<97?lt("hold",-5.62,-.87,Ge,"Checking the ice strengthening","kneel",oe,"carpentry"):i?lt("hold",-5.81,.91,Fe,"Sounding the well","kneel",Ie,"inspect"):lt("hold",12.15,.37,Fe,"Repairing a sledge runner","work",oe,"carpentry");case 12:return e.stores.canvasCondition<97||!i?lt("upper",4.3,2.1,Fe,"Stitching a sail patch","kneel",oe,"stitch"):t%4===0?lt("hold",-10.1,-1.08,Ge,"Examining spare canvas","work",oe,"inspect"):lt("lower",7.25,-1.45,Ge,"Sewing canvas travelling boots","kneel",oe,"stitch");case 13:return lt("hold",i?-9.76:11.72,i?.83:-.86,i?Fe:Ge,"Checking cask hoops","kneel");case 14:{const s=t%48;return s===10?lt("lower",9.43,.64,Oe,"Lighting the galley range","kneel",oe):[16,26,36].includes(s)?lt("lower",10.84,1.22,Ge,"Scouring the copper pots","kneel",oe,"scrub"):e.stores.provisions>0&&(e.stores.pantry<3||[19,29,38].includes(s)&&e.stores.pantry+e.stores.inTransit<80)?lt("hold",9.32,.92,Fe,"Collecting flour and salt meat","work",oe,"draw"):e.stores.mealsReady>86?lt("lower",10.02,1.13,Ge,"Cleaning the galley range","kneel",oe,"scrub"):lt("lower",10.12,1.03,Ge,xc(e.time+Ke*.5).stove,"work",oe,"cook")}case 15:return e.stores.provisions>0&&(e.stores.pantry<36||i&&e.stores.pantry+e.stores.inTransit<90)?lt("hold",8.47,.92,Fe,"Drawing ship’s biscuit","work",oe,"draw"):e.stores.freshWater<32490&&e.sea.ice>.08?lt("lower",10.75,-1.32,Fe,"Melting ice for tea","work",oe,"melt"):lt("lower",10.75,-1.32,Fe,"Helping the cook portion rations","work",oe,"cook");case 16:return i?lt("lower",-11.36,1.15,Ge,"Setting the wardroom table"):lt("lower",-13.07,-.54,Ge,"Preparing the captain’s tea","work",Ie);default:return i?lt("hold",-3.6,-.88,Ge,"Checking the ice knees","kneel",oe,"carpentry"):lt("upper",6.88,2.47,Fe,"Mending the whaleboat","work",oe,"carpentry")}}const S1=[[-14.6,-1.59,1],[-10.05,-1.59,2.35],[-8.85,-1.59,2.35],[-6.35,-1.59,2.35],[-10.05,-1.59,-2.35],[-8.85,-1.59,-2.35],[-2.75,-1.59,-2.35],[-2.75,-1.59,2.35],[-3.95,-1.59,-2.35],[-6.35,-1.59,-2.35]];function z0(n,t){if(n<10)return{deck:"lower",point:S1[n],task:"Sleeping in cabin",pose:"sleep",effort:0,yaw:n===0?0:Oe};const e=n>=20?Math.floor((n-20)/2):20+n-10;for(let i=0;i<Vl;i++){const s=(e+i)%Vl;if(t.some(r=>r.id!==n&&r.station.hammock===s))continue;return{deck:"lower",point:Qf(s),task:"Sleeping in hammock",pose:"sleep",effort:0,yaw:0,hammock:s}}return Pl(t[n],Math.floor(t[n].dutySince/1800),!1,t)}function Pl(n,t,e,i){const s=n.id;if(s<10)return lt("lower",-10.86+.54*Math.floor(s/2),s%2?.9:-.9,s%2?Ge:Fe,e?"Dining in the wardroom":"Reading in the wardroom","sit",.12,e?"meal":"read");const o=n.station.messPlace??Math.floor(s/2)%20;let r=o;for(let p=0;p<20&&(r=(o+p)%20,!!i.some(g=>g!==n&&g.station.messPlace===r));p++)if(p===19)return lt("upper",-10.23+Math.floor((s-10)/2)*.795,s%2?3.18:-3.18,Oe,"Waiting for the next mess sitting","stand",Ie);const a=r%2?1:-1,l=Math.floor(r/2),c=.87+l*.645,h=(t+l)%4,u=a>0?Ge:Fe;if(!e&&t%48===39){const p=i.find(g=>g.station.activity==="fiddle");if((s===36||s===37||s===42||s===43||s===50||s===51)&&(!p||p===n)){const g=lt("lower",c,a*.9,u,"Playing a polka on the fiddle","sit",.23,"fiddle");return g.messPlace=r,g}if(p&&s%3!==0&&Math.abs(p.station.point[0]-c)<3.2){const g=lt("lower",c,a*.9,u,"Listening to the fiddle","sit",.09,"listen");return g.messPlace=r,g.partner=p.id,g}}const f=!e&&t%48===38&&n.yearsAtSea<=9&&i[4].station.activity==="teach";if(!e&&!f&&h===1&&a>0&&n.warmth>62&&n.wet<35)return lt("upper",(Math.floor((s-10)/6)-4)*1.72,(s%6<3?-1:1)*(1.85+.57*(s%3)),Oe,"Taking exercise on deck","stand",.26,"exercise");let d;return f?(d=lt("lower",c,a*.9,u,"Studying navigation with the master","sit",.12,"lesson"),d.partner=4):e||h===0?d=lt("lower",c,a*.9,u,e?"Eating at the mess table":"Playing draughts at mess","sit",.1,e?"meal":"play"):h===2?d=lt("lower",c,a*.9,u,n.wet>30?"Drying wet clothing":"Mending travelling clothes","sit",.15,"stitch"):h===1?d=lt("lower",c,a*.9,u,"Reading at mess","sit",.12,"read"):d=lt("lower",c,a*.9,u,"Writing a letter home","sit",.12,"write"),d.messPlace=r,d}function tp(n,t){const e=t%ti/Ke;if((t-n.lastMeal)/Ke<3)return!1;if(n.satiety<23)return!0;const s=n.id<10?0:(n.mess-1)%3;return g1.some(o=>e>=o+s/3&&e<o+1.45)}const E1=[17,18,24,25];function H0(n,t,e){const i=t[n==="Port"?18:17],s=t[n==="Port"?24:25];return i.sick&&s.sick?E1.find(o=>!t[o].sick)??-1:!s.sick&&(i.sick||tp(i,e)||i.station.activity==="meal"&&e-i.dutySince<Jf)?s.id:i.id}function G0(n,t){const{time:e,people:i}=t,s=t.watch.on,o=e%ti/Ke,r=Math.floor(e/1800),a=n.id;if(n.sick){if(n.station.infirmaryCot!==void 0)return n.station;for(let p=0;p<6;p++){if(i.some(v=>v.station.infirmaryCot===p))continue;const g=Math.floor(p/2),m=p%2?1:-1;return{deck:"lower",point:[[12.8,13.7,14.5][g],ee.lower+.62,m*[2.15,2.1,1.95][g]],task:"Resting under the surgeon’s care",pose:"sleep",effort:0,yaw:oi,infirmaryCot:p}}return{...z0(a,i),task:"Convalescing in own berth"}}if(n.rations>0)return n.station.activity==="draw"&&n.rations<16&&t.stores.provisions>0?n.station:lt("lower",a===14?9.37:10.75,a===14?1.1:-1.32,a===14?Ge:Fe,"Bringing provisions up to the galley","work",oe,"supply");if(n.fuel>0)return n.station.activity==="coal"&&n.fuel<3&&t.stores.coal>0?n.station:lt("hold",-4.5,-1.12,Fe,"Tending Sylvester’s stove","work",oe,"tend");if(a===17||a===18||a===24||a===25){if(a===H0(s,i,e))return t.sea.track.moored?lt("upper",14.42,-1.8,Oe,"Keeping the anchor watch","look",Ie,"observe"):lt("upper",-16.68,0,Oe,"Steering at the wheel","stand",oe,"steer");if(!t.sea.track.moored&&e%1800>=1680&&n.division!==s&&a===H0(Dh(e+120).on,i,e+120))return lt("upper",-16.27,-.91,Oe,"Standing by to relieve the helm","stand",Ie,"relieve")}if(n.station.activity==="meal"&&e-n.dutySince<Jf||n.station.activity==="drink"&&e-n.dutySince<125)return n.station;const l=n.division==="Day duty",c=l?o>=(a===14||a===15?5:7)&&o<20.5:s===n.division,h=tp(n,e),u=Math.floor(e/900),f=a===17||a===18,d=!c||f||(u+Math.floor(a/2))%4===0||n.satiety<20;if(h&&d&&t.stores.mealsReady>=1&&t.stores.freshWater>=Ih)return Pl(n,r,!0,i);if(a===5&&(c||n.energy>30)){const p=i.filter(g=>g.sick&&g.station.infirmaryCot!==void 0);if(p.length){const g=p[Math.floor(e/600)%p.length],[m,,x]=g.station.point,v=lt("lower",m,Math.sign(x)*1.02,x<0?Ge:Fe,"Attending the sick list","work",oe,"treat");return v.partner=g.id,v}}if(c&&f&&t.sea.track.moored)return lt("upper",-15.6,1.08,oi,"Watching the swing at anchor","look",Ie,"observe");if(c&&f)return lt("upper",-16.27,1.16,Oe,"Checking the course with the relief","stand",Ie,"relieve");if(n.thirst>50&&t.stores.freshWater>.35&&n.pose!=="sleep"&&d&&!i.some(p=>p!==n&&p.station.activity==="drink"))return lt("lower",8.98,1.04,Oe,"Taking water at the galley","stand",Ie,"drink");if(c&&(n.warmth<25||n.wet>85||l&&n.energy<22)){const p=Pl(n,r,!1,i);if(p.pose==="sit")return{...p,task:"Warming up below",activity:"read"}}return c?l?b1(a,r,t):w1(a,r,t):o>=20.5||o<6.5||n.energy<58||n.pose==="sleep"&&n.energy<85?z0(a,i):Pl(n,r,!1,i)}const $r=["upper","lower","hold"],Fu=[..._o.map(n=>({x:n,top:"upper",bottom:"lower"})),..._o.slice(1).map(n=>({x:n,top:"lower",bottom:"hold"}))];function cr(n,t){return[n.x+(t===n.top?.52:-.52),ee[t],0]}function T1(n,t,e,i){const s=[];let o=[n.x,n.y,n.z],r=n.deck;const a=n.station.aloft;if(a&&n.y>0){const f=t.aloft;if(f&&a[0][0]===f[0][0]&&a[0][2]===f[0][2]){for(let d=a.length-1;d>0;d--)a[d][1]<n.y&&a[d][1]>=t.point[1]&&s.push(a[d]);for(const d of f)d[1]>n.y&&s.push(d);return s.push(t.point),s}for(let d=a.length-1;d>=0;d--)a[d][1]<=n.y+.01&&s.push(a[d]);o=a[0],r="upper"}else if(n.y>0){for(const f of n.path)if(s.push(f),o=f,f[1]===0)break;r="upper"}else n.pose==="climb"&&n.path.length&&(o=n.path[0],s.push(o),r=$r.find(f=>ee[f]===o[1])??r);const l=t.aloft?.[0]??t.point;let c=$r.indexOf(r);const h=$r.indexOf(t.deck),u=Math.sign(h-c);for(;c!==h;){const f=$r[c+u],d=u>0?r:f;let p,g=1/0;for(const m of Fu){if(m.top!==d)continue;const v=(Math.hypot(o[0]-m.x,o[2])+Math.hypot(l[0]-m.x,l[2]))/1.3+2*(i?.get(m)??0);v<g&&(p=m,g=v)}if(!p)throw new Error(`No ladder from ${r} to ${f}`);i?.set(p,(i.get(p)??0)+1),e[r].passage(s,o,cr(p,r)),o=cr(p,f),s.push(o),r=f,c+=u}if(t.pose==="sleep"){const[f,,d]=l;e[r].passage(s,o,e[r].landing(f,d-Math.sign(d)*.31)),s.push(l)}else e[r].passage(s,o,l);return t.aloft&&s.push(...t.aloft.slice(1),t.point),s}function Va(n,t,e,i,s=!1,o){if(s)[n.x,n.y,n.z]=t.point,n.yaw=t.yaw,n.deck=t.deck,n.pose=t.pose,n.path=[];else{n.pose==="sleep"&&(n.y=ee[n.deck]);const r=!n.path.length&&n.x===t.point[0]&&n.y===t.point[1]&&n.z===t.point[2];n.path=r?[]:T1(n,t,i,o),r&&(n.pose=t.pose,n.yaw=t.yaw)}n.waiting=!1,n.station=t,n.dutySince=e,n.history.unshift({at:e,text:t.task}),n.history.length>12&&n.history.pop()}class A1{makeWay(t,e,i){for(const o of t){if(!o.path.length||o.y!==ee[o.deck]||o.path[0][1]!==o.y)continue;const r=o.path[0],a=r[0]-o.x,l=r[2]-o.z,c=Math.hypot(a,l);if(c<.18)continue;let h=.46*.46,u=0;for(const g of t){if(g===o||g.deck!==o.deck||g.y!==o.y)continue;const m=o.x-g.x,x=o.z-g.z,v=m*m+x*x;v>=h||(h=v,u=a*x-l*m)}if(h>=.46*.46)continue;const f=Math.min(.87*i,.028+.46-Math.sqrt(h))*(u<0?-1:1)/c,d=o.x-l*f,p=o.z+a*f;e[o.deck].canPass(d,p,r)&&(o.x=d,o.z=p)}}gates=new Map;reserved=new WeakMap;book(t,e,i,s,o,r){const a=t[e],l=this.reserved.get(a);if(l!==void 0)return l;const c=Math.round((i[0]+a[0])*50)+(Math.min(i[1],a[1])===ee.hold?5e3:0),h=Math.sign(a[1]-i[1]),u=this.gates.get(c);let f=u?Math.max(s,u.direction===h?u.next:u.clear):s;const d=Math.hypot(a[0]-i[0],a[1]-i[1]);if(a[1]===ee.lower){let p=0;for(let g=e+1;g<t.length&&p<4.5;g++){const m=t[g-1],x=t[g];if(x[1]!==m[1]){const v=f+d/o+p/r;f+=this.book(t,g,m,v,o,r)-v;break}p+=Math.hypot(x[0]-m[0],x[2]-m[2])}}return this.gates.set(c,{direction:h,next:f+1.22/o,clear:f+d/o+.35}),this.reserved.set(a,f),f}}function R1(n){n.pose=n.station.pose,n.yaw=n.station.yaw,n.deck=n.station.deck}function C1(n,t,e,i){for(n.waiting=!1;n.path.length&&t>0;){const s=n.path[0];if(n.path.length===1&&n.station.pose==="sleep"){n.path.pop(),[n.x,n.y,n.z]=s;break}const o=s[0]-n.x,r=s[1]-n.y,a=s[2]-n.z,l=Math.hypot(o,r,a);if(l===0){n.path.shift();continue}const c=Math.abs(r)>.002,h=n.sick?.79:n.fuel>0?1.03:1.39,u=(.72+.0028*n.energy)*(.95+.023*(n.id%5)),f=(c?.68:h)*u;if(!c&&s[1]<=0){let d=l;for(let p=1;p<n.path.length&&d<9;p++){const g=n.path[p-1],m=n.path[p];if(g[1]!==m[1]){if(!$r.some(T=>ee[T]===m[1]))break;const x=e-t+d/f,v=i.book(n.path,p,g,x,.68*u,f),y=v-x,b=.356*(v-e);if(y>0&&b>0&&d-b<Math.min(l,f*t)){const T=Math.max(0,d-b);n.x+=o*T/l,n.z+=a*T/l,n.stride+=T,n.waiting=!0,n.pose=T>1e-5?"walk":"stand",n.yaw=Math.atan2(o,a);return}break}d+=Math.hypot(m[0]-g[0],m[2]-g[2])}}if(c&&n.y===ee[n.deck]&&Math.max(n.y,s[1])<=0){const d=i.book(n.path,0,[n.x,n.y,n.z],e-t,f,h*u);if(d>=e){n.waiting=!0,n.pose="stand";return}t=Math.min(t,e-d)}if(n.stride+=Math.min(l,f*t),l>f*t){const d=f*t/l;n.x+=o*d,n.y+=r*d,n.z+=a*d,n.pose=c?"climb":"walk",n.yaw=Math.atan2(o,a)+(r<0?Math.PI:0);return}t-=l/f,[n.x,n.y,n.z]=s,n.path.shift(),n.y>=0?n.deck="upper":n.y===ee.lower?n.deck="lower":n.y===ee.hold&&(n.deck="hold")}n.path.length||R1(n)}const Vi=[{longitude:-69.4,latitude:75.79,name:"Off Cape York",region:"Baffin Bay"},{longitude:-71.56,latitude:76.3,name:"Edge of the pack",region:"Baffin Bay"},{longitude:-77.18,latitude:76.22,name:"Cape Horsburgh",region:"North Water"},{longitude:-78.74,latitude:75.785,name:"Off Jones Sound",region:"North Water"},{longitude:-78.82,latitude:74.74,name:"Cape Warrender",region:"North Water"},{longitude:-80.55,latitude:74.265,name:"Mouth of Lancaster Sound",region:"Lancaster Sound"},{longitude:-85.88,latitude:74.258,name:"Dundas Harbour abeam",region:"Lancaster Sound"},{longitude:-90.93,latitude:74.34,name:"Barrow Strait",region:"Barrow Strait"},{longitude:-91.95,latitude:74.6,name:"Beechey Island",region:"Barrow Strait"},{longitude:-91.98,latitude:74.68,name:"Erebus and Terror Bay",region:"Beechey Island"}];function Nh(n,t){return(n-t+540)%360-180}const V0=69,P1=62,L1=Math.PI/180;class D1{leg=1;direction=1;bearing=315;range=0;moored=!1;tack=0;crossTrack=0;legHeading=315;get destination(){return Vi[this.leg]}get finalLeg(){return this.leg===0||this.leg===Vi.length-1}get region(){return this.moored?this.destination.region:Vi[this.leg-this.direction].region}constructor(){this.measure(Vi[0].latitude,Vi[0].longitude),this.legHeading=this.bearing}measure(t,e){const i=this.destination,s=60*(i.latitude-t),o=60*(i.longitude-e)*Math.cos((i.latitude+t)*Math.PI/360);this.bearing=(Math.atan2(o,s)*180/Math.PI+360)%360,this.range=Math.hypot(o,s),this.crossTrack=this.range*Math.sin((this.legHeading-this.bearing)*L1)}courseToSteer(t,e){const i=Nh(this.bearing,t);if(!e||Math.abs(i)>(this.tack?V0+3:P1))return this.tack=0,this.bearing;const s=Math.min(.98,Math.max(.12,this.range*.19));return this.crossTrack>s?this.tack=-1:this.crossTrack<-s?this.tack=1:this.tack||(this.tack=i<0?-1:1),(t+this.tack*V0+360)%360}beginLeg(t,e){const i=Vi[this.leg-this.direction];this.measure(i.latitude,i.longitude),this.legHeading=this.bearing,this.tack=0,this.measure(t,e)}update(t,e){this.measure(t,e),!this.finalLeg&&this.range<1.04&&(this.leg+=this.direction,this.beginLeg(t,e))}castOff(t,e){this.direction*=-1,this.leg+=this.direction,this.moored=!1,this.beginLeg(t,e)}}const ia=10*Ke+840,Ve=Math.PI/180,er=1852,W0=er/Ke,I1=108,Pc=Math.sqrt(I1)*1.34,Ou=Math.PI*2;function ds(n){return["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"][Math.round(n/22.5)&15]}function sn(n,t,e){const i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)}function Xl(n,t){const e=Math.round(Math.abs(n)*60);return`${Math.floor(e/60)}°${String(e%60).padStart(2,"0")}′${t}`}function Bu(n){return-23.44*Ve*Math.cos(Ou*(225+n/ti)/365.25)}function ep(n,t){const e=Bu(n),i=t*Ve;return Math.asin(Math.sin(i)*Math.sin(e)-Math.cos(i)*Math.cos(e)*Math.cos(Ou*n/ti))}class N1{speed=6.7;distance=0;wind=0;windBearing=0;apparentWind=0;apparentAngle=0;heading=315;squadronCourse=315;consortBeam=452;consortLead=-91;rudder=0;leeway=0;heel=0;north=0;east=0;latitude=Vi[0].latitude;longitude=Vi[0].longitude;track=new D1;pressure=0;temperature=0;cloud=0;mist=0;snow=0;swell=0;ice=1;elevation=0;sunlightAngle=0;fixes=[];constructor(){this.weather(ia),this.relativeWind(),this.takeFix(ia)}takeFix(t){this.fixes.push({time:t,north:this.north,east:this.east,latitude:this.latitude,longitude:this.longitude}),this.fixes.length>49&&this.fixes.shift()}get report(){return this.snow>.22?"Snow in the mist":this.mist>.66?"Thick fog":this.wind<2.5?"Calm":this.mist>.35?"Low mist":this.wind>=21?"Strong breeze":this.cloud>.64?"Overcast":this.cloud>.32?"Broken cloud":"Fair"}get position(){return`${Xl(this.latitude,"N")} ${Xl(this.longitude,this.longitude<0?"W":"E")}`}weather(t){const e=t/Ke,i=e-ia/Ke,s=sn(e,16,31),o=sn(e,34,45),r=sn(e,20.8,24)*(1-sn(e,28,32)),a=Math.sin(i*.34+.21)*.66+Math.sin(i*.75)*.34,l=1.38*Math.sin(i*9.8)+.8*Math.sin(i*77.3)+.48*Math.sin(i*411.7);this.wind=Math.max(.1,19.8-7.6*s+2.4*a+o*(8.6*Math.sin(i*.307)+4.1*Math.sin(i*.885))+l),this.windBearing=149-57*s+8*Math.sin(i*1.36)+2.6*Math.sin(i*16)+o*(125*Math.sin(i*.13)+47*Math.sin(i*.378)),this.windBearing=(this.windBearing+360)%360,this.elevation=ep(t,this.latitude);const c=Ou*(t%ti/ti-.5),h=Bu(t),u=this.latitude*Ve;this.sunlightAngle=Math.PI+Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(u)-Math.tan(h)*Math.cos(u))-this.heading*Ve,this.pressure=1007.3+4.6*Math.cos(i*.23)-3.1*a-6.4*r,this.temperature=-.83+7.65*Math.sin(this.elevation)+1.1*a-r*1.2,this.cloud=Math.min(1,.79+.15*a+r*.3-o*.62*sn(Math.sin(i*.38),-.5,.72)),this.mist=Math.min(1,.1+.12*(1+Math.sin(i*1.44))+r*.69+o*.7*sn(Math.cos(i*.663),.12,.94)),this.snow=Math.max(r,o*sn(this.mist,.65,.88))*(1-sn(this.temperature,-.6,1.1));const f=1-sn(-this.east,17,54),d=sn(-this.longitude,91.23,91.99)*sn(this.latitude,74.44,74.68);this.ice=Math.max(f,d),this.swell=(.14+.034*this.wind)*(1-.59*this.ice)+.37*sn(e,21.8,23.5)*(1-sn(e,31,45))}relativeWind(){const t=(this.windBearing+180-this.heading)*Ve,e=this.wind*Math.cos(t)-this.speed,i=this.wind*Math.sin(t);this.apparentWind=Math.hypot(e,i),this.apparentAngle=Math.atan2(i,e)}get bestBrace(){return Math.max(-34*Ve,Math.min(34*Ve,-this.apparentAngle/2))}get pointOfSail(){const t=Math.abs(Math.sin((this.windBearing-this.heading)*Ve/2));return this.track.moored?"Moored":this.wind<1?"Becalmed":t<.49?"In irons":t<.61?"Close-hauled":t<.8?"Beam reach":t<.967?"Broad reach":"Running"}trimAt(t){const e=Math.cos(t-this.bestBrace);return Math.max(.045,e**3)}advance(t,e,i,s,o,r,a){if(this.weather(t),this.track.moored){this.rudder=0,this.heel=0,this.speed=0,this.relativeWind();return}const l=this.distance/er,h=this.track.courseToSteer(this.windBearing,i>.03&&this.wind>1)-this.leeway+this.ice*(1.7*Math.sin(l*.91)+.76*Math.sin(l*3)),u=r?Math.max(-1,Math.min(1,Nh(h,this.heading)*.54)):0;this.rudder+=(u-this.rudder)*(1-Math.exp(-e/4));const f=(.023*Math.sin(t*.038)+.014*Math.sin(t*.129))*this.swell,d=Math.min(1,this.speed/4),p=(1-d)*Math.sqrt(i)*Math.min(1,this.wind/9),g=this.rudder*(.38*d+.247*p);this.heading=(this.heading+e*(g+f)+360)%360,this.relativeWind();const m=Math.abs(Math.atan2(Math.sin((this.windBearing-this.heading)*Ve),Math.cos((this.windBearing-this.heading)*Ve))),x=sn(m,52*Ve,86*Ve)*(.86+.17*Math.sin(m)),v=this.wind*.465*x*Math.sqrt(i)*this.trimAt(s)*(.55+.0045*o),y=Pc*Math.tanh(v/Pc),M=(a?8.05:4.9)-2.9*this.mist,b=this.track.finalLeg?6*sn(this.track.range,.16,2.54)+.38:Pc,T=Math.min(b,y-Math.max(0,y-M)*this.ice),_=T>this.speed?62:37,w=this.speed;this.speed+=(T-w)*(1-Math.exp(-e/_));const P=(w+this.speed)*.5*e*W0;if(this.distance+=P,this.track.direction===1){this.squadronCourse+=Nh(this.track.bearing,this.squadronCourse)*(1-Math.exp(-e/330)),this.consortBeam=452+84*Math.sin(this.distance/2360);const L=i<.2||!r;this.track.leg>=8||L?this.consortLead+=e*W0*Math.min(this.wind*.34,L?5.7:.57):this.consortLead+=(-91+144*Math.sin(this.distance/1914)-this.consortLead)*(1-Math.exp(-e/1700))}const R=Math.sin(this.apparentAngle)*this.apparentWind;this.leeway=R*.17*i,this.heel+=(Math.max(-.175,Math.min(.175,R*this.apparentWind*i*4e-4))-this.heel)*(1-Math.exp(-e/11));const D=(this.heading+this.leeway)*Ve,U=P*Math.cos(D)/er,z=P*Math.sin(D)/er;this.north+=U,this.east+=z,this.latitude+=U/60,this.longitude+=z/(60*Math.cos(this.latitude*Ve)),this.track.update(this.latitude,this.longitude)}}const X0=32500,q0=.35,U1=8;function In(n){return Math.max(0,Math.min(100,n))}class k1{provisions;freshWater=X0;coal=3e4;firebox=6.2;pantry=48;inTransit=0;mealsReady;hullWater=28;storesHeat=16;canvasCondition=98;planking=99;deckCleanliness=89;snowDepth=0;wetDeck=.28;mealsServed=0;pumped=0;melted=0;capacity;constructor(t){this.capacity=t*1.5,this.mealsReady=t,this.provisions=t*365*3*3-this.mealsReady-this.pantry}get food(){return this.provisions+this.mealsReady+this.pantry+this.inTransit}advance(t,e,i){const s=i/Ke,o=Math.min(this.firebox,s*(.84+Math.max(0,5-t.temperature)*.064));this.firebox-=o;const r=t.temperature+(this.firebox>0?17.7:0)-t.wind*.08;this.storesHeat+=(r-this.storesHeat)*(1-Math.exp(-s*.78));const a=Math.max(0,t.apparentWind*e-17);this.canvasCondition=In(this.canvasCondition-e*s*(t.apparentWind*.018+a**2*.014)),this.planking=In(this.planking-t.speed*(.015+t.ice*.025)*s),this.deckCleanliness=In(this.deckCleanliness-(.87+t.wind*.069+t.snow*5)*s);const l=Math.min(this.snowDepth,s*Math.max(0,t.temperature)*2.8);this.snowDepth=Math.max(0,this.snowDepth-l+s*(5.1*t.snow-.022*t.wind));const c=t.swell*(.05+.033*t.speed),h=Math.max(0,t.temperature)*.14+t.apparentWind*.025;this.wetDeck=Math.min(1,Math.max(0,this.wetDeck+.24*l+s*(c*(1-this.wetDeck)-h*this.wetDeck))),this.hullWater+=(3.2+t.speed*.52+(100-this.planking)*.27+t.swell*1.3)*s}serve(t,e){this.mealsReady<1||this.freshWater<Ih||e-t.lastMeal<=Ke||(this.mealsReady--,this.mealsServed++,this.freshWater-=Ih,t.lastMeal=e,t.lastDrink=e,t.satiety=In(t.satiety+49),t.thirst=In(t.thirst-48),t.morale=In(t.morale+(this.firebox>0?2:1)))}work(t,e,i){const s=t.station.activity;switch(t.sick&&t.satiety<51&&this.serve(t,i),s){case"drink":i-t.lastDrink>300&&this.freshWater>=q0&&(this.freshWater-=q0,t.lastDrink=i,t.thirst=In(t.thirst-32));break;case"meal":this.serve(t,i);break;case"draw":{const o=Math.min(this.provisions,16-t.rations,e*138);this.provisions-=o,this.inTransit+=o,t.rations+=o;break}case"supply":{this.pantry+=t.rations,this.inTransit-=t.rations,t.rations=0;break}case"cook":{if(this.firebox<=0)break;const o=Math.min((t.role==="Cook"?30:11)*e,this.pantry,this.capacity-this.mealsReady);this.pantry-=o,this.mealsReady+=o;break}case"melt":{if(this.firebox<=0)break;const o=Math.min(36*e,X0-this.freshWater);this.melted+=o,this.freshWater+=o;break}case"coal":{const o=Math.min(this.coal,3-t.fuel,e*108);this.coal-=o,t.fuel+=o;break}case"tend":{const o=Math.min(t.fuel,U1-this.firebox,e*72);t.fuel-=o,this.firebox+=o;break}case"pump":{const o=Math.min(this.hullWater,e*45);this.hullWater-=o,this.pumped+=o;break}case"stitch":t.role==="Sailmaker"&&(this.canvasCondition=In(this.canvasCondition+e*1.13));break;case"carpentry":t.deck==="hold"&&(this.planking=In(this.planking+e*.53));break;case"scrub":t.deck==="upper"&&(this.deckCleanliness=In(this.deckCleanliness+e*6.7),this.snowDepth=Math.max(0,this.snowDepth-e*3.2));break}}sustain(t,e,i,s,o){const r=o/Ke,a=t.path.length===0,l=a?t.station.effort:t.pose==="climb"?1:.74,c=a&&t.pose==="sleep",h=a&&(t.pose==="sit"||c);a&&this.work(t,r,s),c?(t.lastSleep=s,t.sleepToday+=o):!h&&t.station.activity!=="exercise"&&(t.workToday+=o);const u=t.deck==="upper",f=i.swell*(t.x>9?2.8:1.25)+i.snow*24+i.mist*1.5;t.wet=In(t.wet+r*(u?f:-Math.max(1,this.storesHeat*(c?.62:.95))));const d=u?i.temperature-i.apparentWind*.15-(t.y>2?1.75:0):this.storesHeat-(t.deck==="hold"?4:0);t.energy=In(t.energy+r*(c?15.5:h?2.9:-2.7-l*4.75-t.wet*.01)),t.satiety=In(t.satiety-r*(4.1+l*2.18)),t.thirst=In(t.thirst+r*(3.7+l*3.3)),t.warmth=In(t.warmth+r*(d*.96-4.1+l*1.8-t.wet*.072+(c?2.6:0)));const p=t.energy<12||t.warmth<17||t.satiety<10||t.thirst>89;let g=0;if(a&&t.station.activity==="lesson"&&e[4].station.activity==="teach"&&!e[4].path.length&&(t.lessons+=o,g=1.5),a&&t.station.activity==="listen"&&t.station.partner!==void 0){const v=e[t.station.partner];v.station.activity==="fiddle"&&!v.path.length&&(g=2.2)}if(a&&t.station.activity==="play"&&t.station.partner!==void 0){const v=e[t.station.partner];!v.path.length&&v.station.activity==="play"&&(g=2.7)}t.morale=In(t.morale+r*(p?-6:c?.8:h?.42+g:l>.85?-1.4:-.52));const m=e[5],x=a&&t.station.infirmaryCot!==void 0&&m.station.activity==="treat"&&m.station.partner===t.id&&!m.path.length;t.health=In(t.health+r*(p?-8:t.sick?x?10:4:1.25))}}const np=[["Lion",5325883,14273454,1.05],["Shakings",8549477,15788503,.96],["Oosky",3157804,14866631,1.02],["Sophy",9929326,16247765,.9],["Jenny",12035469,16445660,.93],["Naps",5453089,8016178,.97]],Y0=[[-9.84,0,2.68],[-8.35,0,3.27],[-6.72,0,2.83],[-7.46,0,1.88],[-4.32,0,3.21],[-13.45,0,-2.22]],F1=[[-14.52,0,1.3],[-13.07,0,1.88],[-12.47,0,.81],[-14.25,0,-1.47],[-12.86,0,-1.65],[-13.43,0,-.76]],O1=[[-9.92,0,2.73],[-9.08,0,3.22],[-8.23,0,3.23],[-7.6,0,2.79],[-7.82,0,2.12],[-10.36,0,1.97]];class B1{name;coat;bib;size;id;x;z;yaw;hunger;phase=0;pose="rest";destination;path=[];remaining;turn=0;withHandler=!1;sheltered=!1;nextCheck=0;lastFed=8*Ke;constructor(t){this.id=t,[this.name,this.coat,this.bib,this.size]=np[t],this.destination=Y0[t],this.x=this.destination[0],this.z=this.destination[2],this.yaw=.39+t*2.21,this.hunger=17+t*2,this.remaining=3+t*9,t%2===0&&(this.pose="alert")}occupied(t,e,i,s){for(const o of i){if(o.deck==="upper"&&o.y===0&&(o.x-t)**2+(o.z-e)**2<.69**2)return!0;const r=o.station.point;if(r[1]===0&&(r[0]-t)**2+(r[2]-e)**2<.69**2)return!0}for(const o of s)if(o!==this&&(o.destination[0]-t)**2+(o.destination[2]-e)**2<.91**2)return!0;return!1}restingPlace(t,e,i,s){if(!this.occupied(t[0],t[2],i,s))return t;for(let o=0;o<32;o++){const r=(o+this.id)*2.399963,a=.82+.066*o,l=t[2]+Math.sin(r)*a;if(Math.abs(l)>3.72)continue;const c=e.upper.landing(t[0]+Math.cos(r)*a,l);if(!this.occupied(c[0],c[2],i,s))return c}return this.destination}advance(t,e,i,s,o,r,a,l){if(this.hunger=Math.min(100,this.hunger+t*4.4/Ke),this.remaining-=t,!i&&!o&&!this.path.length&&r>=this.nextCheck&&(this.nextCheck=r+1.4,this.occupied(this.x,this.z,a,l)&&(this.remaining=0)),o!==this.sheltered||i!==this.withHandler||this.remaining<=0&&!this.path.length){this.sheltered=o,this.turn++,this.withHandler=i;const c=!s&&!i&&(this.turn+this.id)%3===1,h=o?F1[this.id]:i?O1[this.id]:c?e.upper.landing(-11.1+this.id*1.56+Math.sin(this.turn*.48),2.43+.77*Math.cos(this.turn*2.31+this.id)):Y0[this.id],u=i||o?h:this.restingPlace(h,e,a,l);(u[0]!==this.destination[0]||u[2]!==this.destination[2])&&(this.path.length=0,e.upper.passage(this.path,[this.x,0,this.z],u),this.destination=u),this.remaining=s?270:39+(this.turn*47+this.id*41)%124,this.path.length||this.settle(s)}for(;t>0&&this.path.length;){const[c,,h]=this.path[0],u=Math.hypot(c-this.x,h-this.z),f=Math.min(u,t*1.62);if(u>0&&(this.pose="trot",this.yaw=Math.atan2(this.z-h,c-this.x),this.phase+=f*8.1,this.x+=(c-this.x)*f/u,this.z+=(h-this.z)*f/u),f<u)return;t-=u/1.62,this.path.shift(),this.path.length||this.settle(s)}this.pose==="feed"&&(this.lastFed=r,this.hunger=Math.max(0,this.hunger-t*.17),this.hunger===0&&(this.pose="alert"))}settle(t){this.withHandler?(this.yaw=Math.atan2(this.z-2.24,-8.8-this.x),this.pose=this.hunger>0?"feed":"alert"):(this.pose=t||(this.turn+this.id)%3===0?"rest":"alert",this.yaw=this.sheltered?.12:this.id*2.21+.63*Math.sin(this.turn*.76))}}function z1(){return np.map((n,t)=>new B1(t))}const Ll=28,H1=er*Ll/Ke;function Uh(n){return Math.floor(n/2)*1.32+n%2*.39}class G1{bellsSounded=0;lastLog=null;lastLatitude=null;logHand;turn=0;line=0;bellHand;strokeTime=0;get lineOut(){return this.logHand?this.line:0}ring(t,e,i){this.bellHand=i.find(s=>s.station.activity==="bell"&&!s.path.length&&!s.sick),this.strokeTime=t,this.bellsSounded=this.bellHand?e:0}swing(t){const e=this.bellHand;if(!e)return;const i=t-this.strokeTime;if(e.station.activity!=="bell"||i>=Uh(this.bellsSounded-1)+.39){e.bellSwing=0,this.bellHand=void 0;return}let s=0;for(let o=0;o<this.bellsSounded;o++){const r=i-Uh(o);r>=0&&r<.39&&(s=(o%2?-.28:.32)*Math.sin(Math.PI*r/.39))}e.bellSwing=s}stream(t,e,i,s){if(t!==this.logHand&&(this.logHand=t,this.turn=0,this.line=0),!t||this.turn>=Ll)return;const o=Math.min(i,Ll-this.turn);this.line+=s*o/i,this.turn+=o,this.turn>=Ll&&(this.lastLog={time:e-i+o,speed:Math.round(this.line/H1*4)/4})}meridian(t,e,i){if(t%ti!==12*Ke||e.path.length||e.station.activity!=="sextant"||i.cloud>.8||i.mist>.46)return;const s=ep(t,i.latitude)/Ve;if(s<=0)return;const o=Math.sin(i.distance*.033)*i.swell*.042,r=Math.round((s+o)*60)/60,a=Xl(90-r+Bu(t)/Ve,"N");return this.lastLatitude={time:t,latitude:a},`Meridian altitude ${Xl(r,"")}. Latitude by observation ${a}.`}}const $0=[-9,-7,7,9],Z0=(n,t)=>(n+t)/2;class V1{squares=new Int8Array(64);port;starboard;turn=1;winner=0;moveCount=0;nextMove=0;continuing=-1;quiet=0;options=[];constructor(t,e,i){this.port=t,this.starboard=e,this.reset(i)}reset(t){this.turn=1,this.nextMove=t+14,this.winner=this.quiet=this.moveCount=0,this.continuing=-1,this.squares.fill(0);for(let e=0;e<64;e++){const i=e>>3;(e+i)%2===1&&(this.squares[e]=i<3?1:i>=5?-1:0)}}legal(t,e,i){const s=t+e*(i?2:1);return s<0||s>=64||this.squares[s]!==0||Math.abs((s&7)-(t&7))>2||Math.abs(this.squares[t])===1&&e*this.turn<0?!1:!i||this.squares[Z0(t,s)]*this.turn<0}choices(t){this.options.length=0;for(let e=0;e<64;e++)if(!(this.squares[e]*this.turn<=0||this.continuing!==-1&&e!==this.continuing))for(const i of $0)this.legal(e,i,t)&&this.options.push({from:e,to:e+i*(t?2:1),capture:t})}advance(t){if(t<this.nextMove)return;if(this.winner||this.quiet>=60){this.reset(t);return}if(this.choices(!0),this.options.length||this.choices(!1),!this.options.length){this.winner=this.turn>0?this.starboard:this.port,this.nextMove=t+60;return}const e=(this.port*11+this.starboard*7+this.moveCount*17+Math.floor(t/60))%this.options.length,{from:i,to:s,capture:o}=this.options[e],r=this.squares[i];this.squares[i]=0;const a=(s<8||s>=56)&&Math.abs(r)===1;if(this.squares[s]=a?2*this.turn:r,o&&(this.squares[Z0(i,s)]=0),this.moveCount++,this.quiet=o||a?0:this.quiet+1,o&&!a&&$0.some(l=>this.legal(s,l,!0))){this.continuing=s,this.nextMove=t+4;return}this.continuing=-1,this.turn*=-1,this.nextMove=t+9+(this.moveCount*17+this.port+this.starboard)%24}}const Mo={fore:{height:17.1,span:5.75,turn:.9},main:{height:18.4,span:6.2,turn:1}},gs=1.52,hr=.424,fa=1.104;function ip(n){const t=Math.max(0,Math.min(1,(n-.35)/.32));return 2.78*(1-t*t*(3-2*t))}function K0(n,t,e,i,s){n[0]=t+gs+Math.sin(i)*s-Math.cos(i)*hr,n[1]=e-fa,n[2]=Math.cos(i)*s+Math.sin(i)*hr}function J0(n,t,e){const i=n.aloft,s=Math.sign(i[0][2]),o=i[0][0]>0?"fore":"main",{height:r,span:a,turn:l}=Mo[o],c=e*l,h=r-ip(t);K0(i[3],qe[o],h,c,s*1.19),K0(n.point,qe[o],h,c,s*a*.54),n.yaw=Math.PI/2+c}const kh=[{name:"Furled",description:"Gather the sails and drift.",spread:0},{name:"Storm sail",description:"Reduce canvas for heavy weather.",spread:.35},{name:"Working sail",description:"Carry a moderate spread of canvas.",spread:.68},{name:"Full sail",description:"Set every available sail.",spread:1}];function xo(n,t=!1){const e=String(Math.floor(n/Ke)%24).padStart(2,"0"),i=String(Math.floor(n/60)%60).padStart(2,"0"),s=String(Math.floor(n)%60).padStart(2,"0");return t?`${e}:${i}:${s}`:`${e}:${i}`}const W1=new Intl.DateTimeFormat("en-GB",{month:"short",timeZone:"UTC"});function Fh(n){const t=new Date(Date.UTC(1852,7,2+Math.floor(n/ti)));return`${t.getUTCDate()} ${W1.format(t)} ${t.getUTCFullYear()}`}function Ar(n){return n.yearsAtSea*.65+n.energy*.09+n.warmth*.03+n.lessons/Ke*.15}class X1{people=m1();dogs=z1();observations=new G1;log=[];sea=new N1;stores=new k1(this.people.length);time=ia;watch=Dh(this.time);spread=1;brace=-11*Ve;order=null;salutes=0;cable=0;nextApproach=0;activeTasks=new Float64Array(this.people.length);ordered=new Set;traffic=new A1;nextRound=new Float64Array(this.people.length);nextBell=Math.ceil(ia/1800)*1800;calledForBell=!1;paths;weatherReport=this.sea.report;openWater=!1;lastIssue=0;board=new Map;constructor(t){this.paths=t;for(const e of this.people)e.lastMeal=(7+e.mess*.12)*Ke,e.lastDrink=e.lastMeal,e.lastSleep=e.division===this.watch.on?7.83*Ke:6.33*Ke,Va(e,G0(e,this),this.time,t,!0),this.nextRound[e.id]=this.time+30+e.id*2,this.activeTasks[e.id]=this.time+e.id%8;this.pairPlayers(),this.note("North-west under sail amongst loose ice. A strong breeze from the south-east."),this.note(`${this.watch.on} watch on deck. All ${this.people.length} aboard.`)}get sailName(){return kh.find(t=>Math.abs(t.spread-this.spread)<.001)?.name??"Part set"}get ready(){return this.order?.kind==="salute"&&this.order.completed}get progress(){const t=this.order;return t?.6*t.arrived/t.party.length+.4*Math.min(1,t.work/t.duration):0}note(t){this.log.unshift({time:this.time,text:t}),this.log.length>160&&this.log.pop()}sailParty(t,e){const i=t.find(r=>r.role==="Boatswain")??t.find(r=>r.role==="Boatswain’s mate")??t.find(r=>r.role==="Mate");if(!i)return[];const s=t.filter(r=>r!==i&&r.id>=20&&r.id<52&&!r.station.aloft&&r.y<=0&&r.fuel===0&&r.station.activity!=="steer"&&r.station.activity!=="relieve"),o=[];if(!e){s.sort((r,a)=>Ar(a)-Ar(r));for(const r of[20,21,22,23]){let a=s.findIndex(l=>l.id===r);if(a<0&&(a=s.findIndex(l=>l.id===r+6)),a<0&&(a=s.findIndex(l=>l.id>=30&&l.id<48)),a<0)return[];o.push(...s.splice(a,1))}}return s.sort((r,a)=>+(a.division===this.watch.on)-+(r.division===this.watch.on)||Ar(a)-Ar(r)),s.length<4?[]:[...o,i,...s.slice(0,e?8:12)]}issue(t,e=this.spread,i=this.brace){return this.callParty(t,e,i)}callParty(t,e,i){if(this.order)return!1;const s=t==="sail"&&this.sea.track.moored&&e>0,o=this.people.filter(u=>!u.sick);let r=o,a="Muster all hands",l=13;const c=e===this.spread;if(t==="sail"){if(c&&i===this.brace&&!s)return!1;r=this.sailParty(o,c),l=(c?12:29)+Math.abs(this.spread-e)*42+Math.abs(this.brace-i)*16,a=c?"Brace the yards":`Set ${kh.find(u=>u.spread===e).name.toLowerCase()}`,s&&(a="Weigh anchor and make sail",l+=53*this.cable)}else t==="anchor"?(r=this.sailParty(o,!0).slice(0,5),a="Let go the starboard bower",l=40):t==="salute"&&(r=o.filter(u=>u.id>=54||u.id===6),a="Ready the salute",l=6);if(!r.length)return!1;this.order={kind:t,party:r,initialCable:this.cable,name:a,arrived:0,work:0,completed:!1,duration:l,initialSpread:this.spread,initialBrace:this.brace,targetSpread:e,targetBrace:i};const h=new Map;return r.forEach((u,f)=>{this.ordered.add(u.id);const d=t==="anchor"?B0(f,!1):s&&f>=r.length-4?B0(f-r.length+5,!0):t==="sail"?M1(f+(c?4:0),c):t==="muster"?y1(u.id):lt("upper",1.25+f*1.12,2.45,0,"Standing by for the salute","salute",.22);d.activity==="reef"&&J0(d,this.spread,this.brace),Va(u,d,this.time,this.paths,!1,h)}),this.note(`${a}. ${r.length} called away.`),!0}fire(){return this.ready?(this.salutes++,this.note("Cannon salute sounded across the bay."),this.release(!1),!0):!1}report(t){const e=G0(t,this);if(e.aloft&&this.order?.kind==="sail"&&!this.ordered.has(t.id)&&!t.station.aloft){this.nextRound[t.id]=this.time+30;return}(t.station.task!==e.task||!t.station.point.every((i,s)=>i===e.point[s]))&&(Va(t,e,this.time,this.paths),this.activeTasks[t.id]=this.time+30+t.id%13),this.nextRound[t.id]=[17,18,24,25].includes(t.id)?(Math.floor(this.time/30)+1)*30:this.time+106+t.id%11*4}release(t=!0){if(!this.order)return;t&&(this.note("Stand down. Return to ordinary duties."),this.nextApproach=this.time+120);const{party:e}=this.order;this.ordered.clear(),this.order=null;for(const i of e)this.report(i);this.pairPlayers()}workOrder(t){const e=this.order;if(!e||e.completed)return;let i=0,s=0;for(const a of e.party)a.path.length||(i++,s+=.48+a.energy*.002+a.warmth*.001+a.morale*.0016+Math.min(18,Ar(a))*.011);if(e.arrived=i,i!==e.party.length)return;const o=e.kind==="sail"?1+this.sea.snow*.28+Math.max(0,this.sea.apparentWind-14)*.013:1;e.work+=t*s/(i*o);const r=Math.min(1,e.work/e.duration);if(e.kind==="sail"){this.sea.track.moored&&e.targetSpread>0&&(this.cable=e.initialCable*(1-r));const a=Math.min(1,r*1.45),l=e.targetBrace===e.initialBrace?r:Math.max(0,(r-.14)/.86);this.spread=e.initialSpread*(1-l)+e.targetSpread*l,this.brace=e.initialBrace*(1-a)+e.targetBrace*a;for(const c of e.party)c.station.activity==="reef"&&(J0(c.station,this.spread,this.brace),[c.x,c.y,c.z]=c.station.point,c.yaw=c.station.yaw)}if(!(r<1))if(e.completed=!0,e.kind==="sail")this.spread=e.targetSpread,this.brace=e.targetBrace,this.sea.track.moored&&this.spread>0?(this.sea.track.castOff(this.sea.latitude,this.sea.longitude),this.note(`Anchor aweigh. Making for ${this.sea.track.destination.name} under ${this.sailName.toLowerCase()}.`),this.nextRound.fill(this.time)):this.note(`${this.sailName}. Yards at ${Math.round(this.brace/Ve)}°. Sail party dismissed.`),this.release(!1);else if(e.kind==="anchor")this.sea.track.moored=!0,this.sea.speed=0,this.sea.track.tack=0,this.nextRound.fill(this.time),this.note(`${this.sea.track.destination.name}. Anchor down. Anchor watch set.`),this.release(!1);else if(e.kind==="muster"){const a=this.people.length-i;this.note(`Roll called. ${i} present${a?`, ${a} on the sick list`:". All accounted for"}.`)}else this.note("Salute party ready. Awaiting the captain’s word.")}medicalRounds(t){if(!t.sick&&t.health<58)t.sick=!0,this.note(`${t.name} placed on the sick list.`),this.ordered.has(t.id)&&(this.note("Party stood down to take a sick hand below."),this.release(!1));else if(t.sick&&t.health>=90)t.sick=!1,this.note(`${t.name} passed fit for duty.`);else return;if(this.nextRound[t.id]=this.time,this.nextRound[5]=this.time,[17,18,24,25].includes(t.id))for(const e of[17,18,24,25])this.nextRound[e]=this.time}patrol(t){const{activity:e,point:i}=t.station,s=t.deck;let o,r;if(e==="exercise"){const a=Math.floor((t.id-10)/6)*.63;o=t.x<0?10.5-a:-10.15+a,r=t.z}else if(e==="guard")o=t.x<0?11.9:-14.68,r=-1.55;else if(e==="service")o=t.x>7?1.32:i[0],r=-1.35;else return;this.paths[s].passage(t.path,[t.x,ee[s],t.z],[o,ee[s],r]),this.activeTasks[t.id]=this.time+(e==="exercise"?19:64)+t.id%6}pairPlayers(){this.board.clear();for(const t of this.people){const e=t.station;if(e.activity==="listen"&&e.partner!==void 0&&this.people[e.partner].station.activity!=="fiddle"&&(e.partner=void 0,e.activity="read",e.task="Reading at mess",this.nextRound[t.id]=this.time),e.activity!=="play"||e.messPlace===void 0)continue;const i=e.messPlace>>1,s=this.board.get(i);if(s){const o=e.messPlace%2===0?t.id:s.id,r=o===t.id?s.id:t.id,a=e.game;(!a||a.port!==o||a.starboard!==r)&&(e.game=new V1(o,r,this.time)),s.station.game=e.game,e.partner=s.id,s.station.partner=t.id,this.board.delete(i)}else this.board.set(i,t)}for(const t of this.board.values())t.station.partner=void 0,t.station.game=void 0}callBellHand(){this.calledForBell=!0;const t=this.people.find(e=>e.role==="Ship’s boy"&&e.division===this.watch.on&&!e.sick&&!this.ordered.has(e.id))??this.people.find(e=>e.role==="Able seaman"&&e.deck==="upper"&&e.division===this.watch.on&&!e.sick&&!e.station.aloft&&e.station.activity!=="steer"&&e.station.activity!=="relieve"&&!e.fuel&&!this.ordered.has(e.id));t&&(Va(t,lt("upper",11.51,-.225,Math.PI/2,"Standing by to strike the bell","stand",.28,"bell"),this.time,this.paths),this.nextRound[t.id]=this.nextBell+6)}strikeBell(){const t=this.watch;this.watch=Dh(this.time),this.calledForBell=!1,this.nextBell+=1800,this.nextRound.fill(this.time),this.observations.ring(this.time,this.watch.bells,this.people);for(const r of this.people)r.station.activity==="bell"&&(this.nextRound[r.id]=this.time+6);const e=this.observations.meridian(this.time,this.people[4],this.sea);e&&this.note(e);const i=this.sea,s=this.people.some(r=>!r.path.length&&(r.station.activity==="steer"||r.station.activity==="observe"));if(s&&this.sea.takeFix(this.time),this.time%ti===0)for(const r of this.people)r.workToday=0,r.sleepToday=0;s?this.observations.bellsSounded?this.watch.number!==t.number?this.note(`${this.watch.name}. ${this.watch.on} division takes the deck. Course ${ds(i.heading)}, ${i.position} by reckoning.`):i.report!==this.weatherReport?this.note(`${i.report}. Wind ${ds(i.windBearing)} ${i.wind.toFixed(0)} kn. Glass ${(i.pressure/33.864).toFixed(2)} in.`):this.note(`${this.watch.bells} ${this.watch.bells===1?"bell":"bells"}. ${i.wind.toFixed(0)} kn of wind, ${i.speed.toFixed(1)} kn through the water.`):this.note(`No hand at the bell. Course ${ds(i.heading)}, ${i.position} by reckoning.`):this.note("No observation at the bell. The watch is away from its stations."),this.weatherReport=i.report;const o=this.time%ti/Ke;if([8.5,13.5,19].includes(o)){const r=this.stores.mealsServed-this.lastIssue;this.lastIssue=this.stores.mealsServed,this.note(`${r} portions issued since ${o===8.5?"supper":o===13.5?"breakfast":"dinner"}. ${Math.floor(this.stores.mealsReady)} ready in the galley.`)}o===19&&!this.people[4].sick&&!this.ordered.has(4)&&this.note("The master calls the evening navigation class at the mess table.")}advance(t){for(;t>0;){const e=Math.min(t,this.order&&!this.order.completed?1:10,this.nextBell-this.time);this.time+=e,t-=e;let i=!1,s=!1,o=!1,r=!1;this.time>=this.nextBell&&this.strikeBell(),!this.calledForBell&&this.time>=this.nextBell-60&&this.callBellHand(),this.observations.swing(this.time);let a;for(const p of this.people){if(!this.ordered.has(p.id)&&this.time>=this.nextRound[p.id]&&(this.report(p),o=!0),!p.path.length&&this.time>=this.activeTasks[p.id]&&this.patrol(p),p.path.length&&C1(p,e,this.time,this.traffic),!p.path.length){const g=p.station.activity;g==="play"&&p.station.game?.port===p.id&&!this.people[p.station.game.starboard].path.length&&p.station.game.advance(this.time),g==="steer"&&(i=!0),g==="chipLog"&&(a=p),g==="sextant"&&(p.yaw=Math.PI/2-this.sea.sunlightAngle),g==="dogs"&&(r=!0),g==="observe"&&p.x>8&&(s=!0)}this.stores.sustain(p,this.people,this.sea,this.time,e),(p.station.activity==="supply"&&!p.rations||p.station.activity==="tend"&&!p.fuel||p.station.activity==="draw"&&p.rations>=16||p.station.activity==="coal"&&p.fuel>=3)&&(this.nextRound[p.id]=this.time),this.medicalRounds(p)}this.traffic.makeWay(this.people,this.paths,e);const l=this.order?.kind==="muster",c=this.time%ti<6*Ke||this.time%ti>21*Ke||l;for(const p of this.dogs)p.advance(e,this.paths,r,c,l,this.time,this.people,this.dogs);o&&this.pairPlayers();const h=this.sea.track;h.moored&&!(this.order?.kind==="sail"&&this.order.targetSpread>0)&&(this.cable=Math.min(1,this.cable+e/12)),this.workOrder(e);const u=h.destination,f=h.tack,d=this.sea.distance;if(this.sea.advance(this.time,e,this.spread,this.brace,this.stores.canvasCondition,i,s),this.observations.stream(a,this.time,e,this.sea.distance-d),this.stores.advance(this.sea,this.spread,e),h.tack&&f!==h.tack&&i){const p=h.tack>0?"port":"starboard";this.note(`Wind ahead. Standing on the ${p} tack for ${h.destination.name}.`)}u!==h.destination&&this.note(`${u.name}. Altering course ${ds(h.bearing)} for ${h.destination.name}.`),!h.moored&&h.finalLeg&&h.range<.46&&!this.order&&this.time>=this.nextApproach&&(this.spread>0?this.issue("sail",0,0):this.sea.speed<.18&&this.callParty("anchor",0,this.brace)),!this.openWater&&this.sea.ice===0&&(this.openWater=!0,this.note("Cleared the loose ice. Entering the North Water under the watch of the foretop."))}}}const zu="187",nr={ROTATE:0,DOLLY:1,PAN:2},jo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},q1=0,Q0=1,Y1=2,sa=1,$1=2,Zr=3,yo=0,Xn=1,tn=2,ir=0,sr=1,pa=2,j0=3,td=4,Z1=5,Jo=100,K1=101,J1=102,Q1=103,j1=104,tg=200,eg=201,ng=202,ig=203,sp=204,op=205,sg=206,og=207,rg=208,ag=209,lg=210,cg=211,hg=212,ug=213,dg=214,Oh=0,Bh=1,zh=2,ma=3,Hh=4,Gh=5,Vh=6,Wh=7,Hu=0,fg=1,pg=2,xs=0,rp=1,ap=2,lp=3,cp=4,hp=5,up=6,dp=7,fp=300,ur=301,ga=302,Lc=303,Dc=304,wo=1e3,fs=1001,Xh=1002,Un=1003,mg=1004,Wa=1005,vn=1006,Ic=1007,Li=1008,hi=1009,pp=1010,mp=1011,xa=1012,Gu=1013,es=1014,Di=1015,Fi=1016,Vu=1017,Wu=1018,dr=1020,gp=35902,xp=35899,vp=1021,_p=1022,Ki=1023,Ys=1026,Hs=1027,Ia=1028,Xu=1029,$s=1030,qu=1031,Yu=1033,Dl=33776,Il=33777,Nl=33778,Ul=33779,qh=35840,Yh=35841,$h=35842,Zh=35843,Kh=36196,Jh=37492,Qh=37496,jh=37488,tu=37489,ql=37490,eu=37491,nu=37808,iu=37809,su=37810,ou=37811,ru=37812,au=37813,lu=37814,cu=37815,hu=37816,uu=37817,du=37818,fu=37819,pu=37820,mu=37821,gu=36492,xu=36494,vu=36495,_u=36283,Mu=36284,Yl=36285,yu=36286,gg=3200,$l=0,xg=1,Os="",Wn="srgb",Zl="srgb-linear",Kl="linear",He="srgb",Nc=7680,vg=519,_g=512,Mg=513,yg=514,Mp=515,wg=516,bg=517,yp=518,wp=519,bp=35044,Na=35048,ed="300 es",Ii=2e3,va=2001;function Sg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Eg(){const n=Jl("canvas");return n.style.display="block",n}const nd={};function Ql(...n){const t="THREE."+n.shift();console.log(t,...n)}function Sp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Sp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function De(...n){n=Sp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function or(...n){const t=n.join(" ");t in nd||(nd[t]=!0,jt(...n))}function Tg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Ag={[Oh]:Oh,[zh]:Vh,[Hh]:Hh,[ma]:Gh,[Bh]:Bh,[Vh]:zh,[Wh]:Wh,[Gh]:ma};class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let id=1234567;const oa=Math.PI/180,_a=180/Math.PI;function Es(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function $u(n,t){return(n%t+t)%t}function Rg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cg(n,t,e){return n!==t?(e-n)/(t-n):0}function ra(n,t,e){return(1-e)*n+e*t}function Pg(n,t,e,i){return ra(n,t,1-Math.exp(-e*i))}function Lg(n,t=1){return t-Math.abs($u(n,t*2)-t)}function Dg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ig(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ng(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ug(n,t){return n+Math.random()*(t-n)}function kg(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(id=n);let t=id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Og(n){return n*oa}function Bg(n){return n*_a}function zg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Hg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ep(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),h=r((t+i)/2),u=o((t-i)/2),f=r((t-i)/2),d=o((i-t)/2),p=r((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(n,t){if(t.constructor===Float32Array)return n;const e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ku(n,t){if(t.constructor===Float32Array)return n;const e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Xe={DEG2RAD:oa,RAD2DEG:_a,generateUUID:Es,clamp:pe,euclideanModulo:$u,mapLinear:Rg,inverseLerp:Cg,lerp:ra,damp:Pg,pingpong:Lg,smoothstep:Dg,smootherstep:Ig,randInt:Ng,randFloat:Ug,randFloatSpread:kg,seededRandom:Fg,degToRad:Og,radToDeg:Bg,isPowerOfTwo:zg,ceilPowerOfTwo:Hg,floorPowerOfTwo:Ep,setQuaternionFromProperEuler:Gg,normalize:Ku,denormalize:Zu},w0=class w0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};w0.prototype.isVector2=!0;let ot=w0;class wn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=o[r+0],d=o[r+1],p=o[r+2],g=o[r+3];if(u!==g||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);x=Math.sin(x*v)/y,a=Math.sin(a*v)/y,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+g*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+g*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=o[r],f=o[r+1],d=o[r+2],p=o[r+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(o/2),f=l(i/2),d=l(s/2),p=l(o/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(o-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(r-s)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const b0=class b0{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),h=2*(a*e-o*s),u=2*(o*i-r*e);return this.x=e+l*c+r*u-a*h,this.y=i+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};b0.prototype.isVector3=!0;let A=b0;const Uc=new A,sd=new wn,S0=class S0{constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],g=s[0],m=s[3],x=s[6],v=s[1],y=s[4],M=s[7],b=s[2],T=s[5],_=s[8];return o[0]=r*g+a*v+l*b,o[3]=r*m+a*y+l*T,o[6]=r*x+a*M+l*_,o[1]=c*g+h*v+u*b,o[4]=c*m+h*y+u*T,o[7]=c*x+h*M+u*_,o[2]=f*g+d*v+p*b,o[5]=f*m+d*y+p*T,o[8]=f*x+d*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*o,d=c*o-r*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*r)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*o-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(r*e-i*o)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};S0.prototype.isMatrix3=!0;let re=S0;const kc=new re,od=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){const n={enabled:!0,workingColorSpace:Zl,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===He&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===He&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Kl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zl]:{primaries:t,whitePoint:i,transfer:Kl,toXYZ:od,fromXYZ:rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:i,transfer:He,toXYZ:od,fromXYZ:rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}const Ce=Vg();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Co;class Wg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Co===void 0&&(Co=Jl("canvas")),Co.width=t.width,Co.height=t.height;const s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Co}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=vs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xg=0;class Ju{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Fc(s[r].image)):o.push(Fc(s[r]))}else o=Fc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}let qg=0;const Oc=new A;class qn extends Zs{constructor(t=qn.DEFAULT_IMAGE,e=qn.DEFAULT_MAPPING,i=fs,s=fs,o=vn,r=Li,a=Ki,l=hi,c=qn.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Es(),this.name="",this.source=new Ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=fp;qn.DEFAULT_ANISOTROPY=1;const E0=class E0{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,b=(x+1)/2,T=(h+f)/4,_=(u+g)/4,w=(p+m)/4;return y>M&&y>b?y<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(y),s=T/i,o=_/i):M>b?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=T/s,o=w/s):b<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),i=_/o,s=w/o),this.set(i,s,o,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};E0.prototype.isVector4=!0;let Je=E0;class Yg extends Zs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=new qn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ju(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Yg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Tp extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $g extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const gc=class gc{constructor(t,e,i,s,o,r,a,l,c,h,u,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,h,u,f,d,p,g,m)}set(t,e,i,s,o,r,a,l,c,h,u,f,d,p,g,m){const x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=o,x[5]=r,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Po.setFromMatrixColumn(t,0).length(),o=1/Po.setFromMatrixColumn(t,1).length(),r=1/Po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,p=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*a,e[4]=p*a-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-p,e[6]=g+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*a,e[4]=-r*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*h,e[9]=g-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=a*h,g=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){const f=r*l,d=r*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zg,t,Kg)}lookAt(t,e,i){const s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Ps.crossVectors(i,li),Ps.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Ps.crossVectors(i,li)),Ps.normalize(),Xa.crossVectors(li,Ps),s[0]=Ps.x,s[4]=Xa.x,s[8]=li.x,s[1]=Ps.y,s[5]=Xa.y,s[9]=li.y,s[2]=Ps.z,s[6]=Xa.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],x=i[14],v=i[3],y=i[7],M=i[11],b=i[15],T=s[0],_=s[4],w=s[8],P=s[12],R=s[1],D=s[5],U=s[9],z=s[13],L=s[2],O=s[6],X=s[10],B=s[14],tt=s[3],Y=s[7],Q=s[11],it=s[15];return o[0]=r*T+a*R+l*L+c*tt,o[4]=r*_+a*D+l*O+c*Y,o[8]=r*w+a*U+l*X+c*Q,o[12]=r*P+a*z+l*B+c*it,o[1]=h*T+u*R+f*L+d*tt,o[5]=h*_+u*D+f*O+d*Y,o[9]=h*w+u*U+f*X+d*Q,o[13]=h*P+u*z+f*B+d*it,o[2]=p*T+g*R+m*L+x*tt,o[6]=p*_+g*D+m*O+x*Y,o[10]=p*w+g*U+m*X+x*Q,o[14]=p*P+g*z+m*B+x*it,o[3]=v*T+y*R+M*L+b*tt,o[7]=v*_+y*D+M*O+b*Y,o[11]=v*w+y*U+M*X+b*Q,o[15]=v*P+y*z+M*B+b*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15],v=l*d-c*f,y=a*d-c*u,M=a*f-l*u,b=r*d-c*h,T=r*f-l*h,_=r*u-a*h;return e*(g*v-m*y+x*M)-i*(p*v-m*b+x*T)+s*(p*y-g*b+x*_)-o*(p*M-g*T+m*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-i*(o*h-a*l)+s*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=e*a-i*r,y=e*l-s*r,M=e*c-o*r,b=i*l-s*a,T=i*c-o*a,_=s*c-o*l,w=h*g-u*p,P=h*m-f*p,R=h*x-d*p,D=u*m-f*g,U=u*x-d*g,z=f*x-d*m,L=v*z-y*U+M*D+b*R-T*P+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return t[0]=(a*z-l*U+c*D)*O,t[1]=(s*U-i*z-o*D)*O,t[2]=(g*_-m*T+x*b)*O,t[3]=(f*T-u*_-d*b)*O,t[4]=(l*R-r*z-c*P)*O,t[5]=(e*z-s*R+o*P)*O,t[6]=(m*M-p*_-x*y)*O,t[7]=(h*_-f*M+d*y)*O,t[8]=(r*U-a*R+c*w)*O,t[9]=(i*R-e*U-o*w)*O,t[10]=(p*T-g*M+x*v)*O,t[11]=(u*M-h*T-d*v)*O,t[12]=(a*P-r*D-l*w)*O,t[13]=(e*D-i*P+s*w)*O,t[14]=(g*y-p*b-m*v)*O,t[15]=(h*b-u*y+f*v)*O,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,f=o*c,d=o*h,p=o*u,g=r*h,m=r*u,x=a*u,v=l*c,y=l*h,M=l*u,b=i.x,T=i.y,_=i.z;return s[0]=(1-(g+x))*b,s[1]=(d+M)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+x))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+y)*_,s[9]=(m-v)*_,s[10]=(1-(f+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=Po.set(s[0],s[1],s[2]).length();const a=Po.set(s[4],s[5],s[6]).length(),l=Po.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Ei.copy(this);const c=1/r,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Ii,l=!1){const c=this.elements,h=2*o/(e-t),u=2*o/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let p,g;if(l)p=o/(r-o),g=r*o/(r-o);else if(a===Ii)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===va)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Ii,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let p,g;if(l)p=1/(r-o),g=r/(r-o);else if(a===Ii)p=-2/(r-o),g=-(r+o)/(r-o);else if(a===va)p=-1/(r-o),g=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};gc.prototype.isMatrix4=!0;let ae=gc;const Po=new A,Ei=new ae,Zg=new A(0,0,0),Kg=new A(1,1,1),Ps=new A,Xa=new A,li=new A,ad=new ae,ld=new wn;class ai{constructor(t=0,e=0,i=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Ap{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jg=0;const cd=new A,Lo=new wn,os=new ae,qa=new A,Rr=new A,Qg=new A,jg=new wn,hd=new A(1,0,0),ud=new A(0,1,0),dd=new A(0,0,1),fd={type:"added"},t2={type:"removed"},Do={type:"childadded",child:null},Bc={type:"childremoved",child:null};class xe extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new A,e=new ai,i=new wn,s=new A(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new re}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ap,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.premultiply(Lo),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Rr,qa,this.up):os.lookAt(qa,Rr,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(os),this.quaternion.premultiply(Lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(De("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),Do.child=t,this.dispatchEvent(Do),Do.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t2),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),Do.child=t,this.dispatchEvent(Do),Do.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xe.DEFAULT_UP=new A(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class se extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e2={type:"move"};class zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class St{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=$u(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Hc(r,o,t+1/3),this.g=Hc(r,o,t),this.b=Hc(r,o,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Wn){function i(o){o!==void 0&&parseFloat(o)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){const i=Rp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return Ce.workingToColorSpace(Hn.copy(this),t),Math.round(pe(Hn.r*255,0,255))*65536+Math.round(pe(Hn.g*255,0,255))*256+Math.round(pe(Hn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,o=Hn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Wn){Ce.workingToColorSpace(Hn.copy(this),t);const e=Hn.r,i=Hn.g,s=Hn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Ya);const i=ra(Ls.h,Ya.h,e),s=ra(Ls.s,Ya.s,e),o=ra(Ls.l,Ya.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new St;St.NAMES=Rp;class Qu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new Qu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cp extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ti=new A,rs=new A,Gc=new A,as=new A,Io=new A,No=new A,pd=new A,Vc=new A,Wc=new A,Xc=new A,qc=new Je,Yc=new Je,$c=new Je;class yi{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ti.subVectors(t,e),s.cross(Ti);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Ti.subVectors(s,e),rs.subVectors(i,e),Gc.subVectors(t,e);const r=Ti.dot(Ti),a=Ti.dot(rs),l=Ti.dot(Gc),c=rs.dot(rs),h=rs.dot(Gc),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(r*h-a*l)*f;return o.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,as.x),l.addScaledVector(r,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return qc.setScalar(0),Yc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,i),$c.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(qc,o.x),r.addScaledVector(Yc,o.y),r.addScaledVector($c,o.z),r}static isFrontFacing(t,e,i,s){return Ti.subVectors(i,e),rs.subVectors(t,e),Ti.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ti.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return yi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Io.subVectors(s,i),No.subVectors(o,i),Vc.subVectors(t,i);const l=Io.dot(Vc),c=No.dot(Vc);if(l<=0&&c<=0)return e.copy(i);Wc.subVectors(t,s);const h=Io.dot(Wc),u=No.dot(Wc);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(Io,r);Xc.subVectors(t,o);const d=Io.dot(Xc),p=No.dot(Xc);if(p>=0&&d<=p)return e.copy(o);const g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(No,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return pd.subVectors(o,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(pd,a);const x=1/(m+g+f);return r=g*x,a=f*x,e.copy(i).addScaledVector(Io,r).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ks{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ai):Ai.fromBufferAttribute(o,r),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Za.subVectors(this.max,Cr),Uo.subVectors(t.a,Cr),ko.subVectors(t.b,Cr),Fo.subVectors(t.c,Cr),Ds.subVectors(ko,Uo),Is.subVectors(Fo,ko),eo.subVectors(Uo,Fo);let e=[0,-Ds.z,Ds.y,0,-Is.z,Is.y,0,-eo.z,eo.y,Ds.z,0,-Ds.x,Is.z,0,-Is.x,eo.z,0,-eo.x,-Ds.y,Ds.x,0,-Is.y,Is.x,0,-eo.y,eo.x,0];return!Zc(e,Uo,ko,Fo,Za)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,Uo,ko,Fo,Za))?!1:(Ka.crossVectors(Ds,Is),e=[Ka.x,Ka.y,Ka.z],Zc(e,Uo,ko,Fo,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ls=[new A,new A,new A,new A,new A,new A,new A,new A],Ai=new A,$a=new Ks,Uo=new A,ko=new A,Fo=new A,Ds=new A,Is=new A,eo=new A,Cr=new A,Za=new A,Ka=new A,no=new A;function Zc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){no.fromArray(n,o);const a=s.x*Math.abs(no.x)+s.y*Math.abs(no.y)+s.z*Math.abs(no.z),l=t.dot(no),c=e.dot(no),h=i.dot(no);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mn=new A,Ja=new ot;let n2=0;class en extends Zs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bp,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.array)}}class Pp extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lp extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xt extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}}const i2=new Ks,Pr=new A,Kc=new A;class Ao{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):i2.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);const e=Pr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Kc)),this.expandByPoint(Pr.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let s2=0;const mi=new ae,Jc=new xe,Oo=new A,ci=new Ks,Lr=new Ks,Rn=new A;class me extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sg(t)?Lp:Pp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new re().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ci.min,Lr.min),ci.expandByPoint(Rn),Rn.addVectors(ci.max,Lr.max),ci.expandByPoint(Rn)):(ci.expandByPoint(Lr.min),ci.expandByPoint(Lr.max))}ci.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Rn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(Oo.fromBufferAttribute(t,c),Rn.add(Oo)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new A,l[P]=new A;const h=new A,u=new A,f=new A,d=new ot,p=new ot,g=new ot,m=new A,x=new A;function v(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,D),d.fromBufferAttribute(o,P),p.fromBufferAttribute(o,R),g.fromBufferAttribute(o,D),u.sub(h),f.sub(h),p.sub(d),g.sub(d);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[P].add(m),a[R].add(m),a[D].add(m),l[P].add(x),l[R].add(x),l[D].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,R=y.length;P<R;++P){const D=y[P],U=D.start,z=D.count;for(let L=U,O=U+z;L<O;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new A,b=new A,T=new A,_=new A;function w(P){T.fromBufferAttribute(s,P),_.copy(T);const R=a[P];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),b.crossVectors(_,R);const U=b.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,R=i.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new A,o=new A,r=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new en(f,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class o2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bp,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function md(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const $n=new A;class jl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?vc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ql("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ql("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.data.array)}}const Qc=new A,r2=new A,a2=new re;class Ci{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Qc.subVectors(i,e).cross(r2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Qc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||a2.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let l2=0;class Ts extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=sr,this.side=yo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=op,this.blendEquation=Jo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nc,this.stencilZFail=Nc,this.stencilZPass=Nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ju extends Ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bo;const Dr=new A,zo=new A,Ho=new A,Go=new ot,Ir=new ot,Dp=new ae,Qa=new A,Nr=new A,ja=new A,gd=new ot,jc=new ot,xd=new ot;class Ip extends xe{constructor(t=new ju){if(super(),this.isSprite=!0,this.type="Sprite",Bo===void 0){Bo=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new o2(e,5);Bo.setIndex([0,1,2,0,2,3]),Bo.setAttribute("position",new jl(i,3,0,!1)),Bo.setAttribute("uv",new jl(i,2,3,!1))}this.geometry=Bo,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zo.setFromMatrixScale(this.matrixWorld),Dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zo.multiplyScalar(-Ho.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;tl(Qa.set(-.5,-.5,0),Ho,r,zo,s,o),tl(Nr.set(.5,-.5,0),Ho,r,zo,s,o),tl(ja.set(.5,.5,0),Ho,r,zo,s,o),gd.set(0,0),jc.set(1,0),xd.set(1,1);let a=t.ray.intersectTriangle(Qa,Nr,ja,!1,Dr);if(a===null&&(tl(Nr.set(-.5,.5,0),Ho,r,zo,s,o),jc.set(0,1),a=t.ray.intersectTriangle(Qa,ja,Nr,!1,Dr),a===null))return;const l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:yi.getInterpolation(Dr,Qa,Nr,ja,gd,jc,xd,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function tl(n,t,e,i,s,o){Go.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ir.x=o*Go.x-s*Go.y,Ir.y=s*Go.x+o*Go.y):Ir.copy(Go),n.copy(t),n.x+=Ir.x,n.y+=Ir.y,n.applyMatrix4(Dp)}const cs=new A,th=new A,el=new A,nl=new A;class _c{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){th.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(th);const o=t.distanceTo(e)*.5,r=-this.direction.dot(el),a=nl.dot(this.direction),l=-nl.dot(el),c=nl.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*l-a,f=r*a-l,p=o*h,u>=0)if(f>=-p)if(f<=p){const g=1/h;u*=g,f*=g,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-o,-l),o),d=f*(f+2*l)+c):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(th).addScaledVector(el,f),d}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);const i=cs.dot(this.direction),s=cs.dot(cs)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,g=e.y-r.y,m=e.z-r.z,x=i.x-r.x,v=i.y-r.y,y=i.z-r.z,M=Math.abs(l),b=Math.abs(c),T=Math.abs(h);let _,w,P,R,D,U,z,L,O,X,B,tt;if(M>=b&&M>=T?(P=l,U=u,O=p,tt=x,l>=0?(_=c,w=h,R=f,D=d,z=g,L=m,X=v,B=y):(_=h,w=c,R=d,D=f,z=m,L=g,X=y,B=v)):b>=T?(P=c,U=f,O=g,tt=v,c>=0?(_=h,w=l,R=d,D=u,z=m,L=p,X=y,B=x):(_=l,w=h,R=u,D=d,z=p,L=m,X=x,B=y)):(P=h,U=d,O=m,tt=y,h>=0?(_=l,w=c,R=u,D=f,z=p,L=g,X=x,B=v):(_=c,w=l,R=f,D=u,z=g,L=p,X=v,B=x)),P===0)return null;const Y=_/P,Q=w/P,it=1/P,At=R-Y*U,Dt=D-Q*U,q=z-Y*O,rt=L-Q*O,gt=X-Y*tt,Lt=B-Q*tt,Mt=gt*rt-Lt*q,Nt=At*Lt-Dt*gt,we=q*Dt-rt*At;if(s){if(Mt<0||Nt<0||we<0)return null}else if((Mt<0||Nt<0||we<0)&&(Mt>0||Nt>0||we>0))return null;const qt=Mt+Nt+we;if(qt===0)return null;const le=it*(Mt*U+Nt*O+we*tt);return(qt>0?le<0:le>0)?null:this.at(le/qt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _r extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const vd=new ae,io=new _c,il=new Ao,_d=new A,sl=new A,ol=new A,rl=new A,eh=new A,al=new A,Md=new A,ll=new A;class ye extends xe{constructor(t=new me,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){al.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(eh.fromBufferAttribute(u,t),r?al.addScaledVector(eh,h):al.addScaledVector(eh.sub(e),h))}e.add(al)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(o),io.copy(t.ray).recast(t.near),!(il.containsPoint(io.origin)===!1&&(io.intersectSphere(il,_d)===null||io.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(vd.copy(o).invert(),io.copy(t.ray).applyMatrix4(vd),!(i.boundingBox!==null&&io.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,io)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){const m=f[p],x=r[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=y;M<b;M+=3){const T=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);s=cl(this,x,t,i,c,h,u,T,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const v=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=cl(this,r,t,i,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){const m=f[p],x=r[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=y;M<b;M+=3){const T=M,_=M+1,w=M+2;s=cl(this,x,t,i,c,h,u,T,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const v=m,y=m+1,M=m+2;s=cl(this,r,t,i,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function c2(n,t,e,i,s,o,r,a){let l;if(t.side===Xn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===yo,a),l===null)return null;ll.copy(a),ll.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:n}}function cl(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,sl),n.getVertexPosition(l,ol),n.getVertexPosition(c,rl);const h=c2(n,t,e,i,sl,ol,rl,Md);if(h){const u=new A;yi.getBarycoord(Md,sl,ol,rl,u),s&&(h.uv=yi.getInterpolatedAttribute(s,a,l,c,u,new ot)),o&&(h.uv1=yi.getInterpolatedAttribute(o,a,l,c,u,new ot)),r&&(h.normal=yi.getInterpolatedAttribute(r,a,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new A,materialIndex:0};yi.getNormal(sl,ol,rl,f.normal),h.face=f,h.barycoord=u}return h}class ws extends qn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Un,h=Un,u,f){super(null,r,a,l,c,h,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yd extends en{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vo=new ae,wd=new ae,hl=[],bd=new Ks,h2=new ae,Ur=new ye,kr=new Ao;class Jn extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ks),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vo),bd.copy(t.boundingBox).applyMatrix4(Vo),this.boundingBox.union(bd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ao),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vo),kr.copy(t.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),t.ray.intersectsSphere(kr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Vo),wd.multiplyMatrices(i,Vo),Ur.matrixWorld=wd,Ur.raycast(t,hl);for(let r=0,a=hl.length;r<a;r++){const l=hl[r];l.instanceId=o,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Ia,Di));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const so=new Ao,u2=new ot(.5,.5),ul=new A;class Ma{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,o=new Ci,r=new Ci){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],f=o[6],d=o[7],p=o[8],g=o[9],m=o[10],x=o[11],v=o[12],y=o[13],M=o[14],b=o[15];if(s[0].setComponents(c-r,d-h,x-p,b-v).normalize(),s[1].setComponents(c+r,d+h,x+p,b+v).normalize(),s[2].setComponents(c+a,d+u,x+g,b+y).normalize(),s[3].setComponents(c-a,d-u,x-g,b-y).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,x-m,b-M).normalize();else if(s[4].setComponents(c-l,d-f,x-m,b-M).normalize(),e===Ii)s[5].setComponents(c+l,d+f,x+m,b+M).normalize();else if(e===va)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(t){so.center.set(0,0,0);const e=u2.distanceTo(t.center);return so.radius=.7071067811865476+e,so.applyMatrix4(t.matrixWorld),this.intersectsSphere(so)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sd=new ae;class t0{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const o=e[s];Sd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ma),i[s].setFromProjectionMatrix(Sd,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ma),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new t0().copy(this)}}class Mr extends Ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const tc=new A,ec=new A,Ed=new ae,Fr=new _c,dl=new Ao,nh=new A,Td=new A;class wu extends xe{constructor(t=new me,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)tc.fromBufferAttribute(e,s-1),ec.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new Xt(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=o,t.ray.intersectsSphere(dl)===!1)return;Ed.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(Ed);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=d,m=p-1;g<m;g+=c){const x=h.getX(g),v=h.getX(g+1),y=fl(this,t,Fr,l,x,v,g);y&&e.push(y)}if(this.isLineLoop){const g=h.getX(p-1),m=h.getX(d),x=fl(this,t,Fr,l,g,m,p-1);x&&e.push(x)}}else{const d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let g=d,m=p-1;g<m;g+=c){const x=fl(this,t,Fr,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){const g=fl(this,t,Fr,l,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function fl(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,o),e.distanceSqToSegment(tc,ec,nh,Td)>i)return;nh.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(nh);if(!(c<t.near||c>t.far))return{distance:c,point:Td.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Ad=new A,Rd=new A;class As extends wu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Ad.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ad.distanceTo(Rd);t.setAttribute("lineDistance",new Xt(i,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class d2 extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Cd=new ae,bu=new _c,pl=new Ao,ml=new A;class Np extends xe{constructor(t=new me,e=new d2){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=o,t.ray.intersectsSphere(pl)===!1)return;Cd.copy(s).invert(),bu.copy(t.ray).applyMatrix4(Cd);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let p=f,g=d;p<g;p++){const m=c.getX(p);ml.fromBufferAttribute(u,m),Pd(ml,m,l,s,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=f,g=d;p<g;p++)ml.fromBufferAttribute(u,p),Pd(ml,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Pd(n,t,e,i,s,o,r){const a=bu.distanceSqToPoint(n);if(a<e){const l=new A;bu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Up extends qn{constructor(t=[],e=ur,i,s,o,r,a,l,c,h){super(t,e,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kp extends qn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends qn{constructor(t,e,i=es,s,o,r,a=Un,l=Un,c,h=Ys,u=1){if(h!==Ys&&h!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ju(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Fp extends bo{constructor(t,e=es,i=ur,s,o,r=Un,a=Un,l,c=Ys){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,o,r,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Op extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class nn extends me{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,r,o,0),p("z","y","x",1,-1,i,e,-t,r,o,1),p("x","z","y",1,1,t,i,e,s,r,2),p("x","z","y",1,-1,t,i,-e,s,r,3),p("x","y","z",1,-1,t,e,i,s,o,4),p("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function p(g,m,x,v,y,M,b,T,_,w,P){const R=M/_,D=b/w,U=M/2,z=b/2,L=T/2,O=_+1,X=w+1;let B=0,tt=0;const Y=new A;for(let Q=0;Q<X;Q++){const it=Q*D-z;for(let At=0;At<O;At++){const Dt=At*R-U;Y[g]=Dt*v,Y[m]=it*y,Y[x]=L,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[x]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(At/_),u.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let it=0;it<_;it++){const At=f+it+O*Q,Dt=f+it+O*(Q+1),q=f+(it+1)+O*(Q+1),rt=f+(it+1)+O*Q;l.push(At,Dt,rt),l.push(Dt,q,rt),tt+=6}a.addGroup(d,tt,P),d+=tt,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class So extends me{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+o,g=s+1,m=new A,x=new A;for(let v=0;v<=p;v++){let y=0,M=0,b=0,T=0;if(v<=i){const P=v/i,R=P*Math.PI/2;M=-h-t*Math.cos(R),b=t*Math.sin(R),T=-t*Math.cos(R),y=P*u}else if(v<=i+o){const P=(v-i)/o;M=-h+P*e,b=t,T=0,y=u+P*f}else{const P=(v-i-o)/i,R=P*Math.PI/2;M=h+t*Math.sin(R),b=t*Math.cos(R),T=t*Math.sin(R),y=u+f+P*u}const _=Math.max(0,Math.min(1,y/d));let w=0;v===0?w=.5/s:v===p&&(w=-.5/s);for(let P=0;P<=s;P++){const R=P/s,D=R*Math.PI*2,U=Math.sin(D),z=Math.cos(D);x.x=-b*z,x.y=M,x.z=b*U,a.push(x.x,x.y,x.z),m.set(-b*z,T,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+w,_)}if(v>0){const P=(v-1)*g;for(let R=0;R<s;R++){const D=P+R,U=P+R+1,z=v*g+R,L=v*g+R+1;r.push(D,U,z),r.push(U,L,z)}}}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class e0 extends me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new A,h=new ot;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends me{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],f=[],d=[];let p=0;const g=[],m=i/2;let x=0;v(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function v(){const M=new A,b=new A;let T=0;const _=(e-t)/i;for(let w=0;w<=o;w++){const P=[],R=w/o,D=R*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,L=z*l+a,O=Math.sin(L),X=Math.cos(L);b.x=D*O,b.y=-R*i+m,b.z=D*X,u.push(b.x,b.y,b.z),M.set(O,_,X).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-R),P.push(p++)}g.push(P)}for(let w=0;w<s;w++)for(let P=0;P<o;P++){const R=g[P][w],D=g[P+1][w],U=g[P+1][w+1],z=g[P][w+1];(t>0||P!==0)&&(h.push(R,D,z),T+=3),(e>0||P!==o-1)&&(h.push(D,U,z),T+=3)}c.addGroup(x,T,0),x+=T}function y(M){const b=p,T=new ot,_=new A;let w=0;const P=M===!0?t:e,R=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;const D=p;for(let U=0;U<=s;U++){const L=U/s*l+a,O=Math.cos(L),X=Math.sin(L);_.x=P*X,_.y=m*R,_.z=P*O,u.push(_.x,_.y,_.z),f.push(0,R,0),T.x=O*.5+.5,T.y=X*.5*R+.5,d.push(T.x,T.y),p++}for(let U=0;U<s;U++){const z=b+U,L=D+U;M===!0?h.push(L,L+1,z):h.push(L+1,L,z),w+=3}c.addGroup(x,w,M===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends Qt{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new yr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class n0 extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(o.slice(),3)),this.setAttribute("uv",new Xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new A,M=new A,b=new A;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],M),d(e[T+2],b),l(y,M,b,v)}function l(v,y,M,b){const T=b+1,_=[];for(let w=0;w<=T;w++){_[w]=[];const P=v.clone().lerp(M,w/T),R=y.clone().lerp(M,w/T),D=T-w;for(let U=0;U<=D;U++)U===0&&w===T?_[w][U]=P:_[w][U]=P.clone().lerp(R,U/D)}for(let w=0;w<T;w++)for(let P=0;P<2*(T-w)-1;P++){const R=Math.floor(P/2);P%2===0?(f(_[w][R+1]),f(_[w+1][R]),f(_[w][R])):(f(_[w][R+1]),f(_[w+1][R+1]),f(_[w+1][R]))}}function c(v){const y=new A;for(let M=0;M<o.length;M+=3)y.x=o[M+0],y.y=o[M+1],y.z=o[M+2],y.normalize().multiplyScalar(v),o[M+0]=y.x,o[M+1]=y.y,o[M+2]=y.z}function h(){const v=new A;for(let y=0;y<o.length;y+=3){v.x=o[y+0],v.y=o[y+1],v.z=o[y+2];const M=m(v)/2/Math.PI+.5,b=x(v)/Math.PI+.5;r.push(M,1-b)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){const y=r[v+0],M=r[v+2],b=r[v+4],T=Math.max(y,M,b),_=Math.min(y,M,b);T>.9&&_<.1&&(y<.2&&(r[v+0]+=1),M<.2&&(r[v+2]+=1),b<.2&&(r[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function d(v,y){const M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const v=new A,y=new A,M=new A,b=new A,T=new ot,_=new ot,w=new ot;for(let P=0,R=0;P<o.length;P+=9,R+=6){v.set(o[P+0],o[P+1],o[P+2]),y.set(o[P+3],o[P+4],o[P+5]),M.set(o[P+6],o[P+7],o[P+8]),T.set(r[R+0],r[R+1]),_.set(r[R+2],r[R+3]),w.set(r[R+4],r[R+5]),b.copy(v).add(y).add(M).divideScalar(3);const D=m(b);g(T,R+0,v,D),g(_,R+2,y,D),g(w,R+4,M,D)}}function g(v,y,M,b){b<0&&v.x===1&&(r[y]=v.x-1),M.x===0&&M.z===0&&(r[y]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n0(t.vertices,t.indices,t.radius,t.detail)}}class i0 extends n0{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i0(t.radius,t.detail)}}class ns{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const h=i[s],f=i[s+1]-h,d=(r-h)/f;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new ot:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,s=[],o=[],r=[],a=new A,l=new ae;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new A)}o[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(pe(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(pe(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let p=1;p<=t;p++)o[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class s0 extends ns{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class f2 extends s0{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function o0(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,s(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Ld=new A,Dd=new A,ih=new o0,sh=new o0,oh=new o0;class Ua extends ns{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new A){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Dd.subVectors(s[0],s[1]).add(s[0]),c=Dd);const u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Ld.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ih.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,g,m),sh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,g,m),oh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),oh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ih.calc(l),sh.calc(l),oh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Id(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function p2(n,t){const e=1-n;return e*e*t}function m2(n,t){return 2*(1-n)*n*t}function g2(n,t){return n*n*t}function aa(n,t,e,i){return p2(n,t)+m2(n,e)+g2(n,i)}function x2(n,t){const e=1-n;return e*e*e*t}function v2(n,t){const e=1-n;return 3*e*e*n*t}function _2(n,t){return 3*(1-n)*n*n*t}function M2(n,t){return n*n*n*t}function la(n,t,e,i,s){return x2(n,t)+v2(n,e)+_2(n,i)+M2(n,s)}class Bp extends ns{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(la(t,s.x,o.x,r.x,a.x),la(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class y2 extends ns{constructor(t=new A,e=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new A){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(la(t,s.x,o.x,r.x,a.x),la(t,s.y,o.y,r.y,a.y),la(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zp extends ns{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w2 extends ns{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hp extends ns{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(aa(t,s.x,o.x,r.x),aa(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gp extends ns{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(aa(t,s.x,o.x,r.x),aa(t,s.y,o.y,r.y),aa(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends ns{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(Id(a,l.x,c.x,h.x,u.x),Id(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var nc=Object.freeze({__proto__:null,ArcCurve:f2,CatmullRomCurve3:Ua,CubicBezierCurve:Bp,CubicBezierCurve3:y2,EllipseCurve:s0,LineCurve:zp,LineCurve3:w2,QuadraticBezierCurve:Hp,QuadraticBezierCurve3:Gp,SplineCurve:Vp});class b2 extends ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Nd extends b2{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new zp(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Hp(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Bp(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Vp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new s0(t,e,i,s,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wp extends Nd{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Nd().fromJSON(s))}return this}}function S2(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Xp(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(i&&(o=C2(n,t,o,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){const d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ya(o,r,e,a,l,c,0),r}function Xp(n,t,e,i,s){let o;if(s===z2(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=Ud(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=Ud(r/i|0,n[r],n[r+1],o);return o&&fr(o,o.next)&&(ba(o),o=o.next),o}function Eo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fr(e,e.next)||cn(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ya(n,t,e,i,s,o,r){if(!n)return;!r&&o&&N2(n,i,s,o);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(o?T2(n,i,s,o):E2(n)){t.push(l.i,n.i,c.i),ba(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=A2(Eo(n),t),ya(n,t,e,i,s,o,2)):r===2&&R2(n,t,e,i,s,o):ya(Eo(n),t,e,i,s,o,1);break}}}function E2(n){const t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,o,r),u=Math.min(a,l,c),f=Math.max(s,o,r),d=Math.max(a,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Kr(s,a,o,l,r,c,p.x,p.y)&&cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function T2(n,t,e,i){const s=n.prev,o=n,r=n.next;if(cn(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,f=r.y,d=Math.min(a,l,c),p=Math.min(h,u,f),g=Math.max(a,l,c),m=Math.max(h,u,f),x=Su(d,p,t,e,i),v=Su(g,m,t,e,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=x&&M&&M.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==r&&Kr(a,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==r&&Kr(a,h,l,u,c,f,M.x,M.y)&&cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==r&&Kr(a,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==r&&Kr(a,h,l,u,c,f,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function A2(n,t){let e=n;do{const i=e.prev,s=e.next.next;!fr(i,s)&&Yp(i,e,e.next,s)&&wa(i,s)&&wa(s,i)&&(t.push(i.i,e.i,s.i),ba(e),ba(e.next),e=n=s),e=e.next}while(e!==n);return Eo(e)}function R2(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&F2(r,a)){let l=$p(r,a);r=Eo(r,r.next),l=Eo(l,l.next),ya(r,t,e,i,s,o,0),ya(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function C2(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=Xp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(k2(c))}s.sort(P2);for(let o=0;o<s.length;o++)e=L2(s[o],e);return e}function P2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function L2(n,t){const e=D2(n,t);if(!e)return t;const i=$p(e,n);return Eo(i,i.next),Eo(e,e.next)}function D2(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(fr(n,e))return e;do{if(fr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&qp(s<c?i:o,s,l,c,s<c?o:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);wa(e,n)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&I2(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function I2(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function N2(n,t,e,i){let s=n;do s.z===0&&(s.z=Su(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U2(s)}function U2(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function Su(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function k2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function qp(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function Kr(n,t,e,i,s,o,r,a){return!(n===r&&t===a)&&qp(n,t,e,i,s,o,r,a)}function F2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!O2(n,t)&&(wa(n,t)&&wa(t,n)&&B2(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||fr(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fr(n,t){return n.x===t.x&&n.y===t.y}function Yp(n,t,e,i){const s=xl(cn(n,t,e)),o=xl(cn(n,t,i)),r=xl(cn(e,i,n)),a=xl(cn(e,i,t));return!!(s!==o&&r!==a||s===0&&gl(n,e,t)||o===0&&gl(n,i,t)||r===0&&gl(e,n,i)||a===0&&gl(e,t,i))}function gl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xl(n){return n>0?1:n<0?-1:0}function O2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Yp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wa(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function B2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $p(n,t){const e=Eu(n.i,n.x,n.y),i=Eu(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Ud(n,t,e,i){const s=Eu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z2(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class H2{static triangulate(t,e,i=2){return S2(t,e,i)}}class tr{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return tr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];kd(t),Fd(i,t);let r=t.length;e.forEach(kd);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Fd(i,e[l]);const a=H2.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function kd(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class r0 extends me{constructor(t=new Wp([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:G2;let y,M=!1,b,T,_,w;if(x){y=x.getSpacedPoints(h),M=!0,f=!1;const j=x.isCatmullRomCurve3?x.closed:!1;b=x.computeFrenetFrames(h,j),T=new A,_=new A,w=new A}f||(m=0,d=0,p=0,g=0);const P=a.extractPoints(c);let R=P.shape;const D=P.holes;if(!tr.isClockWise(R)){R=R.reverse();for(let j=0,ft=D.length;j<ft;j++){const dt=D[j];tr.isClockWise(dt)&&(D[j]=dt.reverse())}}function z(j){const dt=10000000000000001e-36;let bt=j[0];for(let xt=1;xt<=j.length;xt++){const Ft=xt%j.length,Ot=j[Ft],ue=Ot.x-bt.x,ne=Ot.y-bt.y,be=ue*ue+ne*ne,k=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(bt.x),Math.abs(bt.y)),te=dt*k*k;if(be<=te){j.splice(Ft,1),xt--;continue}bt=Ot}}z(R),D.forEach(z);const L=D.length,O=R;for(let j=0;j<L;j++){const ft=D[j];R=R.concat(ft)}function X(j,ft,dt){return ft||De("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ft,dt)}const B=R.length;function tt(j,ft,dt){let bt,xt,Ft;const Ot=j.x-ft.x,ue=j.y-ft.y,ne=dt.x-j.x,be=dt.y-j.y,k=Ot*Ot+ue*ue,te=Ot*be-ue*ne;if(Math.abs(te)>Number.EPSILON){const ce=Math.sqrt(k),ve=Math.sqrt(ne*ne+be*be),ht=ft.x-ue/ce,Pe=ft.y+Ot/ce,Bt=dt.x-be/ve,Zt=dt.y+ne/ve,C=((Bt-ht)*be-(Zt-Pe)*ne)/(Ot*be-ue*ne);bt=ht+Ot*C-j.x,xt=Pe+ue*C-j.y;const S=bt*bt+xt*xt;if(S<=2)return new ot(bt,xt);Ft=Math.sqrt(S/2)}else{let ce=!1;Ot>Number.EPSILON?ne>Number.EPSILON&&(ce=!0):Ot<-Number.EPSILON?ne<-Number.EPSILON&&(ce=!0):Math.sign(ue)===Math.sign(be)&&(ce=!0),ce?(bt=-ue,xt=Ot,Ft=Math.sqrt(k)):(bt=Ot,xt=ue,Ft=Math.sqrt(k/2))}return new ot(bt/Ft,xt/Ft)}const Y=[];for(let j=0,ft=O.length,dt=ft-1,bt=j+1;j<ft;j++,dt++,bt++)dt===ft&&(dt=0),bt===ft&&(bt=0),Y[j]=tt(O[j],O[dt],O[bt]);const Q=[];let it,At=Y.concat();for(let j=0,ft=L;j<ft;j++){const dt=D[j];it=[];for(let bt=0,xt=dt.length,Ft=xt-1,Ot=bt+1;bt<xt;bt++,Ft++,Ot++)Ft===xt&&(Ft=0),Ot===xt&&(Ot=0),it[bt]=tt(dt[bt],dt[Ft],dt[Ot]);Q.push(it),At=At.concat(it)}let Dt;if(m===0)Dt=tr.triangulateShape(O,D);else{const j=[],ft=[];for(let dt=0;dt<m;dt++){const bt=dt/m,xt=d*Math.cos(bt*Math.PI/2),Ft=p*Math.sin(bt*Math.PI/2)+g;for(let Ot=0,ue=O.length;Ot<ue;Ot++){const ne=X(O[Ot],Y[Ot],Ft);Nt(ne.x,ne.y,-xt),bt===0&&j.push(ne)}for(let Ot=0,ue=L;Ot<ue;Ot++){const ne=D[Ot];it=Q[Ot];const be=[];for(let k=0,te=ne.length;k<te;k++){const ce=X(ne[k],it[k],Ft);Nt(ce.x,ce.y,-xt),bt===0&&be.push(ce)}bt===0&&ft.push(be)}}Dt=tr.triangulateShape(j,ft)}const q=Dt.length,rt=p+g;for(let j=0;j<B;j++){const ft=f?X(R[j],At[j],rt):R[j];M?(_.copy(b.normals[0]).multiplyScalar(ft.x),T.copy(b.binormals[0]).multiplyScalar(ft.y),w.copy(y[0]).add(_).add(T),Nt(w.x,w.y,w.z)):Nt(ft.x,ft.y,0)}for(let j=1;j<=h;j++)for(let ft=0;ft<B;ft++){const dt=f?X(R[ft],At[ft],rt):R[ft];M?(_.copy(b.normals[j]).multiplyScalar(dt.x),T.copy(b.binormals[j]).multiplyScalar(dt.y),w.copy(y[j]).add(_).add(T),Nt(w.x,w.y,w.z)):Nt(dt.x,dt.y,u/h*j)}for(let j=m-1;j>=0;j--){const ft=j/m,dt=d*Math.cos(ft*Math.PI/2),bt=p*Math.sin(ft*Math.PI/2)+g;for(let xt=0,Ft=O.length;xt<Ft;xt++){const Ot=X(O[xt],Y[xt],bt);Nt(Ot.x,Ot.y,u+dt)}for(let xt=0,Ft=D.length;xt<Ft;xt++){const Ot=D[xt];it=Q[xt];for(let ue=0,ne=Ot.length;ue<ne;ue++){const be=X(Ot[ue],it[ue],bt);M?Nt(be.x,be.y+y[h-1].y,y[h-1].x+dt):Nt(be.x,be.y,u+dt)}}}gt(),Lt();function gt(){const j=s.length/3;if(f){let ft=0,dt=B*ft;for(let bt=0;bt<q;bt++){const xt=Dt[bt];we(xt[2]+dt,xt[1]+dt,xt[0]+dt)}ft=h+m*2,dt=B*ft;for(let bt=0;bt<q;bt++){const xt=Dt[bt];we(xt[0]+dt,xt[1]+dt,xt[2]+dt)}}else{for(let ft=0;ft<q;ft++){const dt=Dt[ft];we(dt[2],dt[1],dt[0])}for(let ft=0;ft<q;ft++){const dt=Dt[ft];we(dt[0]+B*h,dt[1]+B*h,dt[2]+B*h)}}i.addGroup(j,s.length/3-j,0)}function Lt(){const j=s.length/3;let ft=0;Mt(O,ft),ft+=O.length;for(let dt=0,bt=D.length;dt<bt;dt++){const xt=D[dt];Mt(xt,ft),ft+=xt.length}i.addGroup(j,s.length/3-j,1)}function Mt(j,ft){let dt=j.length;for(;--dt>=0;){const bt=dt;let xt=dt-1;xt<0&&(xt=j.length-1);for(let Ft=0,Ot=h+m*2;Ft<Ot;Ft++){const ue=B*Ft,ne=B*(Ft+1),be=ft+bt+ue,k=ft+xt+ue,te=ft+xt+ne,ce=ft+bt+ne;qt(be,k,te,ce)}}}function Nt(j,ft,dt){l.push(j),l.push(ft),l.push(dt)}function we(j,ft,dt){le(j),le(ft),le(dt);const bt=s.length/3,xt=v.generateTopUV(i,s,bt-3,bt-2,bt-1);de(xt[0]),de(xt[1]),de(xt[2])}function qt(j,ft,dt,bt){le(j),le(ft),le(bt),le(ft),le(dt),le(bt);const xt=s.length/3,Ft=v.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);de(Ft[0]),de(Ft[1]),de(Ft[3]),de(Ft[1]),de(Ft[2]),de(Ft[3])}function le(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function de(j){o.push(j.x),o.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return V2(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nc[s.type]().fromJSON(s)),new r0(i,t.options)}}const G2={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(o,r),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[o*3],m=t[o*3+1],x=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new ot(r,1-l),new ot(c,1-u),new ot(f,1-p),new ot(g,1-x)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-p),new ot(m,1-x)]}};function V2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mc extends me{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new A,f=new ot,d=new A,p=new A,g=new A;let m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let v=0;v<=e;v++){const y=i+v*h*s,M=Math.sin(y),b=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*b,r.push(u.x,u.y,u.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);const _=l[3*T+0]*M,w=l[3*T+1],P=l[3*T+0]*b;c.push(_,w,P)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const M=y+v*t.length,b=M,T=M+t.length,_=M+t.length+1,w=M+1;o.push(b,T,w),o.push(_,w,T)}this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.points,t.segments,t.phiStart,t.phiLength)}}class Fn extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){const v=x*f-r;for(let y=0;y<c;y++){const M=y*u-o;p.push(M,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){const y=v+c*x,M=v+c*(x+1),b=v+1+c*(x+1),T=v+1+c*x;d.push(y,M,T),d.push(M,b,T)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Te extends me{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new A,f=new A,d=[],p=[],g=[],m=[];for(let x=0;x<=i;x++){const v=[],y=x/i,M=r+y*a,b=t*Math.cos(M),T=Math.sqrt(t*t-b*b);let _=0;x===0&&r===0?_=.5/e:x===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const P=w/e,R=s+P*o;u.x=-T*Math.cos(R),u.y=b,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(P+_,1-y),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){const y=h[x][v+1],M=h[x][v],b=h[x+1][v],T=h[x+1][v+1];(x!==0||r>0)&&d.push(y,M,T),(x!==i-1||l<Math.PI)&&d.push(M,b,T)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qe extends me{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new A,d=new A,p=new A;for(let g=0;g<=i;g++){const m=r+g/i*a;for(let x=0;x<=s;x++){const v=x/s*o;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){const x=(s+1)*g+m-1,v=(s+1)*(g-1)+m-1,y=(s+1)*(g-1)+m,M=(s+1)*g+m;l.push(x,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class wr extends me{constructor(t=new Gp(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new A,l=new A,c=new ot;let h=new A;const u=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function g(){for(let y=0;y<e;y++)m(y);m(o===!1?e:0),v(),x()}function m(y){h=t.getPointAt(y/e,h);const M=r.normals[y],b=r.binormals[y];for(let T=0;T<=s;T++){const _=T/s*Math.PI*2,w=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+w*b.x,l.y=P*M.y+w*b.y,l.z=P*M.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const b=(s+1)*(y-1)+(M-1),T=(s+1)*y+(M-1),_=(s+1)*y+M,w=(s+1)*(y-1)+M;p.push(b,T,w),p.push(T,_,w)}}function v(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new wr(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function pr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Od(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Od(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Zn(n){const t={};for(let e=0;e<n.length;e++){const i=pr(n[e]);for(const s in i)t[s]=i[s]}return t}function Od(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function W2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const Kp={clone:pr,merge:Zn};var X2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X2,this.fragmentShader=q2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=W2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new A().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Y2 extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jp extends Gt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ic extends Ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Hu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $2 extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Z2 extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class a0 extends xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Qp extends a0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const rh=new ae,Bd=new A,zd=new A;class jp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;t.coordinateSystem===va||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const vl=new A,_l=new wn,Bi=new A;class tm extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,_l,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(vl,_l,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ns=new A,Hd=new ot,Gd=new ot;class Mi extends tm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Gd),e.subVectors(Gd,Hd)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class K2 extends jp{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0}}class _s extends a0{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new K2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class l0 extends tm{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class J2 extends jp{constructor(){super(new l0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Q2 extends a0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new J2}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Wo=-90,Xo=1;class sc extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mi(Wo,Xo,t,e);s.layers=this.layers,this.add(s);const o=new Mi(Wo,Xo,t,e);o.layers=this.layers,this.add(o);const r=new Mi(Wo,Xo,t,e);r.layers=this.layers,this.add(r);const a=new Mi(Wo,Xo,t,e);a.layers=this.layers,this.add(a);const l=new Mi(Wo,Xo,t,e);l.layers=this.layers,this.add(l);const c=new Mi(Wo,Xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class j2 extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Vd{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class t7 extends As{constructor(t=10,e=10,i=4473924,s=8947848){i=new St(i),s=new St(s);const o=e/2,r=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=e;f++,p+=r){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const g=f===o?i:s;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}const h=new me;h.setAttribute("position",new Xt(l,3)),h.setAttribute("color",new Xt(c,3));const u=new Mr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class e7 extends Zs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Wd(n,t,e,i){const s=n7(i);switch(e){case vp:return n*t;case Ia:return n*t/s.components*s.byteLength;case Xu:return n*t/s.components*s.byteLength;case $s:return n*t*2/s.components*s.byteLength;case qu:return n*t*2/s.components*s.byteLength;case _p:return n*t*3/s.components*s.byteLength;case Ki:return n*t*4/s.components*s.byteLength;case Yu:return n*t*4/s.components*s.byteLength;case Dl:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:case Zh:return Math.max(n,16)*Math.max(t,8)/4;case qh:case $h:return Math.max(n,8)*Math.max(t,8)/2;case Kh:case Jh:case jh:case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qh:case ql:case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gu:case xu:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _u:case Mu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yl:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n7(n){switch(n){case hi:case pp:return{byteLength:1,components:1};case xa:case mp:case Fi:return{byteLength:2,components:1};case Vu:case Wu:return{byteLength:2,components:4};case es:case Gu:case Di:return{byteLength:4,components:1};case gp:case xp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zu}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zu);function em(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function i7(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const g=u[d];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var s7=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o7=`#ifdef USE_ALPHAHASH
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
#endif`,r7=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a7=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l7=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c7=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h7=`#ifdef USE_AOMAP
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
#endif`,u7=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d7=`#ifdef USE_BATCHING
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
#endif`,f7=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p7=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m7=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g7=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x7=`#ifdef USE_IRIDESCENCE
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
#endif`,v7=`#ifdef USE_BUMPMAP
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
#endif`,_7=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M7=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y7=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w7=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A7=`#define PI 3.141592653589793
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
} // validated`,R7=`vec3 transformedNormal = objectNormal;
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
#endif`,C7=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P7=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L7=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D7=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I7="gl_FragColor = linearToOutputTexel( gl_FragColor );",N7=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U7=`#ifdef USE_ENVMAP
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
#endif`,k7=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F7=`#ifdef USE_ENVMAP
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
#endif`,O7=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B7=`#ifdef USE_ENVMAP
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
#endif`,z7=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H7=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G7=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V7=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W7=`#ifdef USE_GRADIENTMAP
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
}`,X7=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q7=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$7=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z7=`#ifdef USE_ENVMAP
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
#endif`,K7=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q7=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t3=`PhysicalMaterial material;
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
#endif`,e3=`uniform sampler2D dfgLUT;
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
}`,n3=`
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
#endif`,i3=`#if defined( RE_IndirectDiffuse )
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
#endif`,s3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f3=`#if defined( USE_POINTS_UV )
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
#endif`,p3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x3=`#if defined( USE_MORPHCOLORS )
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
#endif`,v3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_3=`#ifdef USE_MORPHTARGETS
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
#endif`,M3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T3=`#ifdef USE_NORMALMAP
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
#endif`,A3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G3=`float getShadowMask() {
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
}`,V3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W3=`#ifdef USE_SKINNING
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
#endif`,X3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q3=`#ifdef USE_SKINNING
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
#endif`,Y3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J3=`#ifdef USE_TRANSMISSION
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
#endif`,Q3=`#ifdef USE_TRANSMISSION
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
#endif`,j3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:s7,alphahash_pars_fragment:o7,alphamap_fragment:r7,alphamap_pars_fragment:a7,alphatest_fragment:l7,alphatest_pars_fragment:c7,aomap_fragment:h7,aomap_pars_fragment:u7,batching_pars_vertex:d7,batching_vertex:f7,begin_vertex:p7,beginnormal_vertex:m7,bsdfs:g7,iridescence_fragment:x7,bumpmap_pars_fragment:v7,clipping_planes_fragment:_7,clipping_planes_pars_fragment:M7,clipping_planes_pars_vertex:y7,clipping_planes_vertex:w7,color_fragment:b7,color_pars_fragment:S7,color_pars_vertex:E7,color_vertex:T7,common:A7,defaultnormal_vertex:R7,displacementmap_pars_vertex:C7,displacementmap_vertex:P7,emissivemap_fragment:L7,emissivemap_pars_fragment:D7,colorspace_fragment:I7,colorspace_pars_fragment:N7,envmap_fragment:U7,envmap_common_pars_fragment:k7,envmap_pars_fragment:F7,envmap_pars_vertex:O7,envmap_physical_pars_fragment:Z7,envmap_vertex:B7,fog_vertex:z7,fog_pars_vertex:H7,fog_fragment:G7,fog_pars_fragment:V7,gradientmap_pars_fragment:W7,lightmap_pars_fragment:X7,lights_lambert_fragment:q7,lights_lambert_pars_fragment:Y7,lights_pars_begin:$7,lights_toon_fragment:K7,lights_toon_pars_fragment:J7,lights_phong_fragment:Q7,lights_phong_pars_fragment:j7,lights_physical_fragment:t3,lights_physical_pars_fragment:e3,lights_fragment_begin:n3,lights_fragment_maps:i3,lights_fragment_end:s3,lightprobes_pars_fragment:o3,logdepthbuf_fragment:r3,logdepthbuf_pars_fragment:a3,logdepthbuf_pars_vertex:l3,logdepthbuf_vertex:c3,map_fragment:h3,map_pars_fragment:u3,map_particle_fragment:d3,map_particle_pars_fragment:f3,metalnessmap_fragment:p3,metalnessmap_pars_fragment:m3,morphinstance_vertex:g3,morphcolor_vertex:x3,morphnormal_vertex:v3,morphtarget_pars_vertex:_3,morphtarget_vertex:M3,normal_fragment_begin:y3,normal_fragment_maps:w3,normal_pars_fragment:b3,normal_pars_vertex:S3,normal_vertex:E3,normalmap_pars_fragment:T3,clearcoat_normal_fragment_begin:A3,clearcoat_normal_fragment_maps:R3,clearcoat_pars_fragment:C3,iridescence_pars_fragment:P3,opaque_fragment:L3,packing:D3,premultiplied_alpha_fragment:I3,project_vertex:N3,dithering_fragment:U3,dithering_pars_fragment:k3,roughnessmap_fragment:F3,roughnessmap_pars_fragment:O3,shadowmap_pars_fragment:B3,shadowmap_pars_vertex:z3,shadowmap_vertex:H3,shadowmask_pars_fragment:G3,skinbase_vertex:V3,skinning_pars_vertex:W3,skinning_vertex:X3,skinnormal_vertex:q3,specularmap_fragment:Y3,specularmap_pars_fragment:$3,tonemapping_fragment:Z3,tonemapping_pars_fragment:K3,transmission_fragment:J3,transmission_pars_fragment:Q3,uv_pars_fragment:j3,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:ox,backgroundCube_frag:rx,cube_vert:ax,cube_frag:lx,depth_vert:cx,depth_frag:hx,distance_vert:ux,distance_frag:dx,equirect_vert:fx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:vx,meshlambert_vert:_x,meshlambert_frag:Mx,meshmatcap_vert:yx,meshmatcap_frag:wx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:Ex,meshphong_frag:Tx,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Px,points_vert:Lx,points_frag:Dx,shadow_vert:Ix,shadow_frag:Nx,sprite_vert:Ux,sprite_frag:kx},Tt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Wi={basic:{uniforms:Zn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Zn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Zn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Zn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Zn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new St(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Zn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Zn([Tt.points,Tt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Zn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Zn([Tt.common,Tt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Zn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Zn([Tt.sprite,Tt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Zn([Tt.common,Tt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Zn([Tt.lights,Tt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Wi.physical={uniforms:Zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Ml={r:0,b:0,g:0},Fx=new ae,nm=new re;nm.set(-1,0,0,0,1,0,0,0,1);function Ox(n,t,e,i,s,o){const r=new St(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(v){let y=!1;const M=d(v);M===null?m(r,a):M&&M.isColor&&(m(M,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new ye(new nn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:pr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nm),c.material.toneMapped=Ce.getTransfer(M.colorSpace)!==He,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ye(new Fn(2,2),new Ln({name:"BackgroundMaterial",uniforms:pr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:yo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(M.colorSpace)!==He,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Ml,Zp(n)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,y,o)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,y=1){r.set(v),a=y,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(r,a)},render:p,addToRenderList:g,dispose:x}}function Bx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let o=s,r=!1;function a(D,U,z,L,O){let X=!1;const B=u(D,L,z,U);o!==B&&(o=B,c(o.object)),X=d(D,L,z,O),X&&p(D,L,z,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,M(D,U,z,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,z,L){const O=L.wireframe===!0;let X=i[U.id];X===void 0&&(X={},i[U.id]=X);const B=D.isInstancedMesh===!0?D.id:0;let tt=X[B];tt===void 0&&(tt={},X[B]=tt);let Y=tt[z.id];Y===void 0&&(Y={},tt[z.id]=Y);let Q=Y[O];return Q===void 0&&(Q=f(l()),Y[O]=Q),Q}function f(D){const U=[],z=[],L=[];for(let O=0;O<e;O++)U[O]=0,z[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:L,object:D,attributes:{},index:null}}function d(D,U,z,L){const O=o.attributes,X=U.attributes;let B=0;const tt=z.getAttributes();for(const Y in tt)if(tt[Y].location>=0){const it=O[Y];let At=X[Y];if(At===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),it===void 0||it.attribute!==At||At&&it.data!==At.data)return!0;B++}return o.attributesNum!==B||o.index!==L}function p(D,U,z,L){const O={},X=U.attributes;let B=0;const tt=z.getAttributes();for(const Y in tt)if(tt[Y].location>=0){let it=X[Y];it===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));const At={};At.attribute=it,it&&it.data&&(At.data=it.data),O[Y]=At,B++}o.attributes=O,o.attributesNum=B,o.index=L}function g(){const D=o.newAttributes;for(let U=0,z=D.length;U<z;U++)D[U]=0}function m(D){x(D,0)}function x(D,U){const z=o.newAttributes,L=o.enabledAttributes,O=o.attributeDivisors;z[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),O[D]!==U&&(n.vertexAttribDivisor(D,U),O[D]=U)}function v(){const D=o.newAttributes,U=o.enabledAttributes;for(let z=0,L=U.length;z<L;z++)U[z]!==D[z]&&(n.disableVertexAttribArray(z),U[z]=0)}function y(D,U,z,L,O,X,B){B===!0?n.vertexAttribIPointer(D,U,z,O,X):n.vertexAttribPointer(D,U,z,L,O,X)}function M(D,U,z,L){g();const O=L.attributes,X=z.getAttributes(),B=U.defaultAttributeValues;for(const tt in X){const Y=X[tt];if(Y.location>=0){let Q=O[tt];if(Q===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){const it=Q.normalized,At=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;const q=Dt.buffer,rt=Dt.type,gt=Dt.bytesPerElement,Lt=rt===n.INT||rt===n.UNSIGNED_INT||Q.gpuType===Gu;if(Q.isInterleavedBufferAttribute){const Mt=Q.data,Nt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,we=Q.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let qt=0;qt<Y.locationSize;qt++)x(Y.location+qt,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let qt=0;qt<Y.locationSize;qt++)m(Y.location+qt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let qt=0;qt<Y.locationSize;qt++)y(Y.location+qt,At/Y.locationSize,rt,it,Nt*gt,(we+At/Y.locationSize*qt)*gt,Lt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)x(Y.location+Mt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Mt=0;Mt<Y.locationSize;Mt++)y(Y.location+Mt,At/Y.locationSize,rt,it,At*gt,At/Y.locationSize*Mt*gt,Lt)}}else if(B!==void 0){const it=B[tt];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(Y.location,it);break;case 3:n.vertexAttrib3fv(Y.location,it);break;case 4:n.vertexAttrib4fv(Y.location,it);break;default:n.vertexAttrib1fv(Y.location,it)}}}}v()}function b(){P();for(const D in i){const U=i[D];for(const z in U){const L=U[z];for(const O in L){const X=L[O];for(const B in X)h(X[B].object),delete X[B];delete L[O]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const U=i[D.id];for(const z in U){const L=U[z];for(const O in L){const X=L[O];for(const B in X)h(X[B].object),delete X[B];delete L[O]}}delete i[D.id]}function _(D){for(const U in i){const z=i[U];for(const L in z){const O=z[L];if(O[D.id]===void 0)continue;const X=O[D.id];for(const B in X)h(X[B].object),delete X[B];delete O[D.id]}}}function w(D){for(const U in i){const z=i[U],L=D.isInstancedMesh===!0?D.id:0,O=z[L];if(O!==void 0){for(const X in O){const B=O[X];for(const tt in B)h(B[tt].object),delete B[tt];delete O[X]}delete z[L],Object.keys(z).length===0&&delete i[U]}}}function P(){R(),r=!0,o!==s&&(o=s,c(o.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function zx(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Hx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Ki&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==hi&&_!==Di&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:T}}function Gx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Ci,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||p===null||p.length===0||o&&!m)o?h(null):c();else{const v=o?0:i,y=v*4;let M=x.clippingState||null;l.value=M,M=h(p,f,y,d);for(let b=0;b!==y;++b)M[b]=e[b];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,p!==!0||m===null){const x=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,M=d;y!==g;++y,M+=4)r.copy(u[y]).applyMatrix4(v,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}class yc extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Up(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),o=new Ln({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:ir});o.uniforms.tEquirect.value=e;const r=new ye(s,o),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=vn),new sc(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const Xd=256,Vx=3,Wx=20,im=256,sm=16,Xx=3,qx=new A,Yx=new St;class oc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sc(1,10,null),this._boxMesh=new ye(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=qx}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Yx));const m=new sc(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xd,Ep(t))}_fromTexture(t,e){t.mapping===ur||t.mapping===ga?this._setSize(t.image.length===0?Xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=qd(t,!1,!1),i=Math.log2(t)-Vx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ur||t.mapping===ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Zx());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/sm);for(let r=0;r<=i;r++){const a=oc.lodToRoughness(r,i);if(r>i-Xx)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(im*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kx());const i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(o,0,i)}}function qd(n,t,e){return new yc(n,{minFilter:Li,generateMipmaps:t,type:Fi,colorSpace:Zl,depthBuffer:e})}function ka(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Xn,blending:ir,depthTest:!1,depthWrite:!1})}function $x(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${im}u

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
	`)}function Zx(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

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
	`)}function Kx(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function Yd(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $d(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?r(f):o(f)}function o(f){if(f&&f.isTexture){const d=f.mapping;if(d===Lc||d===Dc)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const g=new yc(p.height);return g.fromEquirectangularTexture(n,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Lc||d===Dc,g=d===ur||d===ga;if(p||g){let m=e.get(f);const x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new oc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new oc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Lc?f.mapping=ur:d===Dc&&(f.mapping=ga),f}function l(f){let d=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Qx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function jx(n,t,e,i){const s={},o=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],r.unregister(p);const g=o.get(p);g&&(t.remove(g),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),r.register(g,g.id,g),e.memory.geometries++),g}function h(p){const g=p.attributes;for(const m in g)t.update(g[m],n.ARRAY_BUFFER)}function u(p){const g=p.index,m=p.attributes.position;let x=0;if(m===void 0)return;const v=g!==null?g.array.length:m.array.length/3-1,y=m.count>=65535?Lp:Pp,M=new y(Math.ceil(v/3)*6,1),b=M.array;if(g!==null){const _=g.array;x=g.version;for(let w=0,P=0;w<v;w+=3){const R=_[w+0],D=_[w+1],U=_[w+2];b[P++]=R,b[P++]=D,b[P++]=D,b[P++]=U,b[P++]=U,b[P++]=R}}else{x=m.version;for(let _=0,w=0;_<v;_+=3){const P=_+0,R=_+1,D=_+2;b[w++]=P,b[w++]=R,b[w++]=R,b[w++]=D,b[w++]=D,b[w++]=P}}M.version=x;const T=o.get(p);T&&t.remove(T),o.set(p,M)}function f(p){const g=o.get(p);if(g){const m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return o.get(p)}function d(){for(const p in s){const g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function tv(n,t,e){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){n.drawElements(i,f,o,u*r),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,o,u*r,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ev(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:De("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function nv(n,t,e){const i=new WeakMap,s=new Je;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let R=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let b=a.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const _=new Float32Array(b*T*4*u),w=new Tp(_,b,T,u);w.type=Di,w.needsUpdate=!0;const P=M*4;for(let D=0;D<u;D++){const U=x[D],z=v[D],L=y[D],O=b*T*4*D;for(let X=0;X<U.count;X++){const B=X*P;p===!0&&(s.fromBufferAttribute(U,X),_[O+B+0]=s.x,_[O+B+1]=s.y,_[O+B+2]=s.z,_[O+B+3]=0),g===!0&&(s.fromBufferAttribute(z,X),_[O+B+4]=s.x,_[O+B+5]=s.y,_[O+B+6]=s.z,_[O+B+7]=0),m===!0&&(s.fromBufferAttribute(L,X),_[O+B+8]=s.x,_[O+B+9]=s.y,_[O+B+10]=s.z,_[O+B+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new ot(b,T)},i.set(a,f),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function iv(n,t,e,i,s){let o=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(o.get(f)!==h&&(t.update(f),o.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==h&&(d.update(),o.set(d,h))}return f}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const sv={[rp]:"LINEAR_TONE_MAPPING",[ap]:"REINHARD_TONE_MAPPING",[lp]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[up]:"AGX_TONE_MAPPING",[dp]:"NEUTRAL_TONE_MAPPING",[hp]:"CUSTOM_TONE_MAPPING"};function ov(n,t,e,i,s,o){const r=new pi(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new me;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));const u=new Y2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,u),d=new l0(-1,1,1,-1,0,1);let p=null,g=null,m=!1,x,v=null,y=[],M=!1;this.setSize=function(b,T){r.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(b,T)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const T=r.width,_=r.height;y.length>0&&a===null&&(a=new pi(T,_,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(T,_,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&y.some(P=>P.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new bo(T,_),o===!0&&(c.format=Hs,c.type=dr)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let P=0;P<y.length;P++){const R=y[P];R.setSize&&R.setSize(T,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,T){if(m||b.toneMapping===xs&&y.length===0)return!1;if(v=T,T!==null){const _=T.width,w=T.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return M===!1&&b.setRenderTarget(r),x=b.toneMapping,b.toneMapping=xs,!0},this.hasRenderPass=function(){return M},this.end=function(b,T){b.toneMapping=x,m=!0;let _=r,w=a;for(let P=0;P<y.length;P++){const R=y[P];R.enabled!==!1&&(R.render(b,w,_,T),R.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,u.defines={},Ce.getTransfer(p)===He&&(u.defines.SRGB_TRANSFER="");const P=sv[g];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const om=new qn,rm=new bo(1,1),am=new Fp(1),lm=new Tp,cm=new $g,hm=new Up,Zd=[],Kd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),jd=new Float32Array(4);function br(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Zd[s];if(o===void 0&&(o=new Float32Array(s),Zd[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wc(n,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function av(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function hv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;jd.set(i),n.uniformMatrix2fv(this.addr,!1,jd),Sn(e,i)}}function uv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;Qd.set(i),n.uniformMatrix3fv(this.addr,!1,Qd),Sn(e,i)}}function dv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),Sn(e,i)}}function fv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function mv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function xv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function _v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function Mv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function bc(n){return n.version===0&&(n.compareFunction=wp,n.needsUpdate=!0),n}function yv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=bc(rm):o=om,e.setTexture2D(t||o,s)}function wv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cm,s)}function bv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bc(am):o=hm,e.setTextureCube(t||o,s)}function Sv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||lm,s)}function Ev(n){switch(n){case 5126:return rv;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return _v;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Tv(n,t){n.uniform1fv(this.addr,t)}function Av(n,t){const e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function Rv(n,t){const e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function Cv(n,t){const e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function Pv(n,t){const e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Lv(n,t){const e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dv(n,t){const e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Iv(n,t){n.uniform1iv(this.addr,t)}function Nv(n,t){n.uniform2iv(this.addr,t)}function Uv(n,t){n.uniform3iv(this.addr,t)}function kv(n,t){n.uniform4iv(this.addr,t)}function Fv(n,t){n.uniform1uiv(this.addr,t)}function Ov(n,t){n.uniform2uiv(this.addr,t)}function Bv(n,t){n.uniform3uiv(this.addr,t)}function zv(n,t){n.uniform4uiv(this.addr,t)}function Hv(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=bc(rm):r=om;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Gv(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||cm,o[r])}function Vv(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bc(am):r=hm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function Wv(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);bn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||lm,o[r])}function Xv(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Iv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return kv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}class qv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ev(e.type)}}class Yv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xv(e.type)}}class $v{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const ah=/(\w+)(\])?(\[|\.)?/g;function tf(n,t){n.seq.push(t),n.map[t.id]=t}function Zv(n,t,e){const i=n.name,s=i.length;for(ah.lastIndex=0;;){const o=ah.exec(i),r=ah.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){tf(e,c===void 0?new qv(a,n,t):new Yv(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new $v(a),tf(e,u)),e=u}}}class kl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Zv(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ef(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Kv=37297;let Jv=0;function Qv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const nf=new re;function jv(n){Ce._getMatrix(nf,Ce.workingColorSpace,n);const t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Kl:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Qv(n.getShaderSource(t),a)}else return o}function t5(n,t){const e=jv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const e5={[rp]:"Linear",[ap]:"Reinhard",[lp]:"Cineon",[cp]:"ACESFilmic",[up]:"AgX",[dp]:"Neutral",[hp]:"Custom"};function n5(n,t){const e=e5[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yl=new A;function i5(){Ce.getLuminanceCoefficients(yl);const n=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function o5(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function r5(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Jr(n){return n!==""}function of(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(a5,l5)}function l5(n,t){const e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}const c5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(n){return n.replace(c5,h5)}function h5(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function lf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const u5={[sa]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function d5(n){return u5[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const f5={[ga]:"ENVMAP_MODE_REFRACTION"};function p5(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":f5[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const m5={[Hu]:"ENVMAP_BLENDING_MULTIPLY",[fg]:"ENVMAP_BLENDING_MIX",[pg]:"ENVMAP_BLENDING_ADD"};function g5(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":m5[n.combine]||"ENVMAP_BLENDING_NONE"}function x5(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=d5(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p5(e),u=g5(e),f=s5(e),d=o5(o),p=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(g=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?Me.tonemapping_pars_fragment:"",e.toneMapping!==xs?n5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,t5("linearToOutputTexel",e.outputColorSpace),i5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),r=Tu(r),r=of(r,e),r=rf(r,e),a=Tu(a),a=of(a,e),a=rf(a,e),r=af(r),a=af(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=x+g+r,y=x+m+a,M=ef(s,s.VERTEX_SHADER,v),b=ef(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(b)||"",L=D.trim(),O=U.trim(),X=z.trim();let B=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,b);else{const Y=sf(s,M,"vertex"),Q=sf(s,b,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Y+`
`+Q)}else L!==""?jt("WebGLProgram: Program Info Log:",L):(O===""||X==="")&&(tt=!1);tt&&(R.diagnostics={runnable:B,programLog:L,vertexShader:{log:O,prefix:g},fragmentShader:{log:X,prefix:m}})}s.deleteShader(M),s.deleteShader(b),_=new kl(s,p),w=r5(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Kv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let v5=0;class _5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new M5(t),e.set(t,i)),i}}class M5{constructor(t){this.id=v5++,this.code=t,this.usedTimes=0}}function y5(n){return n===$s||n===ql||n===Yl}function w5(n,t,e,i,s,o){const r=new Ap,a=new _5,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,P,R,D,U){const z=R.fog,L=D.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||O,X),tt=f[_.type];let Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=Q!==void 0?Q.length:0;let At=0;L.morphAttributes.position!==void 0&&(At=1),L.morphAttributes.normal!==void 0&&(At=2),L.morphAttributes.color!==void 0&&(At=3);let Dt,q,rt,gt;if(tt){const Et=Wi[tt];Dt=Et.vertexShader,q=Et.fragmentShader}else{Dt=_.vertexShader,q=_.fragmentShader;const Et=a.getVertexShaderStage(_),ze=a.getFragmentShaderStage(_);a.update(_,Et,ze),rt=Et.id,gt=ze.id}const Lt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,we=D.isBatchedMesh===!0,qt=!!_.map,le=!!_.matcap,de=!!B,j=de&&B.isPMREMTexture===!0,ft=!!_.aoMap,dt=!!_.lightMap,bt=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,Ft=!!_.displacementMap,Ot=!!_.emissiveMap,ue=!!_.metalnessMap,ne=!!_.roughnessMap,be=_.anisotropy>0,k=_.clearcoat>0,te=_.diffuseRoughness>0,ce=_.dispersion>0,ve=_.retroreflectivity>0,ht=_.iridescence>0,Pe=_.sheen>0,Bt=_.transmission>0,Zt=be&&!!_.anisotropyMap,C=k&&!!_.clearcoatMap,S=k&&!!_.clearcoatNormalMap,H=k&&!!_.clearcoatRoughnessMap,at=te&&!!_.diffuseRoughnessMap,et=ht&&!!_.iridescenceMap,nt=ht&&!!_.iridescenceThicknessMap,st=Pe&&!!_.sheenColorMap,G=Pe&&!!_.sheenRoughnessMap,J=!!_.specularMap,_t=!!_.specularColorMap,N=!!_.specularIntensityMap,K=Bt&&!!_.transmissionMap,$=Bt&&!!_.thicknessMap,vt=!!_.gradientMap,mt=!!_.alphaMap,ut=_.alphaTest>0,Yt=!!_.alphaHash,_e=!!_.extensions;let pt=xs;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(pt=n.toneMapping);const Kt=j?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ge={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Dt,fragmentShader:q,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:le,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:j,envMapMaxLod:j?Kt.length-1:null,envMapSize:j?Kt[0].width:null,aoMap:ft,lightMap:dt,bumpMap:bt,normalMap:xt,displacementMap:Ft,emissiveMap:Ot,normalMapObjectSpace:xt&&_.normalMapType===xg,normalMapTangentSpace:xt&&_.normalMapType===$l,packedNormalMap:xt&&_.normalMapType===$l&&y5(_.normalMap.format),metalnessMap:ue,roughnessMap:ne,anisotropy:be,anisotropyMap:Zt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:te,diffuseRoughnessMap:at,dispersion:ce,retroreflection:ve,iridescence:ht,iridescenceMap:et,iridescenceThicknessMap:nt,sheen:Pe,sheenColorMap:st,sheenRoughnessMap:G,specularMap:J,specularColorMap:_t,specularIntensityMap:N,transmission:Bt,transmissionMap:K,thicknessMap:$,gradientMap:vt,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:ut,alphaHash:Yt,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:ft&&d(_.aoMap.channel),lightMapUv:dt&&d(_.lightMap.channel),bumpMapUv:bt&&d(_.bumpMap.channel),normalMapUv:xt&&d(_.normalMap.channel),displacementMapUv:Ft&&d(_.displacementMap.channel),emissiveMapUv:Ot&&d(_.emissiveMap.channel),metalnessMapUv:ue&&d(_.metalnessMap.channel),roughnessMapUv:ne&&d(_.roughnessMap.channel),anisotropyMapUv:Zt&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:st&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:G&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:_t&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:K&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:mt&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||be),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(qt||mt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:At,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Et=>Et.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Ce.getTransfer(_.map.colorSpace)===He,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(_.emissiveMap.colorSpace)===He,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===Xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_e&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&_.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function g(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(w,_),x(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function v(_){const w=f[_.type];let P;if(w){const R=Wi[w];P=Kp.clone(R.uniforms)}else P=_.uniforms;return P}function y(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new x5(n,w,_,s),c.push(P),h.set(w,P)),P}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:T}}function b5(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function S5(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,m,x){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:r(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=r(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=m,v.group=x),t++,v}function l(f,d,p,g,m,x,v){v.reversedDepth===!0&&(m=-m);const y=a(f,d,p,g,m,x);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,d,p,g,m,x){const v=a(f,d,p,g,m,x);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||S5),i.length>1&&i.sort(d||cf),s.length>1&&s.sort(d||cf)}function u(){for(let f=t,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:u,sort:h}}function E5(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new hf,n.set(i,[r])):s>=o.length?(r=new hf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function T5(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new St};break;case"SpotLight":e={position:new A,direction:new A,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function A5(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let R5=0;function C5(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P5(n){const t=new T5,e=A5(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const s=new A,o=new ae,r=new ae;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,p=0,g=0,m=0,x=0,v=0,y=0,M=0,b=0,T=0,_=0,w=0,P=0,R=0;c.sort(C5);for(let U=0,z=c.length;U<z;U++){const L=c[U],O=L.color,X=L.intensity,B=L.distance;let tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$s?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*X,u+=O.g*X,f+=O.b*X;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],X);R++}else if(L.isSunLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,it=e.get(L);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=tt;const At=Q.getViewportCount();for(let Dt=0;Dt<At;Dt++)i.sunShadowMatrix[g+Dt]=Q.getMatrix(Dt),i.sunShadowCascade[g+Dt]=Q._cascadeData[Dt];g+=At,p++}i.sun[d]=Y,d++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,it=e.get(L);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=tt,i.directionalShadowMatrix[m]=L.shadow.matrix,b++}i.directional[m]=Y,m++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(O).multiplyScalar(X),Y.distance=B,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[v]=Y;const Q=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,Q.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){const it=e.get(L);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=tt,_++}v++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(O).multiplyScalar(X),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=Y,y++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const Q=L.shadow,it=e.get(L);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,i.pointShadow[x]=it,i.pointShadowMap[x]=tt,i.pointShadowMatrix[x]=L.shadow.matrix,T++}i.point[x]=Y,x++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(X),Y.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[M]=Y,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==x||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==b||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=x,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,D.sunLength=d,D.directionalLength=m,D.pointLength=x,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=b,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=R,i.version=R5++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,m=0;const x=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const b=i.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(x),u++}else if(M.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),f++}else if(M.isSpotLight){const b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),p++}else if(M.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),r.identity(),o.copy(M.matrixWorld),o.premultiply(x),r.extractRotation(o),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){const b=i.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function uf(n){const t=new P5(n),e=[],i=[],s=[];function o(u){h.camera=u,e.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function L5(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new uf(n),t.set(s,[a])):o>=r.length?(a=new uf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const D5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I5=`uniform sampler2D shadow_pass;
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
}`,N5=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],U5=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],df=new ae,Or=new A,lh=new A;function k5(n,t,e){let i=new Ma;const s=new ot,o=new ot,r=new Je,a=new $2,l=new Z2,c={},h=e.maxTextureSize,u={[yo]:Xn,[Xn]:yo,[tn]:tn},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:D5,fragmentShader:I5}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new me;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ye(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let x=this.type;this.render=function(T,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===$1&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ir),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=x!==this.type;z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=T.length;L<O;L++){const X=T[L],B=X.shadow;if(B===void 0){jt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const tt=B.getFrameExtents();s.multiply(tt),o.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/tt.x),s.x=o.x*tt.x,B.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/tt.y),s.y=o.y*tt.y,B.mapSize.y=o.y));const Y=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Zr){if(X.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new pi(s.x,s.y,{format:$s,type:Fi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new bo(s.x,s.y,Di),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Ys,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un}else X.isPointLight?(B.map=new yc(s.x),B.map.depthTexture=new Fp(s.x,es)):(B.map=new pi(s.x,s.y),B.map.depthTexture=new bo(s.x,s.y,es)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Ys,this.type===sa?(B.map.depthTexture.compareFunction=Y?yp:Mp,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,w);const it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let At=0;At<Q;At++){const Dt=B.getCamera(At);if(X.isPointLight){const q=B.camera,rt=B.matrix,gt=X.distance||q.far;gt!==q.far&&(q.far=gt,q.updateProjectionMatrix()),Or.setFromMatrixPosition(X.matrixWorld),q.position.copy(Or),lh.copy(q.position),lh.add(N5[At]),q.up.copy(U5[At]),q.lookAt(lh),q.updateMatrixWorld(),rt.makeTranslation(-Or.x,-Or.y,-Or.z),df.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(df,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,At),n.clear();else{At===0&&(n.setRenderTarget(B.map),n.clear());const q=B.getViewport(At);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),U.viewport(r)}i=B.getFrustum(At),M(_,w,Dt,X,it,this.type)}B.isPointLightShadow!==!0&&this.type===Zr&&v(B,w),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,D)};function v(T,_){const w=t.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new pi(s.x,s.y,{format:$s,type:Fi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,w,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,w,d,g,null)}function y(T,_,w,P){let R=null;const D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,z=_.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let O=L[z];O===void 0&&(O=R.clone(),L[z]=O,_.addEventListener("dispose",b)),R=O}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Zr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=w}return R}function M(T,_,w,P,R,D){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Zr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const L=t.update(T),O=T.material;if(Array.isArray(O)){const X=L.groups;for(let B=0,tt=X.length;B<tt;B++){const Y=X[B],Q=O[Y.materialIndex];if(Q&&Q.visible){const it=y(T,Q,P,D);T.onBeforeShadow(n,T,_,w,L,it,Y),n.renderBufferDirect(w,null,L,it,T,Y),T.onAfterShadow(n,T,_,w,L,it,Y)}}}else if(O.visible){const X=y(T,O,P,D);T.onBeforeShadow(n,T,_,w,L,X,null),n.renderBufferDirect(w,null,L,X,T,null),T.onAfterShadow(n,T,_,w,L,X,null)}}const z=T.children;for(let L=0,O=z.length;L<O;L++)M(z[L],_,w,P,R,D)}function b(T){T.target.removeEventListener("dispose",b);for(const w in c){const P=c[w],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function F5(n,t){function e(){let N=!1;const K=new Je;let $=null;const vt=new Je(0,0,0,0);return{setMask:function(mt){$!==mt&&!N&&(n.colorMask(mt,mt,mt,mt),$=mt)},setLocked:function(mt){N=mt},setClear:function(mt,ut,Yt,_e,pt){pt===!0&&(mt*=_e,ut*=_e,Yt*=_e),K.set(mt,ut,Yt,_e),vt.equals(K)===!1&&(n.clearColor(mt,ut,Yt,_e),vt.copy(K))},reset:function(){N=!1,$=null,vt.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,$=null,vt=null,mt=null;return{setReversed:function(ut){if(K!==ut){const Yt=t.get("EXT_clip_control");ut?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),K=ut;const _e=mt;mt=null,this.setClear(_e)}},getReversed:function(){return K},setTest:function(ut){ut?Mt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(ut){$!==ut&&!N&&(n.depthMask(ut),$=ut)},setFunc:function(ut){if(K&&(ut=Ag[ut]),vt!==ut){switch(ut){case Oh:n.depthFunc(n.NEVER);break;case Bh:n.depthFunc(n.ALWAYS);break;case zh:n.depthFunc(n.LESS);break;case ma:n.depthFunc(n.LEQUAL);break;case Hh:n.depthFunc(n.EQUAL);break;case Gh:n.depthFunc(n.GEQUAL);break;case Vh:n.depthFunc(n.GREATER);break;case Wh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=ut}},setLocked:function(ut){N=ut},setClear:function(ut){mt!==ut&&(mt=ut,K&&(ut=1-ut),n.clearDepth(ut))},reset:function(){N=!1,$=null,vt=null,mt=null,K=!1}}}function s(){let N=!1,K=null,$=null,vt=null,mt=null,ut=null,Yt=null,_e=null,pt=null;return{setTest:function(Kt){N||(Kt?Mt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Kt){K!==Kt&&!N&&(n.stencilMask(Kt),K=Kt)},setFunc:function(Kt,ge,Et){($!==Kt||vt!==ge||mt!==Et)&&(n.stencilFunc(Kt,ge,Et),$=Kt,vt=ge,mt=Et)},setOp:function(Kt,ge,Et){(ut!==Kt||Yt!==ge||_e!==Et)&&(n.stencilOp(Kt,ge,Et),ut=Kt,Yt=ge,_e=Et)},setLocked:function(Kt){N=Kt},setClear:function(Kt){pt!==Kt&&(n.clearStencil(Kt),pt=Kt)},reset:function(){N=!1,K=null,$=null,vt=null,mt=null,ut=null,Yt=null,_e=null,pt=null}}}const o=new e,r=new i,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],g=null,m=!1,x=null,v=null,y=null,M=null,b=null,T=null,_=null,w=new St(0,0,0),P=0,R=!1,D=null,U=null,z=null,L=null,O=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,tt=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=tt>=2);let Q=null,it={};const At=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),q=new Je().fromArray(At),rt=new Je().fromArray(Dt);function gt(N,K,$,vt){const mt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(N,ut),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<$;Yt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(K+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ut}const Lt={};Lt[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),r.setFunc(ma),bt(!1),xt(Q0),Mt(n.CULL_FACE),ft(ir);function Mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function we(N,K){return f[N]!==K?(n.bindFramebuffer(N,K),f[N]=K,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=K),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=K),!0):!1}function qt(N,K){let $=p,vt=!1;if(N){$=d.get(K),$===void 0&&($=[],d.set(K,$));const mt=N.textures;if($.length!==mt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Yt=mt.length;ut<Yt;ut++)$[ut]=n.COLOR_ATTACHMENT0+ut;$.length=mt.length,vt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,vt=!0);vt&&n.drawBuffers($)}function le(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const de={[Jo]:n.FUNC_ADD,[K1]:n.FUNC_SUBTRACT,[J1]:n.FUNC_REVERSE_SUBTRACT};de[Q1]=n.MIN,de[j1]=n.MAX;const j={[tg]:n.ZERO,[eg]:n.ONE,[ng]:n.SRC_COLOR,[sp]:n.SRC_ALPHA,[lg]:n.SRC_ALPHA_SATURATE,[rg]:n.DST_COLOR,[sg]:n.DST_ALPHA,[ig]:n.ONE_MINUS_SRC_COLOR,[op]:n.ONE_MINUS_SRC_ALPHA,[ag]:n.ONE_MINUS_DST_COLOR,[og]:n.ONE_MINUS_DST_ALPHA,[cg]:n.CONSTANT_COLOR,[hg]:n.ONE_MINUS_CONSTANT_COLOR,[ug]:n.CONSTANT_ALPHA,[dg]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,K,$,vt,mt,ut,Yt,_e,pt,Kt){if(N===ir){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(Mt(n.BLEND),m=!0),N!==Z1){if(N!==x||Kt!==R){if((v!==Jo||b!==Jo)&&(n.blendEquation(n.FUNC_ADD),v=Jo,b=Jo),Kt)switch(N){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case j0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:De("WebGLState: Invalid blending: ",N);break}else switch(N){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case j0:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",N);break}y=null,M=null,T=null,_=null,w.set(0,0,0),P=0,x=N,R=Kt}return}mt=mt||K,ut=ut||$,Yt=Yt||vt,(K!==v||mt!==b)&&(n.blendEquationSeparate(de[K],de[mt]),v=K,b=mt),($!==y||vt!==M||ut!==T||Yt!==_)&&(n.blendFuncSeparate(j[$],j[vt],j[ut],j[Yt]),y=$,M=vt,T=ut,_=Yt),(_e.equals(w)===!1||pt!==P)&&(n.blendColor(_e.r,_e.g,_e.b,pt),w.copy(_e),P=pt),x=N,R=!1}function dt(N,K){N.side===tn?Nt(n.CULL_FACE):Mt(n.CULL_FACE);let $=N.side===Xn;K&&($=!$),bt($),N.blending===sr&&N.transparent===!1?ft(ir):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),o.setMask(N.colorWrite);const vt=N.stencilWrite;a.setTest(vt),vt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function xt(N){N!==q1?(Mt(n.CULL_FACE),N!==U&&(N===Q0?n.cullFace(n.BACK):N===Y1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),U=N}function Ft(N){N!==z&&(B&&n.lineWidth(N),z=N)}function Ot(N,K,$){N?(Mt(n.POLYGON_OFFSET_FILL),(L!==K||O!==$)&&(L=K,O=$,r.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):Nt(n.POLYGON_OFFSET_FILL)}function ue(N){N?Mt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function ne(N){N===void 0&&(N=n.TEXTURE0+X-1),Q!==N&&(n.activeTexture(N),Q=N)}function be(N,K,$){$===void 0&&(Q===null?$=n.TEXTURE0+X-1:$=Q);let vt=it[$];vt===void 0&&(vt={type:void 0,texture:void 0},it[$]=vt),(vt.type!==N||vt.texture!==K)&&(Q!==$&&(n.activeTexture($),Q=$),n.bindTexture(N,K||Lt[N]),vt.type=N,vt.texture=K)}function k(){const N=it[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function te(){try{n.compressedTexImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function ve(){try{n.texSubImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function ht(){try{n.texSubImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function Zt(){try{n.texStorage2D(...arguments)}catch(N){De("WebGLState:",N)}}function C(){try{n.texStorage3D(...arguments)}catch(N){De("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function H(){try{n.texImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function at(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function et(N,K){u[N]!==K&&(n.pixelStorei(N,K),u[N]=K)}function nt(N){q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function st(N){rt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function G(N,K){let $=c.get(K);$===void 0&&($=new WeakMap,c.set(K,$));let vt=$.get(N);vt===void 0&&(vt=n.getUniformBlockIndex(K,N.name),n.uniformBlockBinding(K,vt,vt),$.set(N,vt))}function J(N,K,$){const mt=c.get(K).get(N);l[mt]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,$),l[mt]=$)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,it={},f={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,v=null,y=null,M=null,b=null,T=null,_=null,w=new St(0,0,0),P=0,R=!1,D=null,U=null,z=null,L=null,O=null,q.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Mt,disable:Nt,bindFramebuffer:we,drawBuffers:qt,useProgram:le,setBlending:ft,setMaterial:dt,setFlipSided:bt,setCullFace:xt,setLineWidth:Ft,setPolygonOffset:Ot,setScissorTest:ue,activeTexture:ne,bindTexture:be,unbindTexture:k,compressedTexImage2D:te,compressedTexImage3D:ce,texImage2D:S,texImage3D:H,pixelStorei:et,getParameter:at,updateUBOMapping:G,uniformBlockBinding:J,texStorage2D:Zt,texStorage3D:C,texSubImage2D:ve,texSubImage3D:ht,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Bt,scissor:nt,viewport:st,reset:_t}}function O5(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return m?new OffscreenCanvas(C,S):Jl("canvas")}function v(C,S,H){let at=1;const et=Zt(C);if((et.width>H||et.height>H)&&(at=H/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const nt=Math.floor(at*et.width),st=Math.floor(at*et.height);f===void 0&&(f=x(nt,st));const G=S?x(nt,st):f;return G.width=nt,G.height=st,G.getContext("2d").drawImage(C,0,0,nt,st),jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+nt+"x"+st+")."),G}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function y(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,S,H,at,et,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st;at&&(st=t.get("EXT_texture_norm16"),st||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=S;if(S===n.RED&&(H===n.FLOAT&&(G=n.R32F),H===n.HALF_FLOAT&&(G=n.R16F),H===n.UNSIGNED_BYTE&&(G=n.R8),H===n.UNSIGNED_SHORT&&st&&(G=st.R16_EXT),H===n.SHORT&&st&&(G=st.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(G=n.R8UI),H===n.UNSIGNED_SHORT&&(G=n.R16UI),H===n.UNSIGNED_INT&&(G=n.R32UI),H===n.BYTE&&(G=n.R8I),H===n.SHORT&&(G=n.R16I),H===n.INT&&(G=n.R32I)),S===n.RG&&(H===n.FLOAT&&(G=n.RG32F),H===n.HALF_FLOAT&&(G=n.RG16F),H===n.UNSIGNED_BYTE&&(G=n.RG8),H===n.UNSIGNED_SHORT&&st&&(G=st.RG16_EXT),H===n.SHORT&&st&&(G=st.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(G=n.RG8UI),H===n.UNSIGNED_SHORT&&(G=n.RG16UI),H===n.UNSIGNED_INT&&(G=n.RG32UI),H===n.BYTE&&(G=n.RG8I),H===n.SHORT&&(G=n.RG16I),H===n.INT&&(G=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(G=n.RGB8UI),H===n.UNSIGNED_SHORT&&(G=n.RGB16UI),H===n.UNSIGNED_INT&&(G=n.RGB32UI),H===n.BYTE&&(G=n.RGB8I),H===n.SHORT&&(G=n.RGB16I),H===n.INT&&(G=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),H===n.UNSIGNED_INT&&(G=n.RGBA32UI),H===n.BYTE&&(G=n.RGBA8I),H===n.SHORT&&(G=n.RGBA16I),H===n.INT&&(G=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&st&&(G=st.RGB16_EXT),H===n.SHORT&&st&&(G=st.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),S===n.RGBA){const J=nt?Kl:Ce.getTransfer(et);H===n.FLOAT&&(G=n.RGBA32F),H===n.HALF_FLOAT&&(G=n.RGBA16F),H===n.UNSIGNED_BYTE&&(G=J===He?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&st&&(G=st.RGBA16_EXT),H===n.SHORT&&st&&(G=st.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(C,S){let H;return C?S===null||S===es||S===dr?H=n.DEPTH24_STENCIL8:S===Di?H=n.DEPTH32F_STENCIL8:S===xa&&(H=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===es||S===dr?H=n.DEPTH_COMPONENT24:S===Di?H=n.DEPTH_COMPONENT32F:S===xa&&(H=n.DEPTH_COMPONENT16),H}function w(C,S){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Un&&C.minFilter!==vn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){const S=new WeakRef(C);i.get(C).__ref=S,p.add(S),g.register(C,S,S)}function R(C){const S=i.get(C).__ref;S!==void 0&&(p.delete(S),g.unregister(S))}function D(C){z(C.target)}function U(C){L(C.target)}function z(C){C.removeEventListener("dispose",D),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",U),R(C),tt(C)}function O(){for(const C of p){const S=C.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):z(S))}p.clear(),u.clear()}function X(C){const S=i.get(C);if(S.__webglInit===void 0)return;const H=C.source,at=d.get(H);if(at){const et=at[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(C),Object.keys(at).length===0&&d.delete(H)}i.remove(C)}function B(C){const S=i.get(C);n.deleteTexture(S.__webglTexture);const H=C.source,at=d.get(H);delete at[S.__cacheKey],r.memory.textures--}function tt(C){const S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();const H=C.depthTexture;if(H&&H.renderTarget===C&&z(H),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let nt=0;nt<S.__webglFramebuffer[et].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[et][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const at=C.textures;for(let et=0,nt=at.length;et<nt;et++){const st=i.get(at[et]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),r.memory.textures--),i.remove(at[et])}i.remove(C)}let Y=0;function Q(){Y=0}function it(){return Y}function At(C){Y=C}function Dt(){const C=Y;return C>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function q(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function rt(C,S){const H=i.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const at=C.image;if(at===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(H,C,S);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function gt(C,S){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){dt(H,C,S);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Lt(C,S){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){dt(H,C,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function Mt(C,S){const H=i.get(C);if(C.version>0&&H.__version!==C.version){bt(H,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const Nt={[wo]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[Xh]:n.MIRRORED_REPEAT},we={[Un]:n.NEAREST,[mg]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Ic]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},qt={[_g]:n.NEVER,[wp]:n.ALWAYS,[Mg]:n.LESS,[Mp]:n.LEQUAL,[yg]:n.EQUAL,[yp]:n.GEQUAL,[wg]:n.GREATER,[bg]:n.NOTEQUAL};function le(C,S){if(S.type===Di&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===vn||S.magFilter===Ic||S.magFilter===Wa||S.magFilter===Li||S.minFilter===vn||S.minFilter===Ic||S.minFilter===Wa||S.minFilter===Li)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Nt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Nt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Nt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,we[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,we[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,qt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==Wa&&S.minFilter!==Li||S.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function de(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),P(S));const at=S.source;let et=d.get(at);et===void 0&&(et={},d.set(at,et));const nt=q(S);if(nt!==C.__cacheKey){et[nt]===void 0&&(et[nt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),et[nt].usedTimes++;const st=et[C.__cacheKey];st!==void 0&&(et[C.__cacheKey].usedTimes--,st.usedTimes===0&&B(S)),C.__cacheKey=nt,C.__webglTexture=et[nt].texture}return H}function j(C,S,H){return Math.floor(Math.floor(C/H)/S)}function ft(C,S,H,at){const nt=C.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,at,S.data);else{nt.sort((N,K)=>N.start-K.start);let st=0;for(let N=1;N<nt.length;N++){const K=nt[st],$=nt[N],vt=K.start+K.count,mt=j($.start,S.width,4),ut=j(K.start,S.width,4);$.start<=vt+1&&mt===ut&&j($.start+$.count-1,S.width,4)===mt?K.count=Math.max(K.count,$.start+$.count-K.start):(++st,nt[st]=$)}nt.length=st+1;const G=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,K=nt.length;N<K;N++){const $=nt[N],vt=Math.floor($.start/4),mt=Math.ceil($.count/4),ut=vt%S.width,Yt=Math.floor(vt/S.width),_e=mt,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(n.TEXTURE_2D,0,ut,Yt,_e,pt,H,at,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,G),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function dt(C,S,H){let at=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=n.TEXTURE_3D);const et=de(C,S),nt=S.source;e.bindTexture(at,C.__webglTexture,n.TEXTURE0+H);const st=i.get(nt);if(nt.version!==st.__version||et===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const pt=Ce.getPrimaries(Ce.workingColorSpace),Kt=S.colorSpace===Os?null:Ce.getPrimaries(S.colorSpace),ge=S.colorSpace===Os||pt===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=v(S.image,!1,s.maxTextureSize);J=Bt(S,J);const _t=o.convert(S.format,S.colorSpace),N=o.convert(S.type);let K=T(S.internalFormat,_t,N,S.normalized,S.colorSpace,S.isVideoTexture);le(at,S);let $;const vt=S.mipmaps,mt=S.isVideoTexture!==!0,ut=st.__version===void 0||et===!0,Yt=nt.dataReady,_e=w(S,J);if(S.isDepthTexture)K=_(S.format===Hs,S.type),ut&&(mt?e.texStorage2D(n.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,K,J.width,J.height,0,_t,N,null));else if(S.isDataTexture)if(vt.length>0){mt&&ut&&e.texStorage2D(n.TEXTURE_2D,_e,K,vt[0].width,vt[0].height);for(let pt=0,Kt=vt.length;pt<Kt;pt++)$=vt[pt],mt?Yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,$.width,$.height,_t,N,$.data):e.texImage2D(n.TEXTURE_2D,pt,K,$.width,$.height,0,_t,N,$.data);S.generateMipmaps=!1}else mt?(ut&&e.texStorage2D(n.TEXTURE_2D,_e,K,J.width,J.height),Yt&&ft(S,J,_t,N)):e.texImage2D(n.TEXTURE_2D,0,K,J.width,J.height,0,_t,N,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){mt&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_e,K,vt[0].width,vt[0].height,J.depth);for(let pt=0,Kt=vt.length;pt<Kt;pt++)if($=vt[pt],S.format!==Ki)if(_t!==null)if(mt){if(Yt)if(S.layerUpdates.size>0){const ge=Wd($.width,$.height,S.format,S.type);for(const Et of S.layerUpdates){const ze=$.data.subarray(Et*ge/$.data.BYTES_PER_ELEMENT,(Et+1)*ge/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Et,$.width,$.height,1,_t,ze)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,$.width,$.height,J.depth,_t,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,K,$.width,$.height,J.depth,0,$.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,$.width,$.height,J.depth,_t,N,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,K,$.width,$.height,J.depth,0,_t,N,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{mt&&ut&&e.texStorage2D(n.TEXTURE_2D,_e,K,vt[0].width,vt[0].height);for(let pt=0,Kt=vt.length;pt<Kt;pt++)$=vt[pt],S.format!==Ki?_t!==null?mt?Yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,$.width,$.height,_t,$.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,K,$.width,$.height,0,$.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,$.width,$.height,_t,N,$.data):e.texImage2D(n.TEXTURE_2D,pt,K,$.width,$.height,0,_t,N,$.data)}else if(S.isDataArrayTexture)if(mt){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_e,K,J.width,J.height,J.depth),Yt)if(S.layerUpdates.size>0){const pt=Wd(J.width,J.height,S.format,S.type);for(const Kt of S.layerUpdates){const ge=J.data.subarray(Kt*pt/J.data.BYTES_PER_ELEMENT,(Kt+1)*pt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,_t,N,ge)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,_t,N,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,_t,N,J.data);else if(S.isData3DTexture)mt?(ut&&e.texStorage3D(n.TEXTURE_3D,_e,K,J.width,J.height,J.depth),Yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,_t,N,J.data)):e.texImage3D(n.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,_t,N,J.data);else if(S.isFramebufferTexture){if(ut)if(mt)e.texStorage2D(n.TEXTURE_2D,_e,K,J.width,J.height);else{let pt=J.width,Kt=J.height;for(let ge=0;ge<_e;ge++)e.texImage2D(n.TEXTURE_2D,ge,K,pt,Kt,0,_t,N,null),pt>>=1,Kt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const pt=n.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),J.parentNode!==pt){pt.appendChild(J),u.add(S),pt.onpaint=Kt=>{const ge=Kt.changedElements;for(const Et of u)ge.includes(Et.image)&&(Et.needsUpdate=!0)},pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const ge=n.RGBA,Et=n.RGBA,ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ge,Et,ze,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(vt.length>0){if(mt&&ut){const pt=Zt(vt[0]);e.texStorage2D(n.TEXTURE_2D,_e,K,pt.width,pt.height)}for(let pt=0,Kt=vt.length;pt<Kt;pt++)$=vt[pt],mt?Yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,_t,N,$):e.texImage2D(n.TEXTURE_2D,pt,K,_t,N,$);S.generateMipmaps=!1}else if(mt){if(ut){const pt=Zt(J);e.texStorage2D(n.TEXTURE_2D,_e,K,pt.width,pt.height)}Yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,N,J)}else e.texImage2D(n.TEXTURE_2D,0,K,_t,N,J);y(S)&&S.mipmapsAutoUpdate===!0&&M(at),st.__version=nt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function bt(C,S,H){if(S.image.length!==6)return;const at=de(C,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const nt=i.get(et);if(et.version!==nt.__version||at===!0){e.activeTexture(n.TEXTURE0+H);const st=Ce.getPrimaries(Ce.workingColorSpace),G=S.colorSpace===Os?null:Ce.getPrimaries(S.colorSpace),J=S.colorSpace===Os||st===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const _t=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,K=[];for(let Et=0;Et<6;Et++)!_t&&!N?K[Et]=v(S.image[Et],!0,s.maxCubemapSize):K[Et]=N?S.image[Et].image:S.image[Et],K[Et]=Bt(S,K[Et]);const $=K[0],vt=o.convert(S.format,S.colorSpace),mt=o.convert(S.type);let ut=T(S.internalFormat,vt,mt,S.normalized,S.colorSpace);const Yt=S.isVideoTexture!==!0,_e=nt.__version===void 0||at===!0,pt=et.dataReady;let Kt=w(S,$);le(n.TEXTURE_CUBE_MAP,S);let ge;if(S.isDepthTexture){if(ut=_(S.format===Hs,S.type),_e)if(Yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,$.width,$.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ut,$.width,$.height,0,vt,mt,null)}else if(_t){Yt&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,ut,$.width,$.height);for(let Et=0;Et<6;Et++){ge=K[Et].mipmaps;for(let ze=0;ze<ge.length;ze++){const Tn=ge[ze];S.format!==Ki?vt!==null?Yt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze,0,0,Tn.width,Tn.height,vt,Tn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze,ut,Tn.width,Tn.height,0,Tn.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze,0,0,Tn.width,Tn.height,vt,mt,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze,ut,Tn.width,Tn.height,0,vt,mt,Tn.data)}}}else{if(ge=S.mipmaps,Yt&&_e){ge.length>0&&Kt++;const Et=Zt(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,ut,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(N){Yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,K[Et].width,K[Et].height,vt,mt,K[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ut,K[Et].width,K[Et].height,0,vt,mt,K[Et].data);for(let ze=0;ze<ge.length;ze++){const Rs=ge[ze].image[Et].image;Yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze+1,0,0,Rs.width,Rs.height,vt,mt,Rs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze+1,ut,Rs.width,Rs.height,0,vt,mt,Rs.data)}}else{Yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,mt,K[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ut,vt,mt,K[Et]);for(let ze=0;ze<ge.length;ze++){const Tn=ge[ze];Yt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze+1,0,0,vt,mt,Tn.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ze+1,ut,vt,mt,Tn.image[Et])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),nt.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,H,at,et,nt){const st=o.convert(H.format,H.colorSpace),G=o.convert(H.type),J=T(H.internalFormat,st,G,H.normalized,H.colorSpace),_t=i.get(S),N=i.get(H);if(N.__renderTarget=S,!_t.__hasExternalTextures){const K=Math.max(1,S.width>>nt),$=Math.max(1,S.height>>nt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,nt,J,K,$,S.depth,0,st,G,null):e.texImage2D(et,nt,J,K,$,0,st,G,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,et,N.__webglTexture,0,ve(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,et,N.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(C,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){const at=S.depthTexture,et=at&&at.isDepthTexture?at.type:null,nt=_(S.stencilBuffer,et),st=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(S),nt,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,C)}else{const at=S.textures;for(let et=0;et<at.length;et++){const nt=at[et],st=o.convert(nt.format,nt.colorSpace),G=o.convert(nt.type),J=T(nt.internalFormat,st,G,nt.normalized,nt.colorSpace);ht(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(S),J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(C,S,H){const at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(S.depthTexture);et.__renderTarget=S;const nt=at?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||nt.width!==S.width||nt.height!==S.height)&&(nt.width=S.width,nt.height=S.height,S.depthTexture.needsUpdate=!0),at?Mt(S.depthTexture,0):rt(S.depthTexture,0);const st=et.__webglTexture,G=ve(S),J=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_t=S.depthTexture.format===Hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ys)ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,J,st,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,_t,J,st,0);else if(S.depthTexture.format===Hs)ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,J,st,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,_t,J,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){const S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const at=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=at}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)Ot(S.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?Ot(S.__webglFramebuffer[0],C,0):Ot(S.__webglFramebuffer,C,0);else if(H){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=n.createRenderbuffer(),Ft(S.__webglDepthbuffer[at],C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ft(S.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(C,S,H){const at=i.get(C);S!==void 0&&xt(at.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ue(C)}function be(C){const S=C.texture,H=i.get(C),at=i.get(S);C.addEventListener("dispose",U),P(C);const et=C.textures,nt=C.isWebGLCubeRenderTarget===!0,st=et.length>1;if(st||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=S.version,r.memory.textures++),nt){H.__webglFramebuffer=[];for(let G=0;G<6;G++)if(S.mipmaps.length>0){H.__webglFramebuffer[G]=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[G][J]=n.createFramebuffer()}else H.__webglFramebuffer[G]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let G=0;G<S.mipmaps.length;G++)H.__webglFramebuffer[G]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(st)for(let G=0,J=et.length;G<J;G++){const _t=i.get(et[G]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&ht(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let G=0;G<et.length;G++){const J=et[G];H.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[G]);const _t=o.convert(J.format,J.colorSpace),N=o.convert(J.type),K=T(J.internalFormat,_t,N,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),$=ve(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,H.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),le(n.TEXTURE_CUBE_MAP,S);for(let G=0;G<6;G++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)xt(H.__webglFramebuffer[G][J],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,J);else xt(H.__webglFramebuffer[G],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);y(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(st){for(let G=0,J=et.length;G<J;G++){const _t=et[G],N=i.get(_t);let K=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,N.__webglTexture),le(K,_t),xt(H.__webglFramebuffer,C,_t,n.COLOR_ATTACHMENT0+G,K,0),y(_t)&&M(K)}e.unbindTexture()}else{let G=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(G=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,at.__webglTexture),le(G,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)xt(H.__webglFramebuffer[J],C,S,n.COLOR_ATTACHMENT0,G,J);else xt(H.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,G,0);y(S)?M(G):S.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function k(C){const S=C.textures;for(let H=0,at=S.length;H<at;H++){const et=S[H];if(y(et)&&et.mipmapsAutoUpdate===!0){const nt=b(C),st=i.get(et).__webglTexture;e.bindTexture(nt,st),M(nt),e.unbindTexture()}}}const te=[];function ce(C){if(C.samples>0){if(ht(C)===!1){const S=C.textures,H=C.width,at=C.height;let et=n.COLOR_BUFFER_BIT;const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(C),G=S.length>1;if(G)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[_t]);const N=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,H,at,0,0,H,at,et,n.NEAREST),l===!0&&(te.length=0,te.push(n.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&te.push(nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,st.__webglColorRenderbuffer[_t]);const N=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function ht(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(C){const S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Bt(C,S){const H=C.colorSpace,at=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Zl&&H!==Os&&(Ce.getTransfer(H)===He?(at!==Ki||et!==hi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",H)),S}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=it,this.setTextureUnits=At,this.setTexture2D=rt,this.setTexture2DArray=gt,this.setTexture3D=Lt,this.setTextureCube=Mt,this.rebindTextures=ne,this.setupRenderTarget=be,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ht,this.dispose=O}function B5(n,t){function e(i,s=Os){let o;const r=Ce.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pp)return n.BYTE;if(i===mp)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===Fi)return n.HALF_FLOAT;if(i===vp)return n.ALPHA;if(i===_p)return n.RGB;if(i===Ki)return n.RGBA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===Ia)return n.RED;if(i===Xu)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===qu)return n.RG_INTEGER;if(i===Yu)return n.RGBA_INTEGER;if(i===Dl||i===Il||i===Nl||i===Ul)if(r===He)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Dl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Dl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Il)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ul)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qh||i===Yh||i===$h||i===Zh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===qh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===Jh||i===Qh||i===jh||i===tu||i===ql||i===eu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Kh||i===Jh)return r===He?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Qh)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===jh)return o.COMPRESSED_R11_EAC;if(i===tu)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ql)return o.COMPRESSED_RG11_EAC;if(i===eu)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nu||i===iu||i===su||i===ou||i===ru||i===au||i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu||i===mu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===nu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===iu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===su)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ru)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===au)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===du)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mu)return r===He?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gu||i===xu||i===vu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===gu)return r===He?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_u||i===Mu||i===Yl||i===yu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===_u)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const z5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H5=`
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

}`;class G5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Op(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ln({vertexShader:z5,fragmentShader:H5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V5 extends Zs{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",m=new G5,x={},v=e.getContextAttributes();let y=null,M=null;const b=[],T=[],_=new ot;let w=null,P=null;const R=new Mi;R.viewport=new Je;const D=new Mi;D.viewport=new Je;const U=[R,D],z=new j2;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=b[q];return rt===void 0&&(rt=new zc,b[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=b[q];return rt===void 0&&(rt=new zc,b[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=b[q];return rt===void 0&&(rt=new zc,b[q]=rt),rt.getHandSpace()};function X(q){const rt=T.indexOf(q.inputSource);if(rt===-1)return;const gt=b[rt];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||r),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",tt);for(let q=0;q<b.length;q++){const rt=T[q];rt!==null&&(T[q]=null,b[q].disconnect(rt))}L=null,O=null,m.reset();for(const q in x)delete x[q];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),P!==null){const q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Lt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?Hs:Ys,Lt=v.stencil?dr:es);const Nt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new pi(f.textureWidth,f.textureHeight,{format:Ki,type:hi,depthTexture:new bo(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new pi(d.framebufferWidth,d.framebufferHeight,{format:Ki,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(q){for(let rt=0;rt<q.removed.length;rt++){const gt=q.removed[rt],Lt=T.indexOf(gt);Lt>=0&&(T[Lt]=null,b[Lt].disconnect(gt))}for(let rt=0;rt<q.added.length;rt++){const gt=q.added[rt];let Lt=T.indexOf(gt);if(Lt===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=T.length){T.push(gt),Lt=Nt;break}else if(T[Nt]===null){T[Nt]=gt,Lt=Nt;break}if(Lt===-1)break}const Mt=b[Lt];Mt&&Mt.connect(gt)}}function Y(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let rt=q.near,gt=q.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),z.near=D.near=R.near=rt,z.far=D.far=R.far=gt,(L!==z.near||O!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,O=z.far),z.layers.mask=q.layers.mask|6,R.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;const Lt=q.parent,Mt=z.cameras;Y(z,Lt);for(let Nt=0;Nt<Mt.length;Nt++)Y(Mt[Nt],Lt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,z,Lt)};function Q(q,rt,gt){gt===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_a*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(q){return x[q]};let it=null;function At(q,rt){if(h=rt.getViewerPose(c||r),p=rt,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Lt=!1;gt.length!==z.cameras.length&&(z.cameras.length=0,Lt=!0);for(let qt=0;qt<gt.length;qt++){const le=gt[qt];let de=null;if(d!==null)de=d.getViewport(le);else{const ft=u.getViewSubImage(f,le);de=ft.viewport,qt===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let j=U[qt];j===void 0&&(j=new Mi,j.layers.enable(qt),j.viewport=new Je,U[qt]=j),j.matrix.fromArray(le.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(le.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(de.x,de.y,de.width,de.height),qt===0&&(z.matrix.copy(j.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Lt===!0&&z.cameras.push(j)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();const qt=u.getDepthInformation(gt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let qt=0;qt<gt.length;qt++){const le=gt[qt].camera;if(le){let de=x[le];de||(de=new Op,x[le]=de);const j=u.getCameraImage(le);de.sourceTexture=j}}}}for(let gt=0;gt<b.length;gt++){const Lt=T[gt],Mt=b[gt];Lt!==null&&Mt!==void 0&&Mt.update(Lt,rt,c||r)}it&&it(q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}const Dt=new em;Dt.setAnimationLoop(At),this.setAnimationLoop=function(q){it=q},this.dispose=function(){}}}const W5=new ae,um=new re;um.set(-1,0,0,0,1,0,0,0,1);function X5(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Zp(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,y,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?o(m,x):x.isMeshLambertMaterial?(o(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(o(m,x),u(m,x)):x.isMeshPhongMaterial?(o(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(o(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(o(m,x),p(m,x)):x.isMeshDepthMaterial?o(m,x):x.isMeshDistanceMaterial?(o(m,x),g(m,x)):x.isMeshNormalMaterial?o(m,x):x.isLineBasicMaterial?(r(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function o(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Xn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Xn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const v=t.get(x),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(W5.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(um),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function r(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Xn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){const v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function q5(n,t,e,i){let s={},o={};function r(v,y){const M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,y){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const b=y.program;i.updateUBOMapping(v,b);const T=t.render.frame;o[v.id]!==T&&(c(v),o[v.id]=T)}function l(v){const y=n.createBuffer(),M=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){const w=M[T];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],T,P,b);else h(w,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,M,b){if(f(v,y,M,b)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const R=_[P],D=g(R,!0);u(R,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,b){const T=v.value,_=y+"_"+M;if(Array.isArray(T)){b[_]===void 0&&(b[_]=[]);const w=b[_];let P=!1;for(let R=0;R<T.length;R++)d(T[R],w,R)===!0&&(P=!0);return P}return d(T,b,_)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const b=y[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){const y=v.uniforms;let M=0;const b=16;for(let _=0,w=y.length;_<w;_++){const P=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,D=P.length;R<D;R++){const U=P[R],z=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(y[_])||Array.isArray(U.value);let O=M;for(let B=0,tt=z.length;B<tt;B++){const Y=z[B],Q=g(Y,L),it=M%b,At=it%Q.boundary,Dt=it+At;M+=At,Dt!==0&&b-Dt<Q.storage&&(M+=b-Dt),B===0&&(O=M),M+=Q.storage}const X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}const T=M%b;return T>0&&(M+=b-T),v.__size=M,v.__cache={},this}function g(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function x(){for(const v in s)n.deleteBuffer(s[v]);s={},o={}}return{bind:r,update:a,dispose:x}}const Y5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function $5(){return zi===null&&(zi=new ws(Y5,16,16,$s,Fi),zi.name="DFG_LUT",zi.minFilter=vn,zi.magFilter=vn,zi.wrapS=fs,zi.wrapT=fs,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Z5{constructor(t={}){const{canvas:e=Eg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=d,m=new Set([Yu,qu,Xu]),x=new Set([hi,es,xa,dr,Vu,Wu]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,T=null;const _=[],w=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,U=null,z=null,L=null,O=null;this._outputColorSpace=Wn;let X=0,B=0,tt=null,Y=-1,Q=null;const it=new Je,At=new Je;let Dt=null;const q=new St(0);let rt=0,gt=e.width,Lt=e.height,Mt=1,Nt=null,we=null;const qt=new Je(0,0,gt,Lt),le=new Je(0,0,gt,Lt);let de=!1;const j=new Ma,ft=new t0;let dt=!1,bt=!1;const xt=new ae,Ft=new A,Ot=new Je,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function be(){return tt===null?Mt:1}let k=i;function te(E,F){return e.getContext(E,F)}let ce,ve,ht,Pe,Bt,Zt,C,S,H,at,et,nt,st,G,J,_t,N,K,$,vt,mt,ut,Yt;try{const E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zu}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ge,!1),e.addEventListener("webglcontextcreationerror",Et,!1),k===null){const F="webgl2";if(k=te(F,E),k===null)throw te(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(E){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),De("WebGLRenderer: "+E.message),E}function _e(){ce=new Qx(k),ce.init(),mt=new B5(k,ce),ve=new Hx(k,ce,t,mt),ht=new F5(k,ce),ve.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),z=k.createFramebuffer(),L=k.createFramebuffer(),O=k.createFramebuffer(),Pe=new ev(k),Bt=new b5,Zt=new O5(k,ce,ht,Bt,ve,mt,Pe),C=new Jx(R),S=new i7(k),ut=new Bx(k,S),H=new jx(k,S,Pe,ut),at=new iv(k,H,S,ut,Pe),K=new nv(k,ve,Zt),J=new Gx(Bt),et=new w5(R,C,ce,ve,ut,J),nt=new X5(R,Bt),st=new E5,G=new L5(ce),N=new Ox(R,C,ht,at,p,l),_t=new k5(R,at,ve),Yt=new q5(k,Pe,ve,ht),$=new zx(k,ce,Pe),vt=new tv(k,ce,Pe),Pe.programs=et.programs,R.capabilities=ve,R.extensions=ce,R.properties=Bt,R.renderLists=st,R.shadowMap=_t,R.state=ht,R.info=Pe}g!==hi&&(P=new ov(g,e.width,e.height,a,s,o));const pt=new V5(R,k);this.xr=pt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(E){E!==void 0&&(Mt=E,this.setSize(gt,Lt,!1))},this.getSize=function(E){return E.set(gt,Lt)},this.setSize=function(E,F,Z=!0){if(pt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=E,Lt=F,e.width=Math.floor(E*Mt),e.height=Math.floor(F*Mt),Z===!0&&(e.style.width=E+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(gt*Mt,Lt*Mt).floor()},this.setDrawingBufferSize=function(E,F,Z){gt=E,Lt=F,Mt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(g===hi){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,F,Z,V){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,F,Z,V),ht.viewport(it.copy(qt).multiplyScalar(be()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,F,Z,V){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,F,Z,V),ht.scissor(At.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){ht.setScissorTest(de=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){we=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Z=!0){let V=0;if(E){let W=!1;if(tt!==null){const wt=tt.texture.format;W=m.has(wt)}if(W){const wt=tt.texture.type,kt=x.has(wt),yt=N.getClearColor(),Rt=N.getClearAlpha(),Vt=yt.r,he=yt.g,Se=yt.b;kt?(v[0]=Vt,v[1]=he,v[2]=Se,v[3]=Rt,k.clearBufferuiv(k.COLOR,0,v)):(y[0]=Vt,y[1]=he,y[2]=Se,y[3]=Rt,k.clearBufferiv(k.COLOR,0,y))}else V|=k.COLOR_BUFFER_BIT}F&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),N.dispose(),st.dispose(),G.dispose(),Zt.dispose(),Bt.dispose(),C.dispose(),at.dispose(),H.dispose(),ut.dispose(),Yt.dispose(),et.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",A0),pt.removeEventListener("sessionend",R0),Qs.stop()};function Kt(E){E.preventDefault(),Ql("WebGLRenderer: Context Lost."),D=!0}function ge(){Ql("WebGLRenderer: Context Restored."),D=!1;const E=Pe.autoReset,F=_t.enabled,Z=_t.autoUpdate,V=_t.needsUpdate,W=_t.type;_e(),Pe.autoReset=E,_t.enabled=F,_t.autoUpdate=Z,_t.needsUpdate=V,_t.type=W}function Et(E){De("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){const F=E.target;F.removeEventListener("dispose",ze),Tn(F)}function Tn(E){Rs(E),Bt.remove(E)}function Rs(E){const F=Bt.get(E).programs;F!==void 0&&(F.forEach(function(Z){et.releaseProgram(Z)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,V,W,wt){F===null&&(F=ue);const kt=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=o1(E,F,Z,V,W);ht.setMaterial(V,kt);let Rt=Z.index,Vt=1;if(V.wireframe===!0){if(Rt=H.getWireframeAttribute(Z),Rt===void 0)return;Vt=2}const he=Z.drawRange,Se=Z.attributes.position;let zt=he.start*Vt,Ee=(he.start+he.count)*Vt;wt!==null&&(zt=Math.max(zt,wt.start*Vt),Ee=Math.min(Ee,(wt.start+wt.count)*Vt)),Rt!==null?(zt=Math.max(zt,0),Ee=Math.min(Ee,Rt.count)):Se!=null&&(zt=Math.max(zt,0),Ee=Math.min(Ee,Se.count));const pn=Ee-zt;if(pn<0||pn===1/0)return;ut.setup(W,V,yt,Z,Rt);let je,Ze=$;if(Rt!==null&&(je=S.get(Rt),Ze=vt,Ze.setIndex(je)),W.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*be()),Ze.setMode(k.LINES)):Ze.setMode(k.TRIANGLES);else if(W.isLine){let On=V.linewidth;On===void 0&&(On=1),ht.setLineWidth(On*be()),W.isLineSegments?Ze.setMode(k.LINES):W.isLineLoop?Ze.setMode(k.LINE_LOOP):Ze.setMode(k.LINE_STRIP)}else W.isPoints?Ze.setMode(k.POINTS):W.isSprite&&Ze.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ze.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const On=W._multiDrawStarts,Ht=W._multiDrawCounts,Yn=W._multiDrawCount,Ue=Rt?S.get(Rt).bytesPerElement:1,js=Bt.get(V).currentProgram.getUniforms();for(let Bn=0;Bn<Yn;Bn++)js.setValue(k,"_gl_DrawID",Bn),Ze.render(On[Bn]/Ue,Ht[Bn])}else if(W.isInstancedMesh)Ze.renderInstances(zt,pn,W.count);else if(Z.isInstancedBufferGeometry){const On=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ht=Math.min(Z.instanceCount,On);Ze.renderInstances(zt,pn,Ht)}else Ze.render(zt,pn)};function T0(E,F,Z,V){U!==null&&E.isNodeMaterial&&U.setObject(V,E),dt===!0&&J.setState(E,Z,!1),E.transparent===!0&&E.side===tn&&E.forceSinglePass===!1?(E.side=Xn,E.needsUpdate=!0,Tr(E,F,V),E.side=yo,E.needsUpdate=!0,Tr(E,F,V),E.side=tn):Tr(E,F,V)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),U!==null&&U.renderStart(E,F,Z),T=G.get(Z),T.init(F),w.push(T),Z.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),bt=this.localClippingEnabled,dt=J.init(this.clippingPlanes,bt),dt===!0&&J.setGlobalState(this.clippingPlanes,F),U!==null&&_t.render(T.state.shadowsArray,Z,F);const V=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const wt=W.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){const yt=wt[kt];T0(yt,Z,F,W),V.add(yt)}else T0(wt,Z,F,W),V.add(wt)}),T=w.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(E,F,Z=null){const V=this.compile(E,F,Z);return new Promise(W=>{function wt(){if(V.forEach(function(kt){const Rt=Bt.get(kt).currentProgram;(Rt===void 0||Rt.isReady())&&V.delete(kt)}),V.size===0){W(E);return}setTimeout(wt,10)}ce.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Rc=null;function i1(E){Rc&&Rc(E)}function A0(){Qs.stop()}function R0(){Qs.start()}const Qs=new em;Qs.setAnimationLoop(i1),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(E){Rc=E,pt.setAnimationLoop(E),E===null?Qs.stop():Qs.start()},pt.addEventListener("sessionstart",A0),pt.addEventListener("sessionend",R0),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(E,F);const Z=pt.enabled===!0&&pt.isPresenting===!0,V=P!==null&&(tt===null||Z)&&P.begin(R,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(F),F=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,tt),T=G.get(E,w.length),T.init(F),T.state.textureUnits=Zt.getTextureUnits(),w.push(T),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ft.setFromArrayCamera(F):j.setFromProjectionMatrix(xt,Ii,F.reversedDepth),bt=this.localClippingEnabled,dt=J.init(this.clippingPlanes,bt),b=st.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const kt=R.xr.getDepthSensingMesh();kt!==null&&Cc(kt,F,-1/0,R.sortObjects)}Cc(E,F,0,R.sortObjects),b.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&b.sort(Nt,we),ne=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ne&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&J.beginShadows();const W=T.state.shadowsArray;if(_t.render(W,E,F),dt===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){const kt=b.opaque,yt=b.transmissive;if(T.setupLights(),F.isArrayCamera){const Rt=F.cameras;if(yt.length>0)for(let Vt=0,he=Rt.length;Vt<he;Vt++){const Se=Rt[Vt];P0(kt,yt,E,Se)}ne&&N.render(E);for(let Vt=0,he=Rt.length;Vt<he;Vt++){const Se=Rt[Vt];C0(b,E,Se,Se.viewport)}}else yt.length>0&&P0(kt,yt,E,F),ne&&N.render(E),C0(b,E,F)}tt!==null&&B===0&&(Zt.updateMultisampleRenderTarget(tt),Zt.updateRenderTargetMipmap(tt)),V&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),ut.resetDefaultState(),Y=-1,Q=null,w.pop(),w.length>0?(T=w[w.length-1],Zt.setTextureUnits(T.state.textureUnits),dt===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,U!==null&&U.renderEnd()};function Cc(E,F,Z,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const kt=F.isArrayCamera?ft:j;if(!E.frustumCulled||E.intersectsFrustum(kt)){V&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);const yt=at.update(E),Rt=E.material;Rt.visible&&b.push(E,yt,Rt,Z,Ot.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){const kt=F.isArrayCamera?ft:j;if(!E.frustumCulled||E.intersectsFrustum(kt)){const yt=at.update(E),Rt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(Rt)){const Vt=yt.groups;for(let he=0,Se=Vt.length;he<Se;he++){const zt=Vt[he],Ee=Rt[zt.materialIndex];Ee&&Ee.visible&&b.push(E,yt,Ee,Z,Ot.z,zt,F)}}else Rt.visible&&b.push(E,yt,Rt,Z,Ot.z,null,F)}}}const wt=E.children;for(let kt=0,yt=wt.length;kt<yt;kt++)Cc(wt[kt],F,Z,V)}function C0(E,F,Z,V){const{opaque:W,transmissive:wt,transparent:kt}=E;T.setupLightsView(Z),dt===!0&&J.setGlobalState(R.clippingPlanes,Z),V&&ht.viewport(it.copy(V)),W.length>0&&Ba(W,F,Z),wt.length>0&&Ba(wt,F,Z),kt.length>0&&Ba(kt,F,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function P0(E,F,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const zt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new pi(1,1,{generateMipmaps:!0,type:zt?Fi:hi,minFilter:Li,samples:Math.max(4,ve.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const wt=T.state.transmissionRenderTarget[V.id],kt=V.viewport||it;wt.setSize(kt.z*R.transmissionResolutionScale,kt.w*R.transmissionResolutionScale);const yt=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Vt=R.getActiveMipmapLevel();R.setRenderTarget(wt),R.getClearColor(q),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),ne&&N.render(Z);const he=R.toneMapping;R.toneMapping=xs;const Se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),dt===!0&&J.setGlobalState(R.clippingPlanes,V),Ba(E,Z,V),Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ee=0,pn=F.length;Ee<pn;Ee++){const je=F[Ee],{object:Ze,geometry:On,material:Ht,group:Yn}=je;if(Ht.side===tn&&Ze.layers.test(V.layers)){const Ue=Ht.side;Ht.side=Xn,Ht.needsUpdate=!0,L0(Ze,Z,V,On,Ht,Yn),Ht.side=Ue,Ht.needsUpdate=!0,zt=!0}}zt===!0&&(Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt))}R.setRenderTarget(yt,Rt,Vt),R.setClearColor(q,rt),Se!==void 0&&(V.viewport=Se),R.toneMapping=he}function Ba(E,F,Z){const V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,wt=E.length;W<wt;W++){const kt=E[W],{object:yt,geometry:Rt,group:Vt}=kt;let he=kt.material;he.allowOverride===!0&&V!==null&&(he=V),yt.layers.test(Z.layers)&&L0(yt,F,Z,Rt,he,Vt)}}function L0(E,F,Z,V,W,wt){U!==null&&W.isNodeMaterial&&U.setObject(E,W),E.onBeforeRender(R,F,Z,V,W,wt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,F,Z,V,E,wt),W.transparent===!0&&W.side===tn&&W.forceSinglePass===!1?(W.side=Xn,W.needsUpdate=!0,R.renderBufferDirect(Z,F,V,W,E,wt),W.side=yo,W.needsUpdate=!0,R.renderBufferDirect(Z,F,V,W,E,wt),W.side=tn):R.renderBufferDirect(Z,F,V,W,E,wt),E.onAfterRender(R,F,Z,V,W,wt)}function D0(E){let F=0;for(const Z of E)Z.texture!==null&&F++;return F}function Tr(E,F,Z){F.isScene!==!0&&(F=ue);const V=Bt.get(E),W=T.state.lights,wt=T.state.shadowsArray,kt=W.state.version,yt=et.getParameters(E,W.state,wt,F,Z,T.state.lightProbeGridArray),Rt=et.getProgramCacheKey(yt);let Vt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const he=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=C.get(E.envMap||V.environment,he),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",ze),Vt=new Map,V.programs=Vt,V.programVariants=new Map);let Se=Vt.get(Rt);if(Se!==void 0){if(V.currentProgram===Se&&V.lightsStateVersion===kt)return N0(E,yt),Se}else yt.uniforms=et.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Z,yt),E.onBeforeCompile(yt,R),Se=et.acquireProgram(yt,Rt),Vt.set(Rt,Se),V.uniforms=yt.uniforms;const zt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=J.uniform),N0(E,yt),V.needsLights=a1(E),V.lightsStateVersion=kt,V.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.lightProbe.value=W.state.probe,zt.sunLights.value=W.state.sun,zt.sunLightShadows.value=W.state.sunShadow,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.sunShadowMatrix.value=W.state.sunShadowMatrix,zt.sunShadowCascade.value=W.state.sunShadowCascade,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=D0(T.state.lightProbeGridArray),V.currentProgram=Se,V.uniformsList=null,Se}function s1(E,F,Z,V,W){const wt=Bt.get(E),kt=wt.currentProgram.id+","+V+","+W;let yt=wt.programVariants.get(kt);return yt===void 0?(yt=Tr(E,F,Z),wt.programVariants.set(kt,yt)):(wt.currentProgram=yt,wt.uniformsList=null,wt.outputColorSpace=V,wt.toneMapping=W),yt}function I0(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=kl.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function N0(E,F){const Z=Bt.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function o1(E,F,Z,V,W){F.isScene!==!0&&(F=ue),Zt.resetTextureUnits();const wt=F.fog,kt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,yt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ce.workingColorSpace,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Vt=C.get(V.envMap||kt,Rt),he=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Se=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!Z.morphAttributes.position,Ee=!!Z.morphAttributes.normal,pn=!!Z.morphAttributes.color;let je=xs;V.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(je=R.toneMapping);const Ze=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,On=Ze!==void 0?Ze.length:0,Ht=Bt.get(V),Yn=T.state.lights;if(dt===!0&&(bt===!0||E!==Q)){const rn=E===Q&&V.id===Y;J.setState(V,E,rn)}let Ue=!1,js=!1;V.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Yn.state.version||W.isBatchedMesh&&Ht.batching===!1||!W.isBatchedMesh&&Ht.batching===!0||W.isBatchedMesh&&Ht.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ht.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ht.instancing===!1||!W.isInstancedMesh&&Ht.instancing===!0||W.isSkinnedMesh&&Ht.skinning===!1||!W.isSkinnedMesh&&Ht.skinning===!0||W.isInstancedMesh&&Ht.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ht.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ht.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ht.instancingMorph===!1&&W.morphTexture!==null||Ht.envMap!==Vt||V.fog===!0&&Ht.fog!==wt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==J.numPlanes||Ht.numIntersection!==J.numIntersection)||Ht.vertexAlphas!==he||Ht.vertexTangents!==Se||Ht.morphTargets!==zt||Ht.morphNormals!==Ee||Ht.morphColors!==pn||Ht.morphTargetsCount!==On||Ht.numLightProbeGrids!==D0(T.state.lightProbeGridArray)?Ue=!0:(Ht.outputColorSpace!==yt||Ht.toneMapping!==je)&&(js=!0):(Ue=!0,Ht.__version=V.version);let Bn=Ht.currentProgram;(Ue===!0||js===!0)&&(Bn=js===!0?s1(V,F,W,yt,je):Tr(V,F,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Bn,Ht));let za=!1,Cs=!1,to=!1;const Le=Bn.getUniforms(),Dn=Ht.uniforms;if(ht.useProgram(Bn.program)&&(za=!0,Cs=!0,to=!0),V.id!==Y&&(Y=V.id,Cs=!0),za||Q!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Le.setValue(k,"projectionMatrix",E.projectionMatrix),Le.setValue(k,"viewMatrix",E.matrixWorldInverse);const An=Le.map.cameraPosition;An!==void 0&&An.setValue(k,Ft.setFromMatrixPosition(E.matrixWorld)),ve.logarithmicDepthBuffer&&Le.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Le.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Cs=!0,to=!0)}if(Ht.needsLights&&(Yn.state.sunShadowMap.length>0&&Le.setValue(k,"sunShadowMap",Yn.state.sunShadowMap,Zt),Yn.state.directionalShadowMap.length>0&&Le.setValue(k,"directionalShadowMap",Yn.state.directionalShadowMap,Zt),Yn.state.spotShadowMap.length>0&&Le.setValue(k,"spotShadowMap",Yn.state.spotShadowMap,Zt),Yn.state.pointShadowMap.length>0&&Le.setValue(k,"pointShadowMap",Yn.state.pointShadowMap,Zt)),W.isSkinnedMesh){Le.setOptional(k,W,"bindMatrix"),Le.setOptional(k,W,"bindMatrixInverse");const rn=W.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Le.setValue(k,"boneTexture",rn.boneTexture,Zt))}W.isBatchedMesh&&(Le.setOptional(k,W,"batchingTexture"),Le.setValue(k,"batchingTexture",W._matricesTexture,Zt),Le.setOptional(k,W,"batchingIdTexture"),Le.setValue(k,"batchingIdTexture",W._indirectTexture,Zt),Le.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&Le.setValue(k,"batchingColorTexture",W._colorsTexture,Zt));const Si=Z.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&K.update(W,Z,Bn),(Cs||Ht.receiveShadow!==W.receiveShadow)&&(Ht.receiveShadow=W.receiveShadow,Le.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Dn.envMapIntensity.value=F.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=$5()),Cs){if(Le.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ht.needsLights&&r1(Dn,to),wt&&V.fog===!0&&nt.refreshFogUniforms(Dn,wt),nt.refreshMaterialUniforms(Dn,V,Mt,Lt,T.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){const rn=M;let An=0;for(const ss of T.state.lightProbeGridArray)ss.texture!==null&&(rn.textures[An]=ss.texture,rn.min[An]=ss.boundingBox.min,rn.max[An]=ss.boundingBox.max,rn.resolution[An]=ss.resolution,An++);for(const ss in rn)rn[ss].length=An;Dn.probesSH.value=rn.textures,Dn.probesMin.value=rn.min,Dn.probesMax.value=rn.max,Dn.probesResolution.value=rn.resolution}kl.upload(k,I0(Ht),Dn,Zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(kl.upload(k,I0(Ht),Dn,Zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Le.setValue(k,"center",W.center),Le.setValue(k,"modelViewMatrix",W.modelViewMatrix),Le.setValue(k,"normalMatrix",W.normalMatrix),Le.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const rn=V.uniformsGroups;for(let An=0,ss=rn.length;An<ss;An++){const k0=rn[An];Yt.update(k0,Bn),Yt.bind(k0,Bn)}}return Bn}function r1(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function a1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,F,Z){const V=Bt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Bt.get(E.texture).__webglTexture=F,Bt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const Z=Bt.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){tt=E,X=F,B=Z;let V=null,W=!1,wt=!1;if(E){const yt=Bt.get(E);if(yt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),it.copy(E.viewport),At.copy(E.scissor),Dt=E.scissorTest,ht.viewport(it),ht.scissor(At),ht.setScissorTest(Dt),Y=-1;return}else if(yt.__webglFramebuffer===void 0)Zt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Zt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const he=E.depthTexture;if(yt.__boundDepthTexture!==he){if(he!==null&&Bt.has(he)&&(E.width!==he.image.width||E.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(E)}}const Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);const Vt=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?V=Vt[F][Z]:V=Vt[F],W=!0):E.samples>0&&Zt.useMultisampledRTT(E)===!1?V=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[Z]:V=Vt,it.copy(E.viewport),At.copy(E.scissor),Dt=E.scissorTest}else it.copy(qt).multiplyScalar(Mt).floor(),At.copy(le).multiplyScalar(Mt).floor(),Dt=de;if(Z!==0&&(V=z),ht.bindFramebuffer(k.FRAMEBUFFER,V)&&ht.drawBuffers(E,V),ht.viewport(it),ht.scissor(At),ht.setScissorTest(Dt),W){const yt=Bt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,Z)}else if(wt){const yt=F;for(let Rt=0;Rt<E.textures.length;Rt++){const Vt=Bt.get(E.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,Z,yt)}}else if(E!==null&&Z!==0){const yt=Bt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,Z)}Y=-1};function U0(E){const F=Bt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=ve.textureFormatReadable(E.format),F.__typeReadable=ve.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Z,V,W,wt,kt,yt=0){if(!(E&&E.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Rt=Rt[kt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){ht.bindFramebuffer(k.FRAMEBUFFER,Rt);try{const Vt=E.textures[yt],he=Vt.format,Se=Vt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);const zt=U0(Vt);if(zt.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-W&&k.readPixels(F,Z,V,W,mt.convert(he),mt.convert(Se),wt)}finally{const Vt=tt!==null?Bt.get(tt).__webglFramebuffer:null;ht.bindFramebuffer(k.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,F,Z,V,W,wt,kt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Rt=Rt[kt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-W){ht.bindFramebuffer(k.FRAMEBUFFER,Rt);const Vt=E.textures[yt],he=Vt.format,Se=Vt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);const zt=U0(Vt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.bufferData(k.PIXEL_PACK_BUFFER,wt.byteLength,k.STREAM_READ),k.readPixels(F,Z,V,W,mt.convert(he),mt.convert(Se),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const pn=tt!==null?Bt.get(tt).__webglFramebuffer:null;ht.bindFramebuffer(k.FRAMEBUFFER,pn);const je=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tg(k,je,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,wt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ee),k.deleteSync(je),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Z=0){const V=Math.pow(2,-Z),W=Math.floor(E.image.width*V),wt=Math.floor(E.image.height*V),kt=F!==null?F.x:0,yt=F!==null?F.y:0;Zt.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,kt,yt,W,wt),ht.unbindTexture()},this.copyTextureToTexture=function(E,F,Z=null,V=null,W=0,wt=0){let kt,yt,Rt,Vt,he,Se,zt,Ee,pn;const je=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(Z!==null)kt=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Vt=Z.min.x,he=Z.min.y,Se=Z.isBox3?Z.min.z:0;else{const Le=Math.pow(2,-W);kt=Math.floor(je.width*Le),yt=Math.floor(je.height*Le),E.isDataArrayTexture?Rt=je.depth:E.isData3DTexture?Rt=Math.floor(je.depth*Le):Rt=1,Vt=0,he=0,Se=0}V!==null?(zt=V.x,Ee=V.y,pn=V.z):(zt=0,Ee=0,pn=0);const Ze=mt.convert(F.format),On=mt.convert(F.type);let Ht;F.isData3DTexture?(Zt.setTexture3D(F,0),Ht=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Ht=k.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Ht=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const Yn=ht.getParameter(k.UNPACK_ROW_LENGTH),Ue=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),js=ht.getParameter(k.UNPACK_SKIP_PIXELS),Bn=ht.getParameter(k.UNPACK_SKIP_ROWS),za=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,je.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,je.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),ht.pixelStorei(k.UNPACK_SKIP_ROWS,he),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,Se);const Cs=E.isDataArrayTexture||E.isData3DTexture,to=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Le=Bt.get(E),Dn=Bt.get(F),Si=Bt.get(Le.__renderTarget),rn=Bt.get(Dn.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,Si.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let An=0;An<Rt;An++)Cs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,W,Se+An),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,wt,pn+An)),k.blitFramebuffer(Vt,he,Vt+kt,he+yt,zt,Ee,zt+kt,Ee+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Bt.has(E)){const Le=Bt.get(E),Dn=Bt.get(F);ht.bindFramebuffer(k.READ_FRAMEBUFFER,L),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Si=0;Si<Rt;Si++)Cs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.__webglTexture,W,Se+Si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Le.__webglTexture,W),to?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dn.__webglTexture,wt,pn+Si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dn.__webglTexture,wt),W!==0?k.blitFramebuffer(Vt,he,Vt+kt,he+yt,zt,Ee,zt+kt,Ee+yt,k.COLOR_BUFFER_BIT,k.NEAREST):to?k.copyTexSubImage3D(Ht,wt,zt,Ee,pn+Si,Vt,he,kt,yt):k.copyTexSubImage2D(Ht,wt,zt,Ee,Vt,he,kt,yt);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else to?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ht,wt,zt,Ee,pn,kt,yt,Rt,Ze,On,je.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ht,wt,zt,Ee,pn,kt,yt,Rt,Ze,je.data):k.texSubImage3D(Ht,wt,zt,Ee,pn,kt,yt,Rt,Ze,On,je):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,wt,zt,Ee,kt,yt,Ze,On,je.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,wt,zt,Ee,je.width,je.height,Ze,je.data):k.texSubImage2D(k.TEXTURE_2D,wt,zt,Ee,kt,yt,Ze,On,je);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Yn),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ue),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,js),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Bn),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,za),wt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Ht),ht.unbindTexture()},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&Zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Zt.setTextureCube(E,0):E.isData3DTexture?Zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Zt.setTexture2DArray(E,0):Zt.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){X=0,B=0,tt=null,ht.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const ff={type:"change"},c0={type:"start"},dm={type:"end"},wl=new _c,pf=new Ci,K5=Math.cos(70*Xe.DEG2RAD),Mn=new A,ii=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6;class J5 extends e7{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:nr.ROTATE,MIDDLE:nr.DOLLY,RIGHT:nr.PAN},this.touches={ONE:jo.ROTATE,TWO:jo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new wn,this._lastTargetPosition=new A,this._quat=new wn().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vd,this._sphericalDelta=new Vd,this._scale=1,this._panOffset=new A,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new A,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=j5.bind(this),this._onPointerDown=Q5.bind(this),this._onPointerUp=t_.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=i_.bind(this),this._onKeyDown=s_.bind(this),this._onTouchStart=o_.bind(this),this._onTouchMove=r_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=n_.bind(this),this._interceptControlDown=l_.bind(this),this._interceptControlUp=c_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ff),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Mn.copy(e).sub(this.target),Mn.applyQuaternion(this._quat),this._spherical.setFromVector3(Mn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ii:i>Math.PI&&(i-=ii),s<-Math.PI?s+=ii:s>Math.PI&&(s-=ii),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Mn.setFromSpherical(this._spherical),Mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Mn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(wl.origin.copy(this.object.position),wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wl.direction))<K5?this.object.lookAt(this.target):(pf.setFromNormalAndCoplanarPoint(this.object.up,this.target),wl.intersectPlane(pf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(ff),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ii/60*this.autoRotateSpeed*t:ii/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Mn.setFromMatrixColumn(e,0),Mn.multiplyScalar(-t),this._panOffset.add(Mn)}_panUp(t,e){this.screenSpacePanning===!0?Mn.setFromMatrixColumn(e,1):(Mn.setFromMatrixColumn(e,0),Mn.crossVectors(this.object.up,Mn)),Mn.multiplyScalar(t),this._panOffset.add(Mn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Mn.copy(s).sub(this.target);let o=Mn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/e.clientHeight),this._rotateUp(ii*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/e.clientHeight),this._rotateUp(ii*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Q5(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function j5(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function t_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dm),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function e_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case nr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ke.DOLLY;break;case nr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}break;case nr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(c0)}function n_(n){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function i_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(n.preventDefault(),this.dispatchEvent(c0),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(dm))}function s_(n){this.enabled!==!1&&this._handleKeyDown(n)}function o_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case jo.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(n),this.state=ke.TOUCH_ROTATE;break;case jo.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(n),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case jo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ke.TOUCH_DOLLY_PAN;break;case jo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(c0)}function r_(n){switch(this._trackPointer(n),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ke.NONE}}function a_(n){this.enabled!==!1&&n.preventDefault()}function l_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ms(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(const h in o){const u=mf(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<r[h].length;++g)d.push(r[h][g][f]);const p=mf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function mf(n){let t,e,i,s=-1,o=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new en(r,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const g=h.getComponent(f,p);a.setComponent(f+u,p,g)}}else r.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function on(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function En(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new kp(i);return s.colorSpace=Wn,s.anisotropy=8,s.wrapS=s.wrapT=wo,s}function fm(n){const t=on(1848);return En(1024,512,e=>{const i=n?32:64;for(let s=0;s<512;s+=i){const o=49+t()*9;e.fillStyle=`hsl(${30+t()*5} 39% ${o}%)`,e.fillRect(0,s,1024,i);for(let a=0;a<i*9;++a){const l=t()*1224-200,c=s+t()*i,h=12+t()*255;e.strokeStyle=t()<.6?"#371d1026":"#fff3c530",e.lineWidth=t()+.25,e.beginPath(),e.moveTo(l,c),e.bezierCurveTo(l+h*.4,c-1,l+h*.75,c+t()*2,l+h,c),e.stroke()}for(let a=0;a<3;a++){const l=t()*1024,c=s+t()*i,h=10+t()*30,u=e.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,t()<.5?"#1c120d22":"#00000018"),u.addColorStop(1,"#00000000"),e.fillStyle=u,e.fillRect(l-h,c-h,h*2,h*2)}e.fillStyle="#301d17ad",e.fillRect(0,s,1024,1.6),e.fillStyle="#ffdfada0",e.fillRect(0,s+1.6,1024,1);const r=48+t()*916;e.fillStyle="#302218bb",e.fillRect(r,s,1.5,i);for(const a of[-5,5])for(const l of[6,i-6])e.beginPath(),e.arc(r+a,s+l,1.6,0,Math.PI*2),e.fill()}})}const h_=new A(0,1,0),gf=new nn,u_=new Te(1,12,8),d_=new Qt(1,1,1,8);class $e{parts=[];add(t,e,i,s,o){const r=t.index?t.toNonIndexed():t.clone();r.deleteAttribute("uv"),r.scale(...s),o&&r.applyQuaternion(o),r.translate(...i);const a=new St(e),l=new Float32Array(r.attributes.position.count*3);for(let c=0;c<l.length;c+=3)a.toArray(l,c);r.setAttribute("color",new en(l,3)),this.parts.push(r)}box(t,e,i,s){this.add(gf,t,e,i,s&&new wn().setFromEuler(new ai(...s)))}oval(t,e,i,s){this.add(u_,t,e,i,s&&new wn().setFromEuler(new ai(...s)))}beam(t,e,i,s,o=!1){const r=new A().subVectors(new A(...i),new A(...e)),a=r.length(),l=o?s*2:s;this.add(o?gf:d_,t,[(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2],[l,a,l],new wn().setFromUnitVectors(h_,r.normalize()))}build(){const t=Ms(this.parts);this.parts.length=0;const e=new ye(t,new Gt({vertexColors:!0,roughness:.77}));return e.castShadow=e.receiveShadow=!0,e}}class h0{points=[];uv=[];triangles=[];quad(t,e,i,s,o,r,a,l,c=l){const h=this.points.length/3;this.points.push(...t,...e,...i,...s),this.uv.push(o,a,r,a,r,l,o,c),this.triangles.push(h,h+1,h+2,h,h+2,h+3)}mesh(t){const e=new me;e.setAttribute("position",new Xt(this.points,3)),e.setAttribute("uv",new Xt(this.uv,2)),e.setIndex(this.triangles),e.computeVertexNormals();const i=new ye(e,t);return i.castShadow=i.receiveShadow=!0,i}}const rc=24,oo=36*rc,Br=10*rc,f_=`
  uniform vec3 deckState;
  uniform sampler2D driftMap;
`,p_=`
  vec2 drift = texture2D(driftMap, vAoMapUv).rg;
  float edge = smoothstep(0.18,0.44,abs(vAoMapUv.y-0.5));
  float spray = smoothstep(0.62,0.97,vAoMapUv.x);
  float exposed = 0.58 + 0.24*edge + 0.44*spray;
  float damp = clamp(deckState.y*(exposed+0.24*drift.r),0.,1.);
  float cover = smoothstep(0.0,0.49,deckState.x + 0.24*edge + 0.64*drift.r - 0.781);
  cover *= (1.0-0.85*drift.g)*smoothstep(0.0,0.13,deckState.x);
  vec3 timberTone = mix(vec3(1.),vec3(0.51,0.47,0.46),damp);
  diffuseColor.rgb *= timberTone * (1.0-deckState.z*(0.2+drift.r*0.36));
  vec3 snow = vec3(0.71,0.814,0.885)*(0.84+0.21*drift.r);
  diffuseColor.rgb = mix(diffuseColor.rgb,snow,cover);
`;class m_{state=new A;pixels=new Uint8Array(oo*Br*2);drift=new ws(this.pixels,oo,Br,$s);lastPrint=0;lastFall=0;marked=!1;stride=new Map;constructor(t){const e=on(73);for(let i=0;i<Br;i++){const s=.087*Math.sin(i*Math.PI/2.25);for(let o=0;o<oo;o++){const r=.115*Math.sin(i*.21+Math.sin(o*.06)+1.35*Math.sin(i*.041+o*.12)),a=.093*Math.cos(i*.04+3.2*Math.cos(o*.044));this.pixels[2*(o+i*oo)]=255*(.29+e()*.38+s+r+a)}}this.drift.magFilter=this.drift.minFilter=vn,this.drift.needsUpdate=!0,t.onBeforeCompile=i=>{i.uniforms.driftMap={value:this.drift},i.uniforms.deckState={value:this.state},i.fragmentShader=f_+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+p_).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor-0.48*damp,0.96,cover);`)}}press(t,e,i,s,o){const r=oo/2+rc*t,a=Br/2+rc*e,l=Math.cos(i),c=Math.sin(i),h=Math.ceil(Math.max(s,o)),u=Math.max(0,Math.floor(r)-h),f=Math.min(oo,Math.ceil(r)+h);for(let d=Math.max(0,Math.floor(a)-h);d<Math.min(Br,a+h);d++)for(let p=u;p<f;p++){const g=p-r,m=d-a,x=(l*g-c*m)/s,v=(c*g+l*m)/o,y=x*x+v*v;if(y>=1)continue;const M=2*(d*oo+p)+1;this.pixels[M]=Math.max(this.pixels[M],Math.min(255,480*(1-y)))}this.marked=!0,this.drift.needsUpdate=!0}update(t){const e=t.stores.snowDepth;if(this.state.set(Math.min(1.27,e*.39),t.stores.wetDeck,1-t.stores.deckCleanliness/100),!(t.time-this.lastPrint<.16)){if(this.lastPrint=t.time,this.marked&&(e<.02||t.time-this.lastFall>40)){const i=e<.02?0:Math.exp(-(t.time-this.lastFall)*(7e-4+t.sea.snow*.003));for(let s=1;s<this.pixels.length;s+=2)this.pixels[s]*=i;this.lastFall=t.time,this.marked=i>0,this.drift.needsUpdate=!0}if(!(e<.02)){this.marked||(this.lastFall=t.time);for(const i of t.dogs){if(i.pose!=="trot")continue;const s=Math.floor(i.phase/Math.PI),o=-1-i.id;if(this.stride.get(o)===s)continue;this.stride.set(o,s);const r=s%2?.096:-.096;this.press(i.x+Math.sin(i.yaw)*r,i.z+Math.cos(i.yaw)*r,i.yaw,1.49,1.42)}for(const i of t.people)if(!(i.deck!=="upper"||i.y!==0))if(i.pose==="walk"){const s=Math.floor(i.stride/.66);if(this.stride.get(i.id)===s)continue;this.stride.set(i.id,s);const o=s%2?.1:-.1;this.press(i.x+o*Math.cos(i.yaw),i.z-o*Math.sin(i.yaw),i.yaw,2.11,3.8)}else!i.path.length&&i.station.activity==="scrub"&&this.press(i.x+.51*Math.sin(i.yaw),i.z+.51*Math.cos(i.yaw),i.yaw,13,9)}}}}const _n=2107441,Ws=1515041,ji=11826998,$i=15186280,mr=15589819,ui=7947815,bs=5386783,ro=16117974,ei=[-1,1],g_=-2.68,Ui=g_,Sa=35,fn=Sa/2,ar=100;function ca(n){return(n<0?.56:.84)*(n/fn)**4}function Re(n,t,e,i=0){const s=ca(n)*Xe.smoothstep(t,-3.5,.3),o=n<0?2.75*(-n/fn)**5:-1.2*(n/fn)**8;return[n+o*Xe.smoothstep(-t,1.45,5.9),t+s,e*(fi(n,t)+i)]}function hh(n,t,e,i){const s=new h0,o=Math.ceil((e-t)/.23);for(let a=0;a<o;a++){const l=Xe.lerp(t,e,a/o),c=Xe.lerp(t,e,(a+1)/o);for(let h=1;h<ar-1;h++){const u=Sa*h/ar-fn,f=Sa*(h+1)/ar-fn;for(const d of ei)s.quad(Re(u,l,d,-.155),Re(f,l,d,-.155),Re(f,c,d,-.155),Re(u,c,d,-.155),u/5,f/5,l/1.8,c/1.8)}}const r=new Gt({color:i,map:n,side:tn,roughness:.88});return r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb *= .58 + 1.38 * texture2D(map,vMapUv).rrr;")},s.mesh(r)}function x_(n){const t=new se,e=fm(!1);t.add(hh(e,-4.97,-2.28,9794120),hh(e,-2.28,-1.49,5399119),hh(e,-1.49,-.06,15327167));const i=[[-6.28,-5.65,4599073],[-5.65,-3,6504235],[-3,-2.58,5843740],[-2.58,-1.25,1648178],[-1.25,-.53,15326915],[-.53,.82,1779762]];for(const[r,a,l]of i){const c=new h0,h=Math.ceil((a-r)/.23);for(let f=0;f<h;f++){const d=Xe.lerp(r,a,f/h),p=Xe.lerp(r,a,(f+1)/h);for(let g=0;g<ar;g++){const m=Sa*g/ar-fn,x=Sa*(g+1)/ar-fn;for(const v of ei)c.quad(Re(m,d,v),Re(x,d,v),Re(x,p,v),Re(m,p,v),m/7,x/7,d/1.8,p/1.8)}for(const g of[-fn,fn])c.quad(Re(g,d,-1),Re(g,d,1),Re(g,p,1),Re(g,p,-1),0,.65,d/1.8,p/1.8)}const u=new Gt({side:tn,color:l,map:e,roughness:.76});u.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb *= .75 + .82 * texture2D(map, vMapUv).rrr;")},t.add(c.mesh(u))}const s=new $e,o=[[-2.45,Ws,.105],[-1.35,_n,.113],[-.47,Ws,.09],[-.36,ji,.035],[.55,$i,.032],[.82,ui,.1],[.93,ji,.042]];for(const[r,a,l]of o){for(const c of ei)for(let h=0;h<50;++h){const u=h*.7-fn;s.beam(a,Re(u,r,c,.025),Re(u+.7,r,c,.025),l,!0)}s.beam(a,Re(-fn,r,-1),Re(-fn,r,1),l,!0),s.beam(a,Re(fn,r,-1),Re(fn,r,1),l,!0)}for(const r of ei){for(let l=-16.65;l<=16.75;l+=.93){const c=r*(di(l)-.092);s.box(ui,[l,(.82+ca(l))/2,c],[.124,.82+ca(l),.14]),s.box(ji,[l,.815+ca(l),c],[.18,.1,.22])}for(let l=-15.85;l<=14.5;l+=2.14){const[c,h,u]=Re(l,-.9,r,.025);if(s.beam($i,[c,h,u-r*.1],[c,h,u+r*.052],.163),s.beam(_n,[c,h,u],[c,h,u+r*.065],.126),s.beam(3427153,[c,h,u],[c,h,u+r*.07],.088),Math.abs(l)<14){const f=u-r*.227;s.beam(bs,[c,h,f],[c,h,f-r*.05],.196),s.beam($i,[c,h,f],[c,h,f-r*.065],.151),s.beam(12113623,[c,h,f],[c,h,f-r*.071],.116),s.box(_n,[c,h,f-r*.074],[.021,.24,.014])}}for(let l=-16.9;l<17;l+=.43){const[c,h,u]=Re(l,.21,r,.01);s.box(9600082,[c,h,u],[.036,.036,.032])}for(let l=0;l<8;l++)s.box(ui,[-.48,-1.97+l*.29,r*4.43],[.82,.085,.15]);for(const l of[-.91,-.05])s.beam(Ws,[l,-2,r*4.46],[l,.9,r*4.4],.029);const a=3.95*r;s.beam(ui,[14.63,.98,2.2*r],[14.63,1.14,r*4.26],.13,!0),r<0?pm(s,r):t.add(n.stock,n.stoppers,n.cable),s.oval(_n,[14.62,1.16,a],[.147,.053,.146])}s.beam(bs,[-14.85,-6.33,0],[16.4,-6.33,0],.2,!0);for(let r=0;r<32;r++){const a=-6.28+r*.235;s.beam(3487032,Re(fn,a,0),Re(fn,a+.235,0),.17,!0)}return __(s),y_(s,t),t.add(w_(s)),M_(s),b_(s),t.add(s.build()),t}function pm(n,t){const e=t*3.95;n.beam(_n,[14.54,.83,e],[12.77,-1.46,e],.085),n.beam(bs,[13.37,.83,e],[14.83,-.34,e],.112,!0);for(const i of ei)n.beam(_n,[12.77,-1.46,e],[12.77+i*.82,-1.46-i*.55,e],.084),n.beam(_n,[12.77+i*.82,-1.46-i*.55,e],[13+i*.94,-1.25-i*.61,e],.102),n.oval(_n,[13.04+i*.94,-1.19-i*.61,e],[.13,.26,.091],[0,0,-.65]);t>0||mm(n,t)}function mm(n,t){const e=t*3.95;for(let i=0;i<12;i++){const s=i/12;n.beam(Ws,[14.54+s*.09,.83+s*.31,e],[14.54+s*.09,.83+s*.31,e+t*.09],.041)}for(const i of[13.1,14.45])n.beam(Ws,[i,.92+ca(i),t*(di(i)-.1)],[i,i<14?-1.03:.64,e],.04)}class v_{stock;stoppers;cable;hawse=new A(...Re(17,-.35,1,.05));ring=new A;tangent=new A;along=new A(1,0,0);link=new xe;paidOut=-1;constructor(){const t=new $e,e=new $e;pm(t,1),mm(e,1),this.stock=t.build(),this.stock.geometry.translate(-14.54,-.83,-3.95),this.stoppers=e.build();const i=new Qe(.057,.014,5,9);i.scale(1.64,1,1),this.cable=new Jn(i,new Gt({color:_n,roughness:.62}),132),this.cable.frustumCulled=!1,this.update(0)}update(t){if(this.paidOut===t)return;this.paidOut=t;const e=Xe.smoothstep(t,0,.14),i=Xe.smoothstep(t,.12,.77),s=Xe.smoothstep(t,.26,1);if(this.stoppers.visible=t===0,this.stock.rotation.z=.658*e,this.stock.position.set(14.54+5.96*s,.83-8.25*i,3.95+.25*e+2.2*s),this.stock.visible=t<.74,this.cable.visible=t>0,!this.cable.visible)return;const o=Math.ceil(this.hawse.distanceTo(this.stock.position)/.129)+2;this.cable.count=o,this.tangent.subVectors(this.stock.position,this.hawse);for(let r=0;r<o;r++){const a=r/(o-1);this.ring.lerpVectors(this.hawse,this.stock.position,a),this.ring.y-=.26*a*(1-a),this.ring.z+=3.6*a*(1-a)*(1-s),this.link.position.copy(this.ring),this.tangent.z=this.stock.position.z-this.hawse.z+3.6*(1-2*a)*(1-s),this.tangent.y=this.stock.position.y-this.hawse.y-.26*(1-2*a),this.tangent.x=this.stock.position.x-this.hawse.x,this.link.quaternion.setFromUnitVectors(this.along,this.tangent.normalize()),r%2&&this.link.rotateX(Math.PI/2),this.link.updateMatrix(),this.cable.setMatrixAt(r,this.link.matrix)}this.cable.instanceMatrix.needsUpdate=!0}}function __(n){for(const e of ei){for(let i=0;i<50;++i){const s=i*.7-fn;n.beam(2366744,Re(s,-2.86,e,.052),Re(s+.7,-2.86,e,.052),.145,!0)}n.beam(2366744,Re(-fn,-2.86,-1,.052),Re(-fn,-2.86,1,.052),.145,!0),n.beam(2366744,Re(fn,-2.86,-1,.052),Re(fn,-2.86,1,.052),.145,!0);for(let i=1.5;i<=16.6;i+=1.08){const[s,o,r]=Re(i,-2.86,e,.08);n.beam(_n,[s,o-.5,r],[s,o+.5,r],.034,!0)}}}function M_(n){const t=[[16.4,-6.33,0],[16.86,-4.55,0],[17.12,-2.35,0],[17.3,-.55,0],[17.45,.15,0]];for(let e=1;e<t.length;e++)n.beam(ui,t[e-1],t[e],.155,!0);for(const e of ei){const i=Re(17,-.35,e,.03);n.oval(_n,i,[.165,.165,.06]),n.oval(Ws,i,[.095,.095,.075]);const s=Re(16.5,.42,e,.035),o=Re(17.1,.3,e,.035);n.oval(ji,s,[.95,.27,.055],[0,e*.3,e*.06]),n.oval(mr,[s[0]-.1,s[1]+.03,s[2]],[.55,.15,.03],[0,e*.3,e*.06]),n.oval(mr,o,[.26,.095,.028],[0,e*.3,e*.06])}}function y_(n,t){n.box(_n,[-17.55,-.31,0],[.14,1.97,4.68]);for(let s=-2;s<=2;s++){const o=s*.811;n.box(ji,[-17.65,-.62,o],[.12,.83,.74]),n.box(4348257,[-17.72,-.62,o],[.05,.69,.62]);for(const r of[-1,1])n.box($i,[-17.76,-.62,o+r*.1],[.035,.69,.025]);n.box($i,[-17.76,-.62,o],[.035,.028,.62])}for(const s of ei){n.beam(ji,[-17.72,-1.26,2.24*s],[-17.72,.8,2.24*s],.068,!0),n.beam(_n,[-17.25,.71,2.04*s],[-17.73,1.84,2.04*s],.046),n.beam($i,[-17.73,1.59,2.04*s],[-17.73,2.02,2.04*s],.167),n.beam(16767875,[-17.73,1.66,2.04*s],[-17.73,1.96,2.04*s],.176),n.oval(_n,[-17.73,2.03,2.04*s],[.2,.111,.2]);for(let o=0;o<7;o++)n.oval($i,[-17.72,.2+Math.sin(o*.8)*.11,s*(1.5+o*.094)],[.03,.058,.055])}for(const s of[-1.16,-.09,.52])n.box($i,[-17.73,s,0],[.05,.052,4.56]);n.box(mr,[-17.63,.78,0],[.03,.09,4.3]),n.box(mr,[-17.63,.218,0],[.02,.58,3.1]);const e=En(1024,160,s=>{s.fillStyle="#151f29",s.fillRect(0,0,1024,160),s.fillStyle="#f8d38d",s.textAlign="center",s.font="bold 108px Georgia,serif",s.fillText("R E S O L U T E",512,114)}),i=new ye(new Fn(2.95,.49),new _r({map:e}));i.position.set(-17.645,.218,0),i.rotation.y=-Math.PI/2,t.add(i)}function w_(n){const t=new $e,e=new se;e.position.set(-17.79,-1.54,0),e.rotation.z=Math.atan2(2.84,4.64);const i=new se;i.name="rudder",e.add(i),n.beam(_n,[-17.79,-1.54,0],[-17.79,.52,0],.12),n.beam(ui,[-17.79,-1.54,0],[-14.95,-6.18,0],.13,!0);for(let s=0;s<5;s++){const o=-.42-s*1.07;t.box(bs,[-.61,o,0],[1.05,1.082,.174]),t.box(_n,[-.57,o,.002],[1.22,.1,.215]),t.beam(_n,[0,o-.093,0],[0,o+.093,0],.154)}return t.box(ui,[-1.14,-2.55,0],[.094,5.31,.18]),i.add(t.build()),e}function b_(n){n.beam(ji,[17.45,.15,0],[18.97,1.26,0],.17,!0),n.oval(mr,[17.58,.2,0],[.2,.24,.22],[0,0,.3]),n.oval(ro,[18.15,1.03,0],[.86,.33,.31],[0,0,.44]),n.oval(ro,[18.75,1.39,0],[.45,.245,.233],[0,0,.21]),n.oval(ro,[19.03,1.51,0],[.31,.238,.229]),n.oval(ro,[19.3,1.45,0],[.22,.135,.15]),n.oval(Ws,[19.478,1.488,0],[.066,.055,.115]);for(const t of ei){n.oval(ro,[18.92,1.708,t*.172],[.077,.086,.055]),n.oval(Ws,[19.16,1.558,t*.199],[.034,.032,.034]),n.oval(ro,[18.63,.995,t*.239],[.4,.128,.12],[0,0,-.24]),n.oval(ro,[18.994,.903,t*.239],[.145,.089,.116]);for(let e=0;e<3;e++)n.oval(mr,[19+e*.065,.845-e*.02,t*(.16+e*.085)],[.045,.028,.038]);for(let e=0;e<3;e++)n.beam(ji,[15.68,.22-e*.27,t*2.61],[18.51,1.22-e*.225,t*.15],.049,!0)}}function Ea(n,t){const e=t<-3?Xe.smoothstep(n,-16.5,-11)*.55+.44:1;return Math.max(.08,(fi(n,t)-.025)*e)}const gm={upper:[-17.5,17.39],lower:[-17.13,17.39],hold:[-14.46,16.2]},xm={upper:_o,lower:_o.slice(1),hold:[]};class S_ extends Jn{constructor(){super(new nn,new Gt({color:12946772,roughness:.84}),8),this.frustumCulled=!1,this.visible=!1}setPlane(t,e){this.count=0;const i=new ae;for(const s of["upper","lower","hold"]){if(e!=="all"&&e!==s)continue;const o=ee[s];let[r,a]=gm[s];for(;r<a&&Ea(r,o)<Math.abs(t);)r+=.05;for(;a>r&&Ea(a,o)<Math.abs(t);)a-=.05;if(a<=r)continue;const l=xm[s];for(let c=0;c<=l.length;c++){const h=c===l.length||Math.abs(t)>.625?a:l[c]-.72;if(h>r&&(i.makeScale(h-r,.112,.025).setPosition((h+r)*.5,o-.056,t),this.setMatrixAt(this.count++,i)),h===a)break;r=h+1.44}}this.instanceMatrix.needsUpdate=!0}}function uh(n,t,e,i=new Gt){const s=new se,o=ee[n],r=new h0,a=new $e,[l,c]=gm[n],h=xm[n],u=[l,c,...h.flatMap(g=>[g-.72,g+.72])];for(let g=l+.45;g<c;g+=.45)u.push(g);u.sort((g,m)=>g-m);for(let g=1;g<u.length;g++){const m=u[g-1],x=u[g],v=h.some(y=>Math.abs((m+x)/2-y)<.72)?.625:0;for(const y of ei){const M=Ea(m,o)*y,b=Ea(x,o)*y;a.beam(bs,[m,o-.04,M],[x,o-.04,b],.078,!0),a.beam(ji,[m,o+.047,M],[x,o+.047,b],.039,!0),r.quad([m,o,v*y],[x,o,v*y],[x,o,b],[m,o,M],m/6,x/6,v*y/3,b/3,M/3)}}for(const g of h)for(const m of ei)a.box(bs,[g,o+.034,m*.66],[1.65,.19,.086]),a.box(ui,[g+m*.762,o+.034,0],[.09,.19,1.4]);for(const[g,m]of Object.entries(qe)){const x=n==="upper"?.28:n==="lower"?-ee.lower:ee.lower-ee.hold,v=g==="main"?.32:g==="fore"?.282:.21;a.beam(ui,[m,o,0],[m,o+x,0],v),a.beam(_n,[m,o,0],[m,o+.12,0],v+.064),a.beam($i,[m,o+.12,0],[m,o+.154,0],v+.032)}i.setValues({color:16773071,map:t,aoMap:e,roughness:.87,side:tn});const f=r.mesh(i),d=f.geometry.attributes.position,p=new Float32Array(d.count*2);for(let g=0;g<d.count;g++)p[g*2]=d.getX(g)/36+.5,p[g*2+1]=d.getZ(g)/10+.5;return f.geometry.setAttribute("uv1",new en(p,2)),s.add(f,a.build()),s}function E_(n){const[t,e]=cr(n,n.top),[i,s]=cr(n,n.bottom),o=new $e;for(const r of ei){const a=r*.485;o.beam(ui,[t,e,r*.445],[i,s,r*.445],.055,!0),o.beam($i,[t,e+.57,a],[i,s+.57,a],.027),o.beam(_n,[t,e,a],[t,e+.57,a],.029),o.beam(_n,[i,s,a],[i,s+.57,a],.029)}for(let r=1;r<10;r++){const a=Xe.lerp(t,i,r/10),l=Xe.lerp(e,s,r/10);o.box(ji,[a,l,0],[.26,.058,.925]),o.box(bs,[a-.104,l+.031,0],[.025,.006,.826])}return{ladder:n,mesh:o.build()}}function T_(){const n=new $e;for(let t=-16.5;t<17;t+=1.06){for(const e of ei)for(const[i,s]of[[-6.21,-5.75],[-5.75,-5.2],[-5.2,-4.72],[-4.72,-3.55],[-3.55,-2.22],[-2.22,-.12]])n.beam(ui,Re(t,i,e,-.11),Re(t,s,e,-.11),.087,!0);for(const e of[0,ee.lower,ee.hold]){if(_o.some(s=>Math.abs(t-s)<.84)||e===ee.hold&&Math.abs(t)>14)continue;const i=Ea(t,e);if(n.box(bs,[t,e-.108,0],[.145,.184,i*2]),!(e===ee.hold||i<1.2))for(const s of ei)n.beam(ui,[t,e-.178,s*(i-.73)],[t,e-.666,s*(i-.12)],.069,!0),n.box(ui,[t,e-.42,s*(i-.095)],[.14,.64,.106])}}n.box(bs,[.32,-5.922,0],[28.8,.42,.46]);for(let t=0;t<3;t++){const e=-5.92+t*.298;for(let i=-15;i<=15;i++){const s=i*.86,o=Math.min(1.7,fi(s,e-.15)-.34);for(const r of ei)for(let a=.49;a+.195<o;a+=.419)n.box((i+a+t)%2<1?4539204:3618359,[s,e,r*a],[.833,.277,.39])}}return n.build()}function A_(n){const t=fm(!0),e=new v_,i=new Gt;return{skin:x_(e),weather:new m_(i),bower:e,section:new S_,frames:T_(),companionways:Fu.map(E_),floors:{upper:uh("upper",t,n.upper.shade,i),lower:uh("lower",t,n.lower.shade),hold:uh("hold",t,n.hold.shade)}}}class Sc extends ye{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,s=e.color!==void 0?new St(e.color):new St(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Sc.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Ci,u=new A,f=new A,d=new A,p=new ae,g=new A(0,0,-1),m=new Je,x=new A,v=new A,y=new Je,M=new ae,b=new pi(o,r,{samples:c,type:Fi}),T=new Ln({name:l.name!==void 0?l.name:"unspecified",uniforms:Kp.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=M,this.material=T,this.onBeforeRender=function(_,w,P){const R=this.getReflectionCamera(P);if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(P.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),x.subVectors(f,d),x.dot(u)>0===!0&&this.forceUpdate===!1)return;x.reflect(u).negate(),x.add(f),p.extractRotation(P.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(d),v.subVectors(f,g),v.reflect(u).negate(),v.add(f),R.position.copy(x),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(u),R.lookAt(v),R.far=P.far,R.updateMatrixWorld(),R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const U=R.projectionMatrix;R.isOrthographicCamera?(y.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],y.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],y.z=-P.far,y.w=1):(y.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],y.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],y.z=-1,y.w=(1+U.elements[10])/U.elements[14]),m.multiplyScalar(2/m.dot(y)),U.elements[2]=m.x,U.elements[6]=m.y,R.isOrthographicCamera?(U.elements[10]=m.z-a,U.elements[14]=m.w-1):(U.elements[10]=m.z+1-a,U.elements[14]=m.w),i.visible=!1;const z=_.getRenderTarget(),L=_.xr.enabled,O=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(b),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(w,R),_.xr.enabled=L,_.shadowMap.autoUpdate=O,_.setRenderTarget(z);const X=P.viewport;X!==void 0&&_.state.viewport(X),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()},this.getReflectionCamera=function(_){let w=this._reflectionCameras.get(_);return w===void 0&&(w=_.clone(),this._reflectionCameras.set(_,w)),w}}}Sc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Ec=`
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
}`,Ni=[[53,.37,.43],[28,-.92,.26],[17,1.12,.17],[8.6,-.42,.085],[4.3,.16,.042],[2.4,-1.3,.017]].map(([n,t,e])=>{const i=2*Math.PI/n;return{k:i,angle:t,amplitude:e,omega:Math.sqrt(9.81*i)}}),R_=`
uniform mat4 textureMatrix;
uniform vec4 waves[${Ni.length}];
uniform float speed;
varying vec4 image;
varying vec3 point;
varying vec2 slope;
void main(){
  point=(modelMatrix*vec4(position,1.)).xyz;
  image=textureMatrix*vec4(position,1.);
  slope=vec2(0.);
  for(int i=0;i<${Ni.length};i++){
    vec4 w=waves[i];
    float phase=dot(point.xz,w.xy)+w.z;
    point.y+=w.w*sin(phase);
    slope+=w.w*w.xy*cos(phase);
  }
  float aft=17.-point.x;
  float wave=abs(point.z)-sqrt(max(0.,aft))*1.71;
  point.y+=.021*speed*exp(-wave*wave)*smoothstep(.0,2.,aft)*(1.-smoothstep(3.,22.,aft));
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`,C_=`
${Ec}
uniform float distanceRun,speed,wind,seaLevel;
uniform mat4 worldToHull;
uniform sampler2D waterline;
uniform sampler2D tDiffuse;
varying vec4 image;
varying vec3 point;
varying vec2 slope;
void main(){
  vec3 localPoint=(worldToHull*vec4(point,1.)).xyz;
  if(abs(localPoint.x)<17.5){
    float inside=texture2D(waterline,vec2((localPoint.x+17.5)/35.,.5)).r*5.;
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
  float d=length(vec2((x-.45)/4.05,z));
  color*=.59+.41*smoothstep(3.5,6.8,d);
  float aft=16.84-x;
  float edge=4.25*sqrt(max(0.,1.-pow(min(1.,abs(x-.45)/16.8),3.5)));
  float bowWave=abs(z-(1.+aft*.245+sin(aft*.86)*.26));
  float trail=(1.-smoothstep(.01,max(.2,1.2+aft*.055),bowWave))*smoothstep(0.,6.,aft);
  float churn=1.-smoothstep(.21,1.75,abs(z-edge));
  float froth=field(vec2(p.x*1.08+seconds*.34,p.y*2.8)+ripples*.69);
  float wake=(churn*.94+trail*.78)*(1.-smoothstep(22.,67.,aft))*smoothstep(-.86,.6,aft);
  wake+=(1.-smoothstep(0.,max(1.,3.+.045*aft),z+ripples.x))*smoothstep(28.,38.,aft)*(1.-smoothstep(31.,74.,aft));
  float foam=smoothstep(.44,.87,froth+.27*min(1.,wake))*min(1.,wake)*min(1.,speed*.24);
  float breakers=smoothstep(.64,.94,froth+.1*crest)*smoothstep(11.,26.,wind)*crest;
  color=mix(color,vec3(.854,.942,.96)*(.72+.28*daylight),min(1.,foam+breakers));
  float haze=1.-exp(-max(0.,dist-38.)*(.003+mist*mist*.014));
  color=mix(color,mix(air(vec3(0.,0.,1.)),overcast(),mist),haze);
  gl_FragColor=vec4(color,1.);
}`;function P_(){const e=[],i=[];for(let o=0;o<=190;o++){const r=o<140?o*.43:60.2*Math.pow(1.073,o-140);for(let a=0;a<244;a++){const l=Math.PI*2*a/244;if(e.push(Math.sin(l)*r,-Math.cos(l)*r,0),o===0)continue;const c=o*244+a,h=o*244+(a+1)%244;i.push(c-244,c,h,h,h-244,c-244)}}const s=new me;return s.setAttribute("position",new Xt(e,3)),s.setIndex(i),s}class L_ extends Sc{spectrum=Ni.map(()=>new Je);grain;waterline;worldToHull=new ae;phases=new Float64Array(Ni.length);distanceRun={value:0};speed={value:0};wind={value:0};windSea=.25;heave=0;pitch=0;roll=0;constructor(t){super(P_(),{textureWidth:Math.min(768,innerWidth),textureHeight:Math.min(512,innerHeight),multisample:0,shader:{name:"Polar sea",uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:R_,fragmentShader:C_}});const e=this.material,i=new Uint8Array(256);for(let o=0;o<i.length;o++)i[o]=Math.round(fi((o+.5)*35/i.length-17.5,Ui)*51);const s=new ws(i,i.length,1,Ia);s.magFilter=s.minFilter=vn,s.needsUpdate=!0,this.waterline=s,this.grain=t.grain.value,Object.assign(e.uniforms,t,{waves:{value:this.spectrum},distanceRun:this.distanceRun,speed:this.speed,wind:this.wind,seaLevel:{value:Ui},worldToHull:{value:this.worldToHull},waterline:{value:s}}),this.rotation.x=-Math.PI/2,this.position.y=Ui,this.renderOrder=1}update(t,e,i){this.heave=this.pitch=this.roll=0;const s=(i.windBearing+180-i.heading)*Ve;this.windSea+=Math.sin(s-this.windSea)*(1-Math.exp(-t/12)),this.speed.value=i.speed,this.wind.value=i.wind,this.distanceRun.value=(this.distanceRun.value+e)%32768;for(let o=0;o<Ni.length;o++){const{k:r,angle:a,amplitude:l,omega:c}=Ni[o],h=o===0?(45-i.heading)*Ve:a+this.windSea,u=r*Math.cos(h),f=r*Math.sin(h);this.phases[o]=(this.phases[o]+u*e-c*t)%(Math.PI*2);const d=this.phases[o]+o*4.32,p=l*i.swell;this.spectrum[o].set(u,f,d,p);const g=p*Math.exp(-r*4.8);this.heave+=Math.sin(d)*g,this.pitch+=Math.cos(d)*g*u,this.roll-=Math.cos(d)*g*f*1.86}}}const vm=JSON.parse("[[[-95.252,71.8],[-95.216,71.83],[-95.083,71.845],[-94.741,71.829],[-94.608,71.868],[-94.641,71.873],[-94.759,71.84],[-95.102,71.861],[-95.179,71.847],[-95.255,71.879],[-95.225,71.95],[-94.549,72.002],[-94.492,71.99],[-94.474,71.956],[-94.393,71.939],[-94.424,71.91],[-94.506,71.902],[-94.46,71.857],[-94.649,71.82],[-94.619,71.8],[-94.518,71.8],[-94.477,71.826],[-94.464,71.8],[-94.42,71.812],[-94.358,71.8]],[[-89.91,71.8],[-89.88,71.812],[-89.952,71.823],[-89.956,71.853],[-90.119,71.929],[-89.997,71.99],[-89.999,72.065],[-89.762,72.126],[-89.673,72.113],[-89.578,72.162],[-89.618,72.185],[-89.771,72.162],[-89.901,72.19],[-89.963,72.257],[-89.951,72.334],[-89.833,72.403],[-89.913,72.426],[-89.901,72.443],[-89.879,72.427],[-89.788,72.424],[-89.882,72.433],[-89.888,72.449],[-89.791,72.475],[-89.735,72.621],[-89.661,72.635],[-89.587,72.617],[-89.565,72.662],[-89.468,72.669],[-89.567,72.7],[-89.578,72.792],[-89.427,72.765],[-89.277,72.758],[-89.25,72.792],[-89.394,72.812],[-89.414,72.831],[-89.298,72.921],[-89.361,72.98],[-89.301,73.019],[-89.215,73.013],[-89.312,73.052],[-89.218,73.132],[-89.126,73.148],[-89.181,73.156],[-89.148,73.186],[-89.041,73.219],[-88.887,73.217],[-89.051,73.252],[-88.863,73.306],[-88.821,73.293],[-88.619,73.286],[-88.833,73.324],[-88.843,73.348],[-88.687,73.423],[-88.498,73.466],[-88.414,73.525],[-87.764,73.717],[-87.134,73.803],[-86.558,73.855],[-86.019,73.855],[-85.748,73.832],[-85.241,73.827],[-85.106,73.812],[-84.837,73.745],[-84.952,73.668],[-85.577,73.512],[-86.03,73.302],[-86.292,73.116],[-86.332,73.044],[-86.693,72.826],[-86.738,72.731],[-86.706,72.668],[-86.326,72.504],[-86.242,72.423],[-86.432,72.277],[-86.447,72.128],[-86.408,72.006],[-86.334,71.987],[-86.135,71.8],[-85.441,71.806],[-85.556,71.902],[-85.747,71.949],[-86.021,71.984],[-86.051,72.015],[-85.96,71.984],[-85.987,72.031],[-85.721,72.011],[-85.782,72.039],[-85.741,72.052],[-85.572,72.058],[-85.498,72.08],[-85.542,72.128],[-85.399,72.134],[-85.508,72.175],[-85.542,72.237],[-85.419,72.217],[-85.501,72.251],[-85.476,72.266],[-85.364,72.251],[-85.296,72.264],[-85.22,72.257],[-85.218,72.236],[-85.18,72.259],[-85.114,72.257],[-85.111,72.231],[-85.036,72.255],[-84.862,72.22],[-84.837,72.193],[-84.683,72.145],[-84.508,72.117],[-84.418,72.062],[-84.271,72.025],[-84.184,71.938],[-84.165,72.025],[-84.343,72.077],[-84.412,72.121],[-84.377,72.134],[-84.59,72.162],[-84.747,72.231],[-84.69,72.231],[-84.69,72.244],[-84.77,72.247],[-84.939,72.292],[-84.814,72.358],[-84.569,72.354],[-84.432,72.382],[-84.535,72.367],[-84.826,72.38],[-84.865,72.367],[-84.878,72.402],[-84.804,72.41],[-84.78,72.462],[-85.021,72.402],[-85.008,72.374],[-85.077,72.376],[-85.132,72.354],[-85.118,72.388],[-85.344,72.413],[-85.515,72.463],[-85.618,72.545],[-85.474,72.58],[-85.633,72.593],[-85.706,72.638],[-85.673,72.908],[-85.571,72.972],[-85.318,72.963],[-84.458,72.841],[-84.258,72.789],[-83.991,72.749],[-83.953,72.758],[-84.238,72.801],[-84.619,72.904],[-85.09,72.985],[-85.118,73.033],[-85.157,73.035],[-85.172,73.012],[-85.536,73.026],[-85.464,73.112],[-85.393,73.14],[-85.335,73.095],[-85.125,73.052],[-85.227,73.131],[-85.175,73.149],[-84.881,73.102],[-84.459,73.062],[-83.861,73.037],[-83.638,72.985],[-83.795,73.047],[-84.569,73.115],[-85.021,73.203],[-85.158,73.209],[-85.193,73.231],[-85.136,73.309],[-84.797,73.391],[-84.631,73.3],[-84.515,73.278],[-84.399,73.225],[-84.343,73.231],[-84.573,73.322],[-84.658,73.395],[-84.182,73.478],[-83.781,73.436],[-83.679,73.322],[-83.605,73.302],[-83.665,73.456],[-84.008,73.505],[-83.985,73.523],[-83.357,73.643],[-83.163,73.667],[-83.057,73.649],[-82.831,73.737],[-82.051,73.738],[-81.475,73.705],[-81.423,73.638],[-81.229,73.54],[-81.188,73.265],[-80.643,73.17],[-80.574,73.125],[-80.64,72.928],[-80.506,72.84],[-80.321,72.806],[-80.245,72.738],[-80.558,72.628],[-80.526,72.58],[-80.951,72.457],[-81.119,72.35],[-81.178,72.341],[-81.205,72.292],[-81.383,72.244],[-81.242,72.261],[-80.889,72.436],[-80.537,72.515],[-80.512,72.382],[-80.752,72.309],[-80.832,72.261],[-80.835,72.21],[-80.972,72.203],[-80.567,72.082],[-80.603,72.063],[-80.758,72.104],[-81.026,72.093],[-80.992,72.073],[-81.088,72.053],[-81.004,72.036],[-80.841,72.054],[-80.8,72.018],[-80.845,71.939],[-80.985,71.888],[-80.834,71.908],[-80.764,71.937],[-80.759,71.984],[-80.397,72.05],[-80.365,72.111],[-80.483,72.181],[-80.42,72.196],[-80.352,72.177],[-80.298,72.208],[-80.238,72.21],[-80.307,72.257],[-80.245,72.3],[-80.163,72.282],[-80.005,72.183],[-79.676,72.128],[-79.731,72.158],[-79.838,72.166],[-79.93,72.196],[-80.17,72.326],[-80.049,72.398],[-79.875,72.429],[-79.868,72.491],[-79.819,72.506],[-79.766,72.498],[-79.774,72.477],[-79.732,72.489],[-79.691,72.47],[-79.773,72.416],[-79.594,72.341],[-79.774,72.249],[-79.768,72.222],[-79.715,72.218],[-79.607,72.275],[-79.546,72.275],[-79.45,72.196],[-79.546,72.292],[-79.332,72.402],[-79.127,72.342],[-79.042,72.288],[-78.957,72.283],[-78.943,72.196],[-79.039,72.073],[-79.231,71.976],[-79.152,71.956],[-79.067,71.976],[-78.719,71.923],[-78.545,71.862],[-78.504,71.874],[-78.59,71.905],[-78.602,71.943],[-78.76,71.96],[-78.914,72.014],[-78.88,72.159],[-78.83,72.173],[-78.504,72.1],[-78.385,71.94],[-78.209,71.824],[-78,71.8],[-78.171,71.85],[-78.313,71.929],[-78.281,71.958],[-78.154,71.972],[-77.932,71.825],[-77.812,71.8],[-77.725,71.8],[-77.713,71.819],[-77.918,71.855],[-78.125,71.977],[-78.295,71.977],[-78.326,71.99],[-78.429,72.12],[-78.684,72.166],[-78.875,72.231],[-78.751,72.285],[-78.805,72.338],[-78.717,72.333],[-78.604,72.358],[-78.512,72.326],[-78.532,72.251],[-78.428,72.179],[-78.392,72.186],[-78.477,72.244],[-78.471,72.319],[-78.409,72.329],[-78.021,72.28],[-78.025,72.251],[-77.915,72.264],[-77.691,72.217],[-77.621,72.138],[-77.661,72.1],[-77.6,72.125],[-77.59,72.183],[-77.298,72.19],[-76.997,72.134],[-77.272,72.196],[-77.548,72.199],[-77.826,72.278],[-78.227,72.338],[-78.555,72.445],[-78.559,72.511],[-78.427,72.594],[-77.977,72.698],[-77.799,72.704],[-77.601,72.756],[-76.889,72.743],[-76.784,72.729],[-76.675,72.689],[-76.652,72.639],[-76.17,72.591],[-76.103,72.48],[-76.037,72.491],[-76.07,72.555],[-75.94,72.592],[-75.735,72.583],[-75.191,72.493],[-75.153,72.416],[-74.942,72.257],[-75.03,72.203],[-75.282,72.124],[-75.478,72.147],[-75.639,72.145],[-76.029,72.089],[-76.152,71.989],[-76.402,71.871],[-76.385,71.852],[-76.087,71.989],[-76.024,72.053],[-75.658,72.124],[-75.513,72.126],[-75.222,72.069],[-75.297,72.039],[-75.585,72.004],[-75.758,71.8],[-75.671,71.817],[-75.551,71.984],[-75.461,72.009],[-75.293,72.004],[-75.196,72.024],[-75.02,72.134],[-74.892,72.111],[-74.242,72.08],[-74.118,71.967],[-74.209,71.916],[-74.173,71.865],[-74.252,71.822],[-74.414,71.806],[-74.544,71.833],[-74.552,71.8]],[[-62,78.4],[-62,76.239],[-62.167,76.222],[-62.195,76.239],[-62.147,76.26],[-62.267,76.29],[-62.376,76.245],[-62.581,76.268],[-62.736,76.257],[-62.777,76.239],[-62.729,76.212],[-62.792,76.198],[-62.853,76.239],[-62.849,76.304],[-63.171,76.362],[-63.264,76.356],[-63.367,76.377],[-63.479,76.377],[-63.517,76.31],[-63.648,76.225],[-63.751,76.198],[-63.729,76.178],[-64.031,76.136],[-64.097,76.146],[-64.191,76.211],[-64.224,76.294],[-64.169,76.322],[-64.321,76.353],[-64.429,76.349],[-64.381,76.26],[-64.464,76.235],[-64.551,76.241],[-64.644,76.274],[-64.69,76.253],[-64.575,76.175],[-64.683,76.186],[-64.683,76.157],[-64.594,76.136],[-64.7,76.126],[-64.852,76.176],[-65.025,76.178],[-64.988,76.106],[-65.067,76.137],[-65.238,76.136],[-65.208,76.181],[-65.343,76.176],[-65.3,76.075],[-65.354,76.027],[-65.662,76.04],[-65.642,76.062],[-65.71,76.062],[-65.889,76.103],[-65.779,76.128],[-65.752,76.184],[-65.701,76.186],[-65.69,76.198],[-65.772,76.212],[-65.552,76.239],[-65.641,76.268],[-65.74,76.279],[-66.024,76.26],[-66.177,76.286],[-66.219,76.225],[-66.354,76.191],[-66.32,76.166],[-66.41,76.15],[-66.366,76.112],[-66.414,76.086],[-66.519,76.096],[-66.629,76.147],[-66.736,76.166],[-66.759,76.184],[-66.67,76.219],[-66.806,76.22],[-66.867,76.257],[-67.047,76.267],[-67.156,76.234],[-67.109,76.205],[-67.25,76.205],[-67.308,76.164],[-67.057,76.14],[-67.035,76.064],[-66.689,76.007],[-66.487,75.947],[-66.451,75.924],[-66.488,75.91],[-66.746,75.958],[-67.027,75.972],[-67.098,75.989],[-68.114,76.057],[-68.184,76.075],[-68.433,76.079],[-68.57,76.117],[-68.438,76.144],[-68.471,76.163],[-68.792,76.167],[-68.746,76.184],[-68.932,76.225],[-68.924,76.247],[-69.099,76.283],[-69.384,76.314],[-69.618,76.371],[-69.601,76.432],[-68.905,76.522],[-68.815,76.555],[-68.897,76.561],[-68.867,76.57],[-68.733,76.586],[-68.031,76.584],[-67.986,76.623],[-68.095,76.657],[-67.986,76.684],[-68.102,76.706],[-68.339,76.673],[-68.91,76.665],[-69.139,76.686],[-69.24,76.677],[-70.011,76.768],[-70.103,76.801],[-70.057,76.841],[-69.921,76.868],[-69.898,76.904],[-69.743,76.969],[-69.542,77.006],[-69.757,77.011],[-70.05,76.892],[-70.407,76.798],[-70.521,76.787],[-70.594,76.812],[-70.66,76.802],[-70.829,76.842],[-70.815,76.869],[-70.905,76.865],[-70.987,76.897],[-70.83,76.904],[-70.679,76.939],[-70.804,76.932],[-71.083,76.966],[-71.097,76.932],[-71.346,76.992],[-71.384,77.024],[-71.342,77.071],[-71.236,77.072],[-71.193,77.137],[-71.001,77.155],[-70.699,77.151],[-70.925,77.178],[-70.903,77.191],[-69.733,77.239],[-69.658,77.219],[-68.729,77.189],[-68.617,77.171],[-67.878,77.202],[-67.032,77.146],[-66.951,77.13],[-66.509,77.134],[-66.362,77.116],[-66.441,77.134],[-66.435,77.153],[-66.246,77.164],[-66.17,77.199],[-66.637,77.154],[-67.993,77.226],[-68.216,77.206],[-69.062,77.257],[-69.103,77.274],[-68.369,77.377],[-67.436,77.384],[-66.773,77.356],[-66.505,77.279],[-66.226,77.253],[-66.243,77.284],[-66.444,77.294],[-66.497,77.312],[-66.663,77.418],[-66.587,77.432],[-66.125,77.433],[-66.053,77.493],[-66.232,77.555],[-66.163,77.569],[-66.3,77.575],[-66.258,77.611],[-66.724,77.68],[-66.663,77.719],[-66.848,77.685],[-67.141,77.672],[-67.25,77.575],[-67.592,77.524],[-68.356,77.5],[-68.37,77.567],[-68.645,77.663],[-68.73,77.669],[-68.815,77.658],[-68.61,77.565],[-68.611,77.518],[-69.223,77.453],[-70.255,77.557],[-70.288,77.575],[-69.518,77.687],[-69.507,77.76],[-69.72,77.704],[-69.999,77.693],[-70.068,77.674],[-70.676,77.68],[-70.68,77.709],[-70.37,77.77],[-70.212,77.827],[-69.973,77.836],[-70.07,77.858],[-70.28,77.848],[-70.412,77.863],[-70.679,77.781],[-71.313,77.77],[-71.44,77.8],[-71.24,77.853],[-71.251,77.887],[-71.525,77.856],[-71.631,77.863],[-71.617,77.925],[-71.906,77.889],[-72.05,77.925],[-72.242,77.939],[-72.228,77.96],[-72.351,78.015],[-72.297,78.056],[-72.583,78.062],[-72.895,78.154],[-73.057,78.158],[-73.024,78.178],[-72.9,78.172],[-72.734,78.192],[-72.817,78.227],[-72.755,78.233],[-72.803,78.241],[-72.774,78.248],[-72.68,78.254],[-72.661,78.291],[-72.461,78.289],[-72.505,78.305],[-72.851,78.315],[-72.814,78.359],[-72.615,78.4]],[[-96.321,72.467],[-96.304,72.427],[-96.398,72.41],[-96.46,72.369],[-96.664,72.318],[-96.877,72.326],[-96.646,72.278],[-96.582,72.285],[-96.555,72.264],[-96.616,72.251],[-96.534,72.244],[-96.5,72.093],[-96.869,72.045],[-96.665,72.018],[-96.516,72.042],[-96.493,72.028],[-96.541,71.955],[-96.626,71.963],[-96.767,71.922],[-96.717,71.904],[-96.562,71.936],[-96.501,71.931],[-96.624,71.81],[-96.738,71.8],[-96.738,71.829],[-96.678,71.84],[-96.709,71.855],[-96.829,71.813],[-96.971,71.8],[-98.328,71.8],[-98.213,71.881],[-98.255,71.908],[-98.295,71.902],[-98.26,71.868],[-98.343,71.861],[-98.443,71.8],[-99.802,71.8],[-99.864,71.859],[-100.058,71.873],[-100.447,72.059],[-100.42,72.093],[-100.498,72.097],[-100.488,72.128],[-100.637,72.186],[-100.799,72.211],[-100.861,72.196],[-100.886,72.21],[-100.927,72.203],[-100.968,72.175],[-101,72.189],[-101,72.703],[-100.912,72.69],[-100.839,72.708],[-100.846,72.763],[-100.756,72.75],[-100.482,72.752],[-100.448,72.738],[-100.348,72.777],[-100.333,72.85],[-100.42,72.875],[-100.397,72.903],[-100.447,72.922],[-100.392,72.95],[-100.502,72.964],[-100.467,73.019],[-100.42,73.039],[-100.383,73.028],[-100.351,73.052],[-100.31,73.033],[-100.359,73.012],[-100.406,73.019],[-100.417,72.978],[-100.312,72.938],[-100.269,72.96],[-100.317,72.877],[-100.063,72.895],[-100.05,72.964],[-100.18,72.991],[-100.169,73.004],[-100.111,72.998],[-100.111,73.033],[-100.152,73.033],[-100.153,73.053],[-100.228,73.052],[-100.173,73.08],[-100.208,73.098],[-100.323,73.101],[-100.228,73.134],[-100.315,73.142],[-100.458,73.086],[-100.53,73.093],[-100.519,73.116],[-100.611,73.148],[-100.577,73.179],[-100.467,73.203],[-100.556,73.231],[-100.447,73.244],[-100.351,73.293],[-100.357,73.274],[-100.292,73.285],[-100.2,73.24],[-100.104,73.244],[-100.139,73.224],[-100.039,73.194],[-99.811,73.195],[-99.769,73.211],[-99.926,73.214],[-100.054,73.245],[-100.363,73.4],[-100.406,73.368],[-100.337,73.326],[-100.478,73.323],[-100.658,73.281],[-100.858,73.263],[-101,73.291],[-101,73.595],[-100.899,73.601],[-100.654,73.461],[-100.558,73.454],[-100.481,73.412],[-100.42,73.419],[-100.604,73.499],[-100.549,73.601],[-100.648,73.601],[-100.691,73.624],[-100.761,73.605],[-100.875,73.619],[-100.913,73.635],[-100.858,73.669],[-101,73.676],[-101,73.804],[-100.886,73.814],[-100.886,73.832],[-100.758,73.814],[-100.641,73.854],[-100.415,73.844],[-100.07,73.773],[-100.023,73.738],[-100.029,73.766],[-99.968,73.814],[-99.861,73.844],[-99.846,73.888],[-99.889,73.895],[-99.878,73.868],[-99.914,73.888],[-100.086,73.832],[-100.262,73.841],[-100.279,73.89],[-100.094,73.943],[-99.803,73.937],[-99.837,73.902],[-99.789,73.868],[-99.773,73.877],[-99.701,73.848],[-99.515,73.834],[-99.446,73.8],[-99.393,73.8],[-99.218,73.739],[-99.248,73.697],[-99.191,73.69],[-99.129,73.752],[-98.839,73.762],[-98.789,73.738],[-98.679,73.777],[-98.097,73.818],[-97.977,73.849],[-97.905,73.902],[-97.774,73.919],[-97.733,73.909],[-97.836,73.868],[-97.804,73.859],[-97.613,73.895],[-97.461,73.865],[-97.194,73.847],[-96.956,73.737],[-96.97,73.641],[-97.172,73.589],[-97.22,73.556],[-97.449,73.585],[-97.432,73.532],[-97.485,73.521],[-97.644,73.54],[-97.669,73.482],[-97.6,73.457],[-97.445,73.503],[-97.348,73.47],[-97.183,73.472],[-97.165,73.45],[-97.254,73.436],[-97.165,73.409],[-97.173,73.359],[-97.223,73.351],[-97.295,73.366],[-97.665,73.321],[-97.828,73.278],[-97.869,73.236],[-98.232,73.088],[-98.515,73.005],[-98.445,72.985],[-98.446,72.873],[-98.418,72.861],[-98.268,72.977],[-98.09,73.033],[-98.055,73.026],[-97.985,73.044],[-97.661,73.037],[-97.256,72.962],[-97.274,72.879],[-97.419,72.861],[-97.219,72.84],[-97.165,72.785],[-97.091,72.783],[-97.026,72.729],[-97.185,72.669],[-97.194,72.615],[-97.069,72.614],[-96.932,72.676],[-96.659,72.714],[-96.616,72.752],[-96.538,72.752],[-96.514,72.724],[-96.589,72.697],[-96.452,72.642],[-96.404,72.566],[-96.439,72.539],[-96.379,72.54]],[[-97.425,75.52],[-97.305,75.395],[-97.472,75.425],[-97.479,75.492],[-97.724,75.572],[-97.761,75.574],[-97.75,75.548],[-97.856,75.548],[-97.761,75.5],[-97.774,75.46],[-97.823,75.465],[-97.861,75.512],[-97.924,75.52],[-97.946,75.492],[-98.042,75.485],[-97.946,75.471],[-98.055,75.458],[-98.02,75.449],[-97.942,75.454],[-97.774,75.424],[-98.035,75.416],[-98.062,75.403],[-97.88,75.374],[-97.993,75.355],[-97.987,75.369],[-98.083,75.355],[-98.062,75.376],[-98.123,75.369],[-98.165,75.334],[-98.117,75.328],[-98.106,75.342],[-98.076,75.328],[-98.117,75.298],[-98.057,75.287],[-97.931,75.34],[-97.891,75.328],[-98.001,75.28],[-97.911,75.267],[-97.898,75.305],[-97.733,75.211],[-97.802,75.198],[-97.695,75.192],[-97.685,75.17],[-97.614,75.154],[-97.602,75.17],[-97.569,75.15],[-97.728,75.113],[-97.813,75.113],[-98.013,75.16],[-98.021,75.211],[-98.103,75.226],[-98.08,75.208],[-98.151,75.17],[-97.973,75.112],[-97.976,75.014],[-98.035,75.026],[-98.75,74.988],[-98.789,74.999],[-98.747,75.013],[-98.857,75.019],[-98.837,75.054],[-98.9,75.067],[-98.967,75.047],[-98.954,75.009],[-99.374,74.989],[-99.306,75.131],[-99.501,75.032],[-99.426,74.992],[-99.645,74.976],[-100.369,75.023],[-100.433,75.15],[-100.399,75.163],[-100.549,75.205],[-100.416,75.235],[-99.987,75.239],[-100.252,75.263],[-100.354,75.257],[-100.406,75.273],[-100.279,75.289],[-100.248,75.314],[-100.503,75.293],[-100.749,75.345],[-100.782,75.355],[-100.649,75.383],[-100.605,75.376],[-100.7,75.362],[-100.624,75.349],[-100.577,75.369],[-100.427,75.383],[-100.517,75.395],[-100.568,75.427],[-100.721,75.438],[-100.041,75.457],[-100.009,75.471],[-100.31,75.479],[-100.223,75.49],[-100.039,75.48],[-99.954,75.499],[-100.283,75.527],[-99.83,75.548],[-100.042,75.561],[-99.704,75.595],[-99.666,75.616],[-99.864,75.616],[-99.823,75.656],[-98.96,75.684],[-98.894,75.7],[-98.931,75.714],[-99.666,75.678],[-99.556,75.698],[-101,75.62],[-101,75.79],[-100.913,75.815],[-101,75.81],[-101,76.234],[-100.846,76.211],[-100.634,76.137],[-100.625,76.123],[-100.741,76.096],[-100.42,76.123],[-100.456,76.102],[-100.625,76.081],[-100.354,76.066],[-100.168,75.963],[-100.07,75.952],[-100.152,75.917],[-100.099,75.909],[-100,75.927],[-99.961,75.876],[-99.866,75.908],[-99.602,75.942],[-99.585,75.963],[-99.52,75.957],[-99.44,75.972],[-99.491,75.983],[-99.864,75.937],[-99.891,75.989],[-100.035,76.013],[-99.994,76.04],[-100.06,76.043],[-100.117,76.104],[-100.221,76.136],[-100.119,76.136],[-100.084,76.161],[-99.684,76.124],[-99.419,76.164],[-99.7,76.141],[-99.994,76.205],[-100.169,76.19],[-100.479,76.234],[-100.511,76.25],[-100.445,76.284],[-100.077,76.273],[-100.214,76.308],[-100.178,76.318],[-100.063,76.287],[-99.897,76.277],[-99.844,76.287],[-99.997,76.299],[-100.022,76.308],[-99.927,76.322],[-100.063,76.328],[-100.18,76.363],[-100.139,76.383],[-100.248,76.369],[-100.321,76.389],[-100.675,76.381],[-100.963,76.48],[-100.988,76.507],[-100.732,76.532],[-100.728,76.561],[-100.425,76.629],[-100.27,76.65],[-99.851,76.61],[-99.741,76.637],[-99.641,76.637],[-99.549,76.61],[-99.687,76.602],[-99.523,76.591],[-99.291,76.503],[-99.164,76.513],[-99.139,76.5],[-99.257,76.469],[-99.241,76.448],[-99.07,76.404],[-99.123,76.465],[-99.047,76.455],[-98.979,76.473],[-98.931,76.44],[-98.851,76.438],[-98.878,76.479],[-99.056,76.541],[-99.029,76.602],[-98.834,76.623],[-98.752,76.582],[-98.734,76.616],[-98.548,76.615],[-98.487,76.657],[-98.565,76.666],[-98.777,76.651],[-98.857,76.678],[-98.455,76.682],[-98.408,76.668],[-98.422,76.625],[-98.151,76.589],[-98.278,76.582],[-98.405,76.596],[-98.368,76.571],[-98.186,76.548],[-98.158,76.561],[-98.076,76.533],[-97.806,76.516],[-97.665,76.486],[-97.668,76.42],[-97.789,76.322],[-97.507,76.191],[-97.501,76.144],[-97.655,75.982],[-97.57,75.865],[-97.668,75.802],[-97.939,75.746],[-97.672,75.726],[-97.603,75.705],[-97.425,75.698],[-97.378,75.68]],[[-79.56,74.992],[-79.439,74.923],[-79.334,74.903],[-79.356,74.886],[-79.909,74.814],[-80.167,74.863],[-80.146,74.92],[-80.197,74.943],[-80.19,74.896],[-80.238,74.878],[-80.313,74.942],[-80.399,74.914],[-80.356,74.87],[-80.101,74.828],[-80.101,74.794],[-80.245,74.759],[-80.129,74.718],[-80.205,74.697],[-80.156,74.637],[-80.218,74.587],[-80.447,74.586],[-80.542,74.564],[-81.115,74.579],[-81.32,74.562],[-81.789,74.458],[-82.068,74.477],[-82.226,74.51],[-82.422,74.518],[-82.383,74.546],[-82.421,74.573],[-82.606,74.512],[-82.92,74.552],[-83.117,74.669],[-83.118,74.737],[-83.038,74.776],[-83.078,74.816],[-83.359,74.856],[-83.492,74.909],[-83.562,74.892],[-83.524,74.844],[-83.322,74.762],[-83.494,74.578],[-83.62,74.546],[-84.044,74.543],[-84.258,74.506],[-84.613,74.503],[-84.697,74.527],[-84.844,74.505],[-84.915,74.512],[-84.987,74.574],[-84.957,74.681],[-85.008,74.704],[-85.076,74.643],[-85.035,74.539],[-85.071,74.513],[-85.185,74.493],[-85.357,74.506],[-85.48,74.674],[-85.534,74.69],[-85.482,74.545],[-85.604,74.498],[-86.125,74.484],[-86.08,74.55],[-86.179,74.594],[-86.179,74.622],[-86.238,74.601],[-86.251,74.528],[-86.38,74.487],[-86.661,74.538],[-86.757,74.587],[-86.749,74.615],[-86.803,74.622],[-86.801,74.549],[-86.604,74.471],[-86.911,74.465],[-87.014,74.514],[-87.05,74.477],[-87.259,74.468],[-87.335,74.483],[-87.373,74.526],[-87.296,74.546],[-87.403,74.537],[-87.464,74.484],[-87.644,74.458],[-87.738,74.475],[-87.756,74.52],[-87.877,74.482],[-88.06,74.477],[-88.149,74.512],[-88.242,74.481],[-88.518,74.501],[-88.564,74.573],[-88.434,74.701],[-88.434,74.766],[-88.297,74.78],[-88.489,74.794],[-88.448,74.834],[-88.539,74.904],[-88.579,74.896],[-88.555,74.841],[-88.619,74.821],[-88.647,74.859],[-88.848,74.665],[-88.891,74.675],[-88.921,74.786],[-89.099,74.841],[-89.01,74.786],[-89.06,74.722],[-89.27,74.759],[-89.099,74.687],[-89.147,74.608],[-89.248,74.583],[-89.382,74.588],[-89.434,74.553],[-89.578,74.546],[-89.596,74.558],[-89.701,74.536],[-89.919,74.527],[-90.009,74.591],[-90.111,74.555],[-90.373,74.602],[-90.312,74.629],[-90.473,74.605],[-90.564,74.609],[-90.73,74.663],[-90.764,74.718],[-90.723,74.738],[-90.846,74.725],[-90.906,74.687],[-91.025,74.704],[-90.757,74.834],[-90.787,74.89],[-91.099,74.753],[-91.17,74.759],[-91.23,74.738],[-91.099,74.629],[-91.286,74.636],[-91.33,74.721],[-91.368,74.649],[-91.513,74.645],[-91.689,74.684],[-91.621,74.712],[-91.666,74.727],[-91.813,74.725],[-91.821,74.702],[-91.881,74.712],[-91.806,74.738],[-92.018,74.777],[-92.063,74.803],[-92.012,74.91],[-92.079,74.937],[-92.061,74.963],[-92.224,75.032],[-92.23,75.074],[-92.155,75.097],[-92.054,75.088],[-92.012,75.101],[-92.114,75.136],[-92.056,75.153],[-92.282,75.141],[-92.504,75.218],[-92.429,75.342],[-92.327,75.376],[-92.463,75.376],[-92.381,75.456],[-92.196,75.557],[-92.004,75.602],[-92.079,75.629],[-92.012,75.664],[-92.176,75.753],[-92.105,75.815],[-92.127,75.874],[-92.413,75.926],[-92.62,76.015],[-92.666,76.135],[-92.76,76.165],[-92.801,76.214],[-92.927,76.237],[-93.048,76.295],[-93.06,76.349],[-93.208,76.375],[-93.591,76.3],[-93.67,76.301],[-93.621,76.315],[-93.677,76.327],[-93.766,76.287],[-93.635,76.26],[-93.704,76.252],[-93.843,76.27],[-94.068,76.259],[-94.186,76.284],[-94.604,76.274],[-94.663,76.287],[-94.663,76.315],[-94.749,76.315],[-94.848,76.269],[-94.999,76.253],[-95.061,76.225],[-95.39,76.239],[-95.358,76.305],[-95.29,76.288],[-95.099,76.307],[-95.031,76.334],[-94.881,76.334],[-94.843,76.307],[-94.801,76.328],[-95.126,76.367],[-95.176,76.35],[-95.269,76.378],[-95.432,76.36],[-95.447,76.382],[-95.376,76.397],[-95.554,76.383],[-95.823,76.399],[-95.974,76.436],[-96.109,76.5],[-96.082,76.518],[-95.758,76.527],[-95.588,76.61],[-95.784,76.555],[-95.829,76.569],[-96.027,76.555],[-95.992,76.582],[-96.142,76.583],[-96.247,76.623],[-96.226,76.637],[-96.372,76.638],[-96.5,76.696],[-96.682,76.712],[-96.871,76.703],[-96.925,76.716],[-96.966,76.739],[-96.843,76.774],[-96.9,76.786],[-96.89,76.812],[-96.74,76.794],[-96.663,76.754],[-96.536,76.77],[-96.406,76.747],[-96.308,76.76],[-96.495,76.78],[-96.582,76.774],[-96.507,76.787],[-96.511,76.808],[-96.445,76.794],[-96.314,76.808],[-96.599,76.841],[-96.685,76.867],[-96.82,76.872],[-96.851,76.93],[-96.658,76.952],[-96.828,76.973],[-96.818,76.983],[-96.48,76.973],[-96.473,76.959],[-96.379,76.989],[-96.267,76.987],[-96.247,77.006],[-96.308,77.006],[-96.39,77.034],[-96.001,77.05],[-95.771,77.077],[-95.667,77.063],[-95.424,77.061],[-95.192,77.004],[-95.003,76.997],[-94.93,76.979],[-94.508,76.971],[-94.455,76.921],[-94.307,76.922],[-94.234,76.891],[-94.114,76.888],[-93.964,76.937],[-93.701,76.921],[-93.585,76.861],[-93.185,76.74],[-93.176,76.681],[-93.299,76.555],[-93.656,76.445],[-93.507,76.391],[-93.457,76.41],[-93.561,76.415],[-93.58,76.431],[-93.362,76.472],[-93.094,76.596],[-93.079,76.628],[-92.95,76.63],[-92.693,76.596],[-92.524,76.622],[-92.369,76.599],[-92.235,76.623],[-92.155,76.619],[-92.004,76.664],[-91.441,76.694],[-90.921,76.643],[-90.806,76.587],[-90.533,76.551],[-90.493,76.468],[-90.653,76.457],[-90.925,76.486],[-91.005,76.52],[-91.011,76.492],[-91.074,76.481],[-91.349,76.517],[-91.566,76.507],[-91.401,76.459],[-90.99,76.451],[-90.953,76.438],[-90.641,76.417],[-90.577,76.392],[-90.448,76.411],[-89.298,76.301],[-89.194,76.248],[-89.209,76.225],[-89.263,76.225],[-89.38,76.184],[-90.456,76.178],[-90.427,76.163],[-90.098,76.15],[-90.051,76.136],[-90.094,76.125],[-91.161,76.198],[-91.237,76.225],[-91.613,76.267],[-91.274,76.212],[-91.27,76.189],[-91.409,76.15],[-91.244,76.164],[-90.691,76.123],[-90.772,76.078],[-90.867,76.068],[-90.719,76.056],[-90.552,76.096],[-90.188,76.068],[-90.291,76.032],[-91.105,76.035],[-91.161,76.021],[-90.989,76.021],[-90.943,76.006],[-91.072,75.993],[-90.958,75.967],[-90.947,75.943],[-91.148,75.903],[-91.129,75.836],[-91.066,75.896],[-90.932,75.923],[-90.798,75.999],[-90.698,75.99],[-90.675,75.978],[-90.736,75.965],[-90.7,75.957],[-90.552,75.986],[-90.428,75.972],[-90.519,75.94],[-90.519,75.899],[-90.315,75.974],[-90.114,75.937],[-90.049,76.011],[-89.964,76.016],[-89.959,75.977],[-89.848,75.968],[-89.688,75.903],[-89.777,75.794],[-89.73,75.791],[-89.681,75.821],[-89.561,75.843],[-89.605,75.862],[-89.515,75.859],[-89.319,75.807],[-89.198,75.796],[-89.163,75.765],[-89.257,75.636],[-89.403,75.617],[-89.647,75.622],[-89.763,75.581],[-89.712,75.573],[-89.598,75.594],[-89.545,75.574],[-89.669,75.57],[-89.708,75.561],[-89.676,75.55],[-89.541,75.554],[-89.414,75.589],[-89.208,75.586],[-89.102,75.489],[-88.979,75.468],[-88.94,75.432],[-88.764,75.438],[-88.753,75.482],[-88.9,75.609],[-88.757,75.646],[-88.722,75.686],[-88.58,75.659],[-88.331,75.561],[-88.223,75.545],[-88.2,75.518],[-88.304,75.499],[-88.228,75.471],[-87.968,75.547],[-87.751,75.581],[-87.669,75.569],[-87.616,75.524],[-87.496,75.492],[-87.606,75.451],[-87.467,75.456],[-87.424,75.501],[-87.507,75.561],[-87.366,75.616],[-87.266,75.623],[-87.111,75.595],[-87.06,75.551],[-86.778,75.476],[-86.58,75.478],[-86.365,75.43],[-86.618,75.369],[-86.402,75.376],[-86.196,75.415],[-85.993,75.422],[-85.522,75.403],[-85.581,75.42],[-85.792,75.43],[-85.908,75.467],[-86.111,75.485],[-86.152,75.509],[-86.01,75.536],[-85.716,75.557],[-85.529,75.602],[-85.546,75.568],[-85.227,75.561],[-85.323,75.574],[-85.296,75.602],[-85.213,75.602],[-85.179,75.629],[-85.015,75.643],[-85.045,75.656],[-84.802,75.656],[-84.576,75.624],[-84.501,75.636],[-84.658,75.65],[-84.665,75.691],[-84.29,75.713],[-84.178,75.763],[-84.019,75.772],[-83.933,75.803],[-83.918,75.815],[-84.001,75.829],[-83.839,75.815],[-83.736,75.827],[-83.699,75.821],[-83.754,75.807],[-83.682,75.792],[-83.52,75.799],[-83.396,75.749],[-83.172,75.755],[-83.089,75.74],[-82.625,75.821],[-82.331,75.844],[-81.113,75.779],[-81.095,75.76],[-81.286,75.664],[-81.252,75.654],[-81.015,75.636],[-80.503,75.662],[-80.079,75.586],[-80.088,75.548],[-79.95,75.54],[-80.342,75.483],[-80.376,75.465],[-79.65,75.47],[-79.595,75.459],[-79.574,75.451],[-79.683,75.438],[-79.491,75.383],[-79.533,75.327],[-79.615,75.304],[-79.591,75.29],[-79.444,75.287],[-79.517,75.229],[-79.628,75.18],[-79.834,75.173],[-79.936,75.141],[-79.969,75.097],[-80.288,75.063],[-80.345,75.04],[-80.443,75.04],[-80.287,74.994],[-80.177,74.985],[-80.258,74.977],[-80.249,74.954],[-80.106,74.974],[-80.059,74.961],[-80.026,74.985],[-79.78,75.032],[-79.592,75.021],[-79.505,74.999]],[[-88.552,78.4],[-88.674,78.323],[-88.77,78.186],[-88.854,78.16],[-89.05,78.182],[-89.246,78.262],[-89.352,78.339],[-89.531,78.4],[-89.795,78.4],[-89.472,78.186],[-89.455,78.164],[-89.535,78.152],[-89.626,78.168],[-89.695,78.225],[-89.936,78.229],[-89.955,78.268],[-90.139,78.325],[-90.332,78.336],[-90.538,78.323],[-90.705,78.335],[-90.751,78.323],[-90.704,78.306],[-90.325,78.274],[-90.373,78.241],[-90.276,78.186],[-90.353,78.145],[-90.884,78.145],[-91.185,78.175],[-91.604,78.191],[-91.86,78.244],[-92.025,78.211],[-92.116,78.227],[-92.201,78.283],[-92.327,78.289],[-92.176,78.315],[-92.22,78.332],[-92.389,78.308],[-92.503,78.313],[-92.614,78.336],[-92.624,78.365],[-92.815,78.4]],[[-75.37,78.4],[-75.108,78.375],[-75.03,78.336],[-75.12,78.305],[-75.37,78.307],[-75.448,78.247],[-75.571,78.206],[-75.626,78.2],[-76.194,78.247],[-76.359,78.232],[-76.605,78.255],[-76.888,78.223],[-76.915,78.207],[-76.689,78.172],[-76.295,78.153],[-76.191,78.133],[-75.618,78.131],[-75.588,78.095],[-75.934,77.959],[-75.989,77.985],[-76.232,78.021],[-76.464,77.991],[-76.539,77.946],[-76.746,77.934],[-76.881,77.905],[-77.063,77.915],[-77.154,77.949],[-77.881,77.943],[-78.217,78.003],[-78.272,77.987],[-78.183,77.966],[-78.379,77.937],[-78.43,77.911],[-78.32,77.87],[-78.157,77.864],[-78.141,77.842],[-77.981,77.817],[-77.942,77.76],[-78.052,77.733],[-77.987,77.702],[-78.08,77.679],[-77.913,77.675],[-77.847,77.632],[-77.716,77.61],[-77.976,77.56],[-77.942,77.513],[-78.018,77.472],[-78.279,77.432],[-78.252,77.387],[-78.501,77.365],[-78.69,77.319],[-78.841,77.315],[-78.724,77.377],[-78.771,77.385],[-79.133,77.291],[-79.646,77.322],[-79.844,77.311],[-79.971,77.281],[-80.551,77.31],[-80.78,77.336],[-81.013,77.384],[-81.033,77.404],[-81.297,77.437],[-81.399,77.489],[-81.582,77.517],[-81.589,77.554],[-81.671,77.569],[-81.609,77.582],[-81.64,77.598],[-81.825,77.625],[-81.856,77.674],[-81.937,77.685],[-81.911,77.618],[-81.804,77.597],[-81.673,77.524],[-81.737,77.435],[-81.48,77.376],[-81.207,77.374],[-81.171,77.333],[-81.849,77.29],[-82.152,77.316],[-82.198,77.302],[-81.918,77.253],[-81.858,77.17],[-81.753,77.167],[-81.103,77.287],[-80.115,77.206],[-80.375,77.101],[-80.41,77.083],[-80.372,77.075],[-80.026,77.189],[-79.718,77.243],[-79.432,77.239],[-79.202,77.207],[-79.055,77.168],[-79.007,77.105],[-79.347,76.979],[-79.389,76.93],[-78.903,76.934],[-78.868,76.924],[-78.964,76.842],[-78.72,76.828],[-78.724,76.883],[-78.567,76.897],[-78.534,76.954],[-78.388,76.973],[-78.4,76.998],[-78.333,77.013],[-78.091,77.023],[-77.915,76.966],[-77.896,76.912],[-77.834,76.891],[-77.895,76.869],[-77.716,76.822],[-77.79,76.776],[-77.766,76.728],[-77.813,76.688],[-77.771,76.664],[-77.888,76.634],[-78.032,76.633],[-78.19,76.561],[-78.141,76.527],[-78.356,76.498],[-78.367,76.466],[-78.5,76.459],[-78.565,76.47],[-78.622,76.5],[-78.614,76.555],[-78.566,76.568],[-78.774,76.577],[-78.97,76.435],[-79.183,76.404],[-79.293,76.302],[-79.55,76.317],[-80.096,76.228],[-80.239,76.244],[-80.443,76.198],[-80.609,76.198],[-80.667,76.164],[-80.888,76.173],[-80.939,76.146],[-81.072,76.129],[-81.067,76.164],[-80.958,76.198],[-81.095,76.219],[-80.797,76.372],[-80.772,76.42],[-80.998,76.486],[-81.096,76.502],[-81.218,76.5],[-81.207,76.564],[-81.402,76.483],[-81.538,76.473],[-81.935,76.495],[-82.056,76.516],[-82.082,76.527],[-81.986,76.584],[-82.062,76.617],[-81.831,76.656],[-81.783,76.688],[-82.178,76.63],[-82.276,76.635],[-82.445,76.692],[-82.589,76.783],[-82.73,76.821],[-82.774,76.815],[-82.554,76.725],[-82.512,76.662],[-82.382,76.62],[-82.082,76.568],[-82.209,76.542],[-82.225,76.52],[-82.133,76.455],[-82.173,76.425],[-82.282,76.4],[-82.801,76.39],[-83.001,76.436],[-83.103,76.466],[-83.062,76.5],[-83.116,76.589],[-83.391,76.678],[-83.356,76.753],[-83.401,76.762],[-83.517,76.722],[-83.52,76.692],[-83.252,76.577],[-83.185,76.496],[-83.246,76.459],[-83.185,76.431],[-83.224,76.411],[-83.713,76.435],[-83.778,76.476],[-83.873,76.486],[-84.051,76.553],[-84.101,76.635],[-84.239,76.661],[-84.33,76.651],[-84.197,76.618],[-84.251,76.537],[-84.179,76.486],[-84.235,76.447],[-84.633,76.439],[-84.796,76.479],[-84.845,76.535],[-85.013,76.587],[-85.056,76.52],[-84.961,76.428],[-84.4,76.339],[-84.41,76.309],[-85.203,76.284],[-85.249,76.316],[-85.433,76.308],[-85.723,76.355],[-86.347,76.389],[-86.413,76.41],[-86.418,76.472],[-86.207,76.527],[-86.578,76.642],[-86.632,76.637],[-86.303,76.528],[-86.643,76.477],[-86.722,76.348],[-87.131,76.39],[-87.151,76.449],[-87.433,76.466],[-87.396,76.51],[-87.502,76.548],[-87.461,76.589],[-87.563,76.62],[-87.595,76.538],[-87.496,76.503],[-87.547,76.449],[-87.433,76.424],[-87.502,76.383],[-87.427,76.349],[-87.561,76.371],[-87.63,76.336],[-87.707,76.34],[-87.837,76.418],[-87.918,76.364],[-88.404,76.394],[-88.434,76.404],[-88.358,76.438],[-88.441,76.466],[-88.359,76.49],[-88.354,76.519],[-88.52,76.621],[-88.482,76.661],[-88.552,76.74],[-88.482,76.777],[-88.507,76.824],[-88.709,76.712],[-88.585,76.637],[-88.66,76.602],[-88.531,76.581],[-88.496,76.548],[-88.489,76.507],[-88.622,76.438],[-88.618,76.404],[-88.696,76.415],[-88.613,76.486],[-88.681,76.524],[-88.64,76.561],[-88.71,76.601],[-88.831,76.5],[-88.791,76.459],[-88.911,76.41],[-89.019,76.417],[-89.047,76.45],[-89.134,76.424],[-89.236,76.438],[-89.435,76.5],[-89.411,76.544],[-89.462,76.576],[-89.544,76.543],[-89.681,76.575],[-89.62,76.589],[-89.6,76.629],[-89.448,76.659],[-89.455,76.725],[-89.386,76.733],[-89.47,76.763],[-89.537,76.857],[-89.473,76.881],[-88.998,76.955],[-88.99,76.982],[-88.72,77.014],[-88.535,77.074],[-88.42,77.079],[-88.393,77.103],[-88.544,77.103],[-88.495,77.114],[-88.294,77.136],[-88.133,77.13],[-88.167,77.116],[-88.129,77.109],[-87.865,77.137],[-87.774,77.128],[-87.678,77.137],[-87.586,77.098],[-87.337,77.116],[-87.461,77.13],[-87.362,77.177],[-87.083,77.189],[-86.823,77.129],[-86.79,77.137],[-86.892,77.171],[-86.604,77.178],[-86.677,77.193],[-86.828,77.18],[-87.215,77.212],[-87.125,77.244],[-86.913,77.267],[-86.994,77.282],[-87.171,77.275],[-87.249,77.308],[-87.095,77.342],[-86.933,77.343],[-86.85,77.364],[-87.123,77.369],[-87.349,77.334],[-87.681,77.353],[-87.721,77.37],[-87.701,77.397],[-87.783,77.438],[-87.647,77.487],[-87.701,77.541],[-87.837,77.558],[-87.826,77.582],[-87.905,77.584],[-88.211,77.65],[-88.153,77.742],[-88.235,77.774],[-88.184,77.776],[-88.181,77.801],[-88.105,77.815],[-88.222,77.863],[-88.133,77.857],[-88.042,77.823],[-87.192,77.905],[-86.847,77.889],[-86.664,77.854],[-86.452,77.836],[-86.216,77.793],[-85.974,77.713],[-85.719,77.474],[-85.796,77.425],[-85.508,77.479],[-85.527,77.443],[-85.402,77.401],[-85.001,77.384],[-84.761,77.322],[-84.466,77.302],[-84.617,77.384],[-84.573,77.407],[-84.356,77.39],[-84.062,77.404],[-83.466,77.349],[-83.484,77.391],[-83.8,77.429],[-83.836,77.459],[-83.804,77.473],[-83.624,77.472],[-83.389,77.514],[-82.986,77.679],[-82.808,77.801],[-82.684,77.833],[-82.641,77.894],[-82.541,77.925],[-82.582,77.946],[-82.513,77.96],[-82.596,78.021],[-82.486,78.044],[-82.37,78.042],[-82.321,78.083],[-82.509,78.08],[-82.657,78.062],[-82.765,78.028],[-82.793,77.989],[-82.736,77.928],[-82.936,77.882],[-83.001,77.826],[-83.124,77.788],[-83.202,77.71],[-83.327,77.672],[-83.423,77.607],[-83.678,77.535],[-83.918,77.494],[-83.904,77.513],[-84.084,77.51],[-84.334,77.533],[-84.761,77.52],[-84.865,77.555],[-84.856,77.583],[-84.654,77.623],[-84.506,77.677],[-84.452,77.744],[-84.508,77.754],[-84.474,77.74],[-84.545,77.681],[-84.943,77.603],[-85.282,77.66],[-85.268,77.713],[-85.351,77.74],[-85.211,77.759],[-85.164,77.806],[-85.056,77.801],[-84.97,77.819],[-84.971,77.844],[-85.325,77.804],[-85.397,77.821],[-85.385,77.846],[-85.251,77.885],[-85.036,77.879],[-84.868,77.898],[-84.891,77.838],[-84.677,77.908],[-84.357,77.888],[-84.315,77.898],[-84.55,77.928],[-85.236,77.91],[-85.473,77.872],[-85.488,77.911],[-85.652,77.919],[-85.68,77.935],[-85.063,78.063],[-84.925,78.042],[-84.707,78.035],[-84.539,78.075],[-84.338,78.071],[-84.289,78.083],[-84.589,78.081],[-84.852,78.058],[-85.097,78.103],[-84.994,78.158],[-85.035,78.179],[-84.842,78.169],[-84.624,78.203],[-84.393,78.191],[-84.209,78.16],[-84.028,78.179],[-84.223,78.186],[-84.425,78.213],[-84.753,78.218],[-84.949,78.201],[-84.949,78.244],[-84.851,78.309],[-84.809,78.327],[-84.588,78.344],[-84.583,78.367],[-84.761,78.343],[-84.871,78.37],[-84.835,78.4],[-84.955,78.4],[-84.96,78.35],[-85.049,78.315],[-85.029,78.289],[-85.491,78.106],[-85.529,78.103],[-85.488,78.117],[-86.228,78.062],[-86.289,78.083],[-86.256,78.158],[-86.118,78.172],[-85.939,78.237],[-85.844,78.384],[-85.909,78.342],[-86.056,78.302],[-86.083,78.252],[-86.288,78.195],[-86.506,78.215],[-86.77,78.12],[-87.488,78.127],[-87.537,78.145],[-87.436,78.187],[-87.091,78.213],[-87.278,78.235],[-87.419,78.216],[-87.523,78.233],[-87.511,78.4]],[[-96.918,72.738],[-97.014,72.779],[-96.923,72.804],[-96.915,72.842],[-96.727,72.898],[-96.689,72.874],[-96.726,72.834],[-96.651,72.779],[-96.753,72.724]],[[-77.573,77.857],[-77.597,77.817],[-77.672,77.797],[-77.881,77.785],[-77.956,77.836],[-77.889,77.853],[-77.651,77.871]],[[-88.08,78.4],[-88.246,78.261],[-88.379,78.245],[-88.38,78.319],[-88.201,78.357],[-88.235,78.4]],[[-97.072,73.138],[-96.857,73.194],[-96.726,73.162],[-96.759,73.115],[-96.651,73.142],[-96.577,73.037],[-96.655,72.964],[-96.784,72.931],[-96.973,72.93],[-97.1,72.992],[-97.144,73.076]],[[-97.737,74.471],[-97.795,74.492],[-97.757,74.52],[-97.635,74.547],[-97.503,74.623],[-97.37,74.629],[-97.26,74.598],[-97.377,74.512],[-97.486,74.506],[-97.636,74.46]],[[-95.362,74.591],[-95.256,74.519],[-95.35,74.496],[-95.718,74.533],[-95.87,74.581],[-95.796,74.599],[-95.733,74.587],[-95.712,74.632],[-95.563,74.643]],[[-96.575,75.438],[-96.705,75.424],[-96.623,75.403],[-96.657,75.389],[-96.873,75.357],[-96.869,75.376],[-96.987,75.397],[-96.947,75.414],[-97.055,75.499],[-96.705,75.568],[-96.67,75.555],[-96.436,75.588],[-96.375,75.66],[-96.131,75.61],[-96.027,75.609],[-95.91,75.561],[-96.206,75.458],[-96.409,75.522],[-96.365,75.576],[-96.424,75.581],[-96.541,75.533],[-96.503,75.462]],[[-94.485,75.978],[-94.423,75.873],[-94.295,75.776],[-94.658,75.746],[-94.793,75.783],[-94.828,75.889],[-94.91,75.937],[-94.663,75.965],[-94.532,75.998]],[[-78.895,76.123],[-78.813,76.1],[-78.826,76.062],[-79.176,75.958],[-79.148,75.925],[-78.875,75.856],[-78.896,75.843],[-79.051,75.841],[-79.047,75.876],[-79.279,75.877],[-79.43,75.848],[-79.34,75.829],[-79.438,75.795],[-79.477,75.82],[-79.594,75.821],[-79.587,75.862],[-79.723,75.862],[-79.752,75.883],[-79.601,75.903],[-79.583,75.948],[-79.265,76.034],[-79.253,76.059],[-79.068,76.125]],[[-101,76.727],[-100.629,76.76],[-100.248,76.739],[-101,76.607]],[[-89.675,76.733],[-89.694,76.693],[-89.816,76.668],[-89.859,76.616],[-89.822,76.551],[-89.675,76.507],[-89.826,76.486],[-89.92,76.516],[-89.977,76.478],[-90.204,76.524],[-90.568,76.716],[-90.572,76.774],[-90.33,76.824],[-89.982,76.842],[-89.849,76.814]],[[-101,77.773],[-100.932,77.745],[-100.987,77.726]],[[-71.576,77.39],[-71.39,77.401],[-71.343,77.377],[-71.377,77.359],[-71.704,77.315],[-72.132,77.322],[-72.103,77.344],[-72.283,77.354],[-72.53,77.39],[-72.577,77.412],[-72.339,77.46],[-72.234,77.459],[-71.754,77.416],[-71.677,77.425]],[[-95.766,72.875],[-95.712,72.834],[-95.75,72.803],[-95.856,72.861]],[[-81.328,76.15],[-81.465,76.164],[-81.368,76.19],[-81.253,76.195],[-81.204,76.184]],[[-89.38,76.445],[-89.627,76.451],[-89.525,76.48]],[[-83.992,76.425],[-84.123,76.451],[-84.138,76.514],[-84.013,76.503],[-83.911,76.472]],[[-85.162,77.459],[-85.138,77.5],[-85.244,77.532],[-85.542,77.541],[-85.323,77.589],[-85.018,77.583],[-84.933,77.528],[-84.816,77.5],[-85.049,77.459]],[[-69.497,76.592],[-69.494,76.562],[-69.678,76.534],[-70.034,76.568],[-69.981,76.591],[-69.557,76.614]],[[-70.357,77.418],[-70.055,77.404],[-70.246,77.386],[-71.08,77.378],[-71.303,77.453],[-70.899,77.473]],[[-99.247,73.855],[-99.355,73.866],[-99.44,73.909],[-99.097,73.957],[-98.999,73.951],[-98.983,73.996],[-98.843,74.007],[-98.753,74.034],[-98.529,74.033],[-98.173,74.098],[-97.689,74.116],[-97.643,74.072],[-97.693,74.033],[-98.143,73.878],[-98.651,73.835],[-98.718,73.865],[-98.741,73.819],[-98.951,73.807],[-99.172,73.834],[-98.826,73.832],[-98.844,73.852]],[[-89.661,77.356],[-89.657,77.324],[-89.791,77.271],[-90.094,77.204],[-90.405,77.203],[-90.388,77.233],[-90.924,77.307],[-91.18,77.394],[-91.209,77.575],[-91.169,77.617],[-91.055,77.622],[-90.882,77.658],[-90.304,77.629],[-89.776,77.486],[-89.716,77.459],[-89.716,77.37]],[[-80.903,73.607],[-80.803,73.671],[-80.862,73.751],[-80.446,73.774],[-80.126,73.698],[-80.022,73.734],[-79.45,73.635],[-78.974,73.635],[-78.846,73.666],[-78.765,73.655],[-78.139,73.669],[-77.864,73.61],[-77.428,73.56],[-77.321,73.515],[-77.213,73.511],[-77.16,73.484],[-77.032,73.403],[-77.04,73.359],[-76.904,73.325],[-76.85,73.334],[-76.714,73.322],[-76.727,73.278],[-76.584,73.219],[-76.634,73.17],[-76.491,73.122],[-76.243,73.093],[-76.319,73.06],[-76.264,72.998],[-76.333,72.971],[-76.266,72.944],[-76.117,72.942],[-76.058,72.902],[-76.125,72.847],[-76.319,72.817],[-77.319,72.856],[-77.423,72.883],[-78.171,72.899],[-78.642,72.852],[-79.175,72.755],[-79.391,72.742],[-79.568,72.76],[-80.002,72.871],[-80.176,73.046],[-80.123,73.121],[-80.18,73.159],[-80.118,73.184],[-80.164,73.233],[-80.273,73.253],[-80.368,73.24],[-80.442,73.258],[-80.771,73.279],[-80.86,73.319],[-80.896,73.381],[-80.85,73.475],[-80.819,73.491],[-80.697,73.484],[-80.856,73.545]],[[-96.91,77.795],[-97.103,77.808],[-97.124,77.877],[-96.993,77.925],[-97.343,77.959],[-97.435,77.994],[-97.774,78.042],[-97.651,78.056],[-97.657,78.097],[-96.938,78.081],[-96.856,78.109],[-96.904,78.123],[-96.869,78.137],[-97.394,78.213],[-97.92,78.22],[-97.922,78.244],[-97.815,78.233],[-97.767,78.247],[-97.914,78.292],[-98.068,78.308],[-98.014,78.336],[-98.09,78.37],[-98.043,78.4],[-94.873,78.395],[-94.828,78.364],[-94.881,78.335],[-95.403,78.233],[-95.109,78.192],[-95.092,78.165],[-94.889,78.109],[-94.889,78.062],[-95.061,77.973],[-95.113,77.961],[-95.377,77.973],[-95.452,77.946],[-95.525,77.948],[-95.809,77.903],[-96.366,77.863],[-96.421,77.902],[-96.496,77.906],[-96.74,77.87],[-96.618,77.852],[-96.493,77.877],[-96.575,77.857],[-96.514,77.857],[-96.525,77.846],[-96.727,77.837],[-96.843,77.808],[-96.838,77.791]],[[-93.437,74.944],[-93.443,74.769],[-93.459,74.75],[-93.567,74.745],[-93.472,74.734],[-93.457,74.718],[-93.608,74.654],[-94.195,74.636],[-94.286,74.658],[-94.451,74.629],[-94.724,74.632],[-94.829,74.685],[-94.921,74.664],[-95.067,74.682],[-95.054,74.731],[-95.305,74.805],[-95.442,74.773],[-95.383,74.807],[-95.46,74.804],[-95.452,74.745],[-95.511,74.744],[-95.515,74.814],[-95.676,74.819],[-95.719,74.847],[-95.739,74.821],[-95.898,74.826],[-95.87,74.855],[-95.962,74.863],[-96.121,74.918],[-96.137,74.937],[-96.033,74.951],[-96.055,74.973],[-96.143,74.958],[-96.065,75.024],[-96.151,75.019],[-96.206,74.931],[-96.267,74.91],[-96.349,74.91],[-96.404,74.937],[-96.398,74.985],[-96.332,74.978],[-96.329,75.004],[-96.52,75.006],[-96.616,74.992],[-96.598,75.076],[-96.469,75.194],[-96.388,75.18],[-96.404,75.211],[-96.354,75.225],[-95.986,75.252],[-96.088,75.255],[-96.09,75.269],[-95.945,75.284],[-95.934,75.303],[-96.171,75.287],[-96.171,75.307],[-96.027,75.328],[-95.921,75.39],[-95.89,75.369],[-95.938,75.348],[-95.78,75.383],[-96.039,75.405],[-96.155,75.378],[-96.156,75.408],[-96.01,75.418],[-95.986,75.438],[-95.881,75.428],[-95.842,75.4],[-95.705,75.403],[-95.688,75.422],[-95.8,75.436],[-95.842,75.465],[-95.791,75.501],[-95.449,75.573],[-95.373,75.555],[-95.298,75.604],[-95.151,75.593],[-94.9,75.645],[-94.394,75.604],[-93.987,75.439],[-93.786,75.374],[-93.677,75.362],[-93.649,75.328],[-93.8,75.307],[-93.668,75.303],[-93.499,75.268],[-93.58,75.205],[-93.462,75.135],[-93.492,75.074],[-93.642,75.04],[-93.535,75.045]],[[-93.252,77.644],[-93.375,77.634],[-93.375,77.589],[-93.478,77.559],[-93.478,77.488],[-93.546,77.445],[-93.841,77.459],[-93.785,77.438],[-93.958,77.438],[-94.005,77.461],[-94.088,77.451],[-94.228,77.457],[-94.331,77.477],[-95.988,77.479],[-96.329,77.61],[-96.275,77.622],[-96.235,77.706],[-95.897,77.76],[-95.624,77.776],[-95.507,77.811],[-95.444,77.811],[-95.355,77.74],[-95.294,77.769],[-95.2,77.746],[-94.948,77.791],[-94.355,77.774],[-94.369,77.76],[-94.3,77.76],[-94.314,77.774],[-94.177,77.76],[-94.063,77.773],[-93.94,77.737],[-93.827,77.74],[-93.779,77.768],[-93.608,77.781],[-93.208,77.723],[-93.101,77.664]],[[-95.328,71.847],[-95.259,71.833],[-95.289,71.8],[-95.444,71.8],[-95.452,71.826]],[[-90.291,73.923],[-90.196,73.902],[-90.264,73.845],[-90.325,73.875],[-90.379,73.858],[-90.373,73.792],[-90.511,73.698],[-90.786,73.557],[-90.996,73.551],[-90.921,73.498],[-91.176,73.354],[-91.258,73.272],[-91.304,73.256],[-91.634,73.231],[-91.377,73.213],[-91.376,73.203],[-91.858,72.848],[-92.096,72.746],[-92.385,72.71],[-93.211,72.786],[-93.301,72.818],[-93.403,72.794],[-93.599,72.785],[-94.156,72.771],[-94.287,72.78],[-94.314,72.717],[-94.186,72.737],[-94.02,72.712],[-93.876,72.71],[-93.787,72.741],[-93.817,72.645],[-93.662,72.614],[-93.56,72.566],[-93.475,72.442],[-93.549,72.425],[-93.623,72.358],[-93.811,72.316],[-94.027,72.155],[-94.088,72.064],[-94.218,72.053],[-94.234,72.032],[-94.163,72.022],[-94.027,72.066],[-94.06,71.984],[-94.291,72.003],[-94.345,72.026],[-94.75,72.015],[-95.145,71.966],[-95.109,71.998],[-95.211,71.994],[-95.193,72.06],[-95.089,72.1],[-95.194,72.1],[-95.201,72.111],[-94.79,72.16],[-94.841,72.166],[-95.113,72.139],[-95.177,72.155],[-95.214,72.205],[-95.164,72.354],[-95.235,72.44],[-95.143,72.436],[-95.198,72.457],[-95.136,72.463],[-95.215,72.532],[-95.314,72.545],[-95.363,72.64],[-95.452,72.683],[-95.593,72.699],[-95.59,72.743],[-95.513,72.738],[-95.564,72.786],[-95.669,72.802],[-95.623,72.93],[-95.717,72.997],[-95.65,73.039],[-95.691,73.087],[-95.635,73.126],[-95.513,73.134],[-95.582,73.162],[-95.561,73.238],[-95.65,73.334],[-95.602,73.389],[-95.685,73.463],[-95.636,73.528],[-95.705,73.56],[-95.643,73.567],[-95.633,73.595],[-95.54,73.581],[-95.642,73.63],[-95.725,73.642],[-95.685,73.668],[-95.719,73.691],[-95.656,73.704],[-95.662,73.731],[-95.412,73.776],[-95.354,73.752],[-95.308,73.768],[-95.246,73.76],[-95.021,73.671],[-94.804,73.649],[-94.622,73.656],[-94.685,73.685],[-94.84,73.692],[-94.91,73.71],[-95.074,73.778],[-95.116,73.814],[-94.958,73.841],[-95.048,73.861],[-95.155,73.827],[-95.299,73.88],[-95.293,73.992],[-95.249,74.01],[-94.859,74.057],[-94.721,74.101],[-94.462,74.098],[-94.374,74.132],[-93.919,74.14],[-93.757,74.077],[-93.73,74.161],[-93.668,74.173],[-93.273,74.178],[-93.018,74.142],[-92.8,74.132],[-92.747,74.085],[-92.643,74.103],[-92.43,74.062],[-92.271,73.992],[-92.334,73.943],[-92.131,73.951],[-92.107,73.992],[-91.815,74.029],[-91.776,74.017],[-91.572,74.033],[-90.994,74.006],[-90.35,73.916],[-90.333,73.93]],[[-101,78.4],[-99.76,78.4],[-99.77,78.294],[-99.534,78.288],[-99.433,78.213],[-99.296,78.186],[-99.045,78.082],[-98.946,78.069],[-98.97,78.004],[-99.104,77.966],[-99.018,77.887],[-99.182,77.844],[-99.797,77.819],[-99.939,77.783],[-100.111,77.815],[-100.28,77.819],[-100.61,77.864],[-100.616,77.901],[-100.831,78.015],[-100.828,78.055],[-100.763,78.062],[-100.762,78.083],[-101,78.137]]]"),Hi=720,zr=55,xf=9;function D_(){const n=new Path2D;for(const t of vm){n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath()}return n}class I_{ranges=new Float32Array(Hi);profile=new Float32Array(Hi);lastRun=-1e6;update(t){if(t.distance-this.lastRun<420)return!1;this.lastRun=t.distance,this.ranges.fill(zr);const e=60*Math.cos(t.latitude*Ve);for(const i of vm){let s=i[i.length-1],o=(s[0]-t.longitude)*e,r=(s[1]-t.latitude)*60;for(const a of i){const l=o,c=r;if(o=(a[0]-t.longitude)*e,r=(a[1]-t.latitude)*60,Math.abs(o)>zr||Math.abs(r)>zr)continue;const h=Math.hypot(o-l,r-c);if(h>70)continue;const u=Math.max(1,Math.ceil(200*h/Math.max(1,Math.hypot(o,r))));for(let f=0;f<u;f++){const d=o+(l-o)*f/u,p=r+(c-r)*f/u,g=(Math.round(Math.atan2(d,p)*Hi/(2*Math.PI))+Hi)%Hi;this.ranges[g]=Math.min(this.ranges[g],Math.hypot(d,p))}}}for(let i=0;i<Hi;i++){let s=zr;for(let o=-xf;o<=xf;o++)s=Math.min(s,this.ranges[(i+o+Hi)%Hi]+o*o*.48);this.profile[i]=s}return!0}height(t){const e=(1.25-t)%1*Hi,i=this.profile[Math.round(e)%Hi];return Math.min(1.65,(zr-i)*.22/Math.max(5,i))}}function N_(){const n=new $e,t=4337441,e=2499363,i=14009767;for(let o=-14;o<=14;o++){const r=.65*(o/14)**4,a=3.66*Math.sqrt(1-(o/14.52)**4);n.box(e,[o,.98+r,0],[1.04,4.76,2*a]),n.box(15127724,[o,2.42+r,0],[1.05,.74,2*a+.13])}n.beam(t,[11.1,3.15,0],[24.3,6.44,0],.184);for(const[o,r,a]of[[-9.7,20,3.84],[-1.5,29,6.27],[8.9,26,5.61]]){n.beam(t,[o,2.9,0],[o,r,0],.199),n.beam(e,[o,r-1,0],[o+9,6,0],.058);for(const l of[-1,1])n.beam(e,[o,r*.64,0],[o-1.9,3,l*3.5],.066);for(const[l,c,h]of[[.49,1,.29],[.742,.82,.246],[.913,.55,.155]]){const u=l*r,f=a*c;n.beam(t,[o+.23,u,-f],[o+.23,u,f],.115);const d=new Fn(f*2,h*r,8,6);d.rotateY(Math.PI/2);const p=d.attributes.position;for(let g=0;g<p.count;g++){const m=.5-p.getY(g)/(h*r),x=p.getZ(g)/f;p.setXYZ(g,Math.sin(m*Math.PI)*f*.219,p.getY(g)+.47*(1-x*x)*m,x*f*(1+m*.18))}d.computeVertexNormals(),n.add(d,i,[o+.23,u-h*r*.5,0],[1,1,1]),d.dispose()}}for(const[o,r,a,l]of[[9,23.1,23.5,7],[9,17.5,19.8,7.8],[-9.7,14.5,-17,-7.3]]){const c=new me;c.setAttribute("position",new Xt([o,r,0,a,6.43,0,a-l,5.1,1.7],3)),c.computeVertexNormals(),n.add(c,i,[0,0,0],[1,1,1]),c.dispose()}const s=n.build();return s.material.side=tn,s.material.transparent=!0,s.castShadow=s.receiveShadow=!1,s}const bl=11,Cn=new xe,U_=new St(15921631),dh=new St(2105122);function k_(){const n=new me;return n.setAttribute("position",new Xt([.052,0,0,-.067,0,0,-.03,.012,.122,.041,.01,.079,-.081,.024,.209],3)),n.setIndex([0,1,2,0,2,3,2,4,3]),n.computeVertexNormals(),n}class F_ extends se{consort=N_();bodies=new Jn(new Te(1,8,5),new ic,bl*3);wings=new Jn(k_(),new ic({color:dh,side:tn}),bl*2);constructor(){super(),this.bodies.frustumCulled=this.wings.frustumCulled=!1,this.add(this.consort,this.bodies,this.wings);for(let t=0;t<bl;t++)this.bodies.setColorAt(t*3,dh),this.bodies.setColorAt(t*3+1,U_),this.bodies.setColorAt(t*3+2,dh)}update(t,e){const i=this.consort,s=Math.hypot(t.consortLead,t.consortBeam),o=(t.squadronCourse-t.heading)*Ve,r=o+Math.atan2(t.consortBeam,t.consortLead),a=224,l=1-sn(t.mist,.18,.63);i.material.opacity=l*(1-sn(s,560,2420)),i.visible=i.material.opacity>.012&&t.track.direction===1&&!t.track.moored,i.visible&&(i.position.set(a*Math.cos(r),Ui-.19+.089*Math.sin(e*1.24),a*Math.sin(r)),i.rotation.set(.044*Math.sin(e*.82)-.041,-o,.017*Math.sin(e*.92)),i.scale.setScalar(a/s));const c=Math.floor((e+11)/97),h=(e+11)%97-13,u=Math.abs(h)<12.8&&t.snow<.24&&t.mist<.64;if(this.wings.visible=this.bodies.visible=u,!u)return;const f=c%2===0?1:-1;for(let d=0;d<bl;d++){const p=e*(42+.37*d)+d*36.8,g=Math.sin(h*.7+d*2.4),m=-h*17.4+d*1.93+3.45*Math.sin(d*9),x=f*(15.4+.19*h*h+3.6*Math.sin(d*1.7)+.4*d+g*1.52),v=Ui+2.36+t.swell*.44+.61*g+.49*Math.sin(d*6.8+h*1.2);Cn.rotation.set(0,Math.PI,0),Cn.scale.set(.109,.055,.046),Cn.position.set(m,v,x),Cn.updateMatrix(),this.bodies.setMatrixAt(d*3,Cn.matrix),Cn.position.y-=.027,Cn.scale.set(.084,.035,.043),Cn.updateMatrix(),this.bodies.setMatrixAt(d*3+1,Cn.matrix),Cn.position.set(m-.077,v+.028,x),Cn.scale.set(.045,.043,.043),Cn.updateMatrix(),this.bodies.setMatrixAt(d*3+2,Cn.matrix),Cn.scale.setScalar(1),Cn.position.set(m,v+.011,x);const y=Math.sin(p)*(Math.sin(e*2.78+d)>-.64?.99:.086)+.21;for(let M=0;M<2;M++)Cn.rotation.set((M?Math.PI-y:y)+g*.27,Math.PI,0),Cn.updateMatrix(),this.wings.setMatrixAt(d*2+M,Cn.matrix)}this.wings.instanceMatrix.needsUpdate=this.bodies.instanceMatrix.needsUpdate=!0}}const O_=`
varying vec3 direction;
${Ec}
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
}`,si=1152;function B_(){const n=on(932),t=[],e=[],i=[],s=new Float32Array(si);for(let c=0;c<7;c++){const h=64>>c,u=Array.from({length:si/h},()=>n()-.35);for(let f=0;f<si;f++){const d=Math.floor(f/h);s[f]+=Xe.lerp(u[d],u[(d+1)%u.length],f/h-d)*h**.69*2.46}}const o=new St(14478064),r=new St(2372929),a=new St;for(let c=0;c<22;c++)for(let h=0;h<si;h++){const u=c/21,f=h*Math.PI*2/si,d=1+.18*Math.sin(h*.031)+.13*Math.sin(h*.089),p=263+125*u+Math.sin(f*7)*20+n()*3,g=(Math.max(0,s[h])*.82+18*d)*Math.pow(u,.73)+n()*2.75-2.9;t.push(p*Math.sin(f),g+Ui,p*Math.cos(f));const m=g+3.8*Math.sin(h*.62)-3.1*Math.sin(h*.2+u*4);if(a.copy(r).lerp(o,sn(m+n()*3,6,18)),e.push(a.r,a.g,a.b),c>0){const x=c*si+h,v=c*si+(h+1)%si;i.push(x-si,x,v,v,v-si,x-si)}}const l=new me;return l.setAttribute("position",new Xt(t,3)),l.setAttribute("color",new Xt(e,3)),l.setIndex(i),l.computeVertexNormals(),new ye(l,new ic({vertexColors:!0,side:tn,flatShading:!0}))}const Qr=94,jr=8;function z_(n){const t=on(89),e=new se,i=new ic({vertexColors:!0,side:tn,flatShading:!0});i.onBeforeCompile=a=>{a.uniforms.waves={value:n.spectrum},a.vertexShader="attribute vec3 floe; uniform vec4 waves["+n.spectrum.length+`];
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 origin=(modelMatrix*vec4(floe.x,0.,floe.y,1.)).xz;
      for(int i=0;i<${n.spectrum.length};i++){
        vec4 w=waves[i];
        float phase=dot(w.xy,origin)+w.z;
        float heave=w.w*exp(-length(w.xy)*floe.z*.65);
        transformed.y+=heave*(sin(phase)+cos(phase)*dot(w.xy,position.xz-floe.xy));
      }`),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=vViewPosition;
      vec3 face=normalize(cross(dFdx(p),dFdy(p)));
      diffuseColor.rgb*=mix(vec3(.86,.95,1.),vec3(1.),abs(dot(face,viewMatrix[1].xyz)));
    `)};const s=[1598584,3769758,8503759,12377828,14610673,15398906,16121087].map(a=>new St(a)),o=s.length,r=new St;for(let a=0;a<jr*2;a++){const l=a%2===0?1:-1,c=[],h=[],u=[],f=[],d=[];for(let m=0;m<47;m++){const x=m===0,v=x?11+t()*14:.17+t()**2.65*6.5,y=(t()-.5)*(Qr-2*v),M=l*((x?52:6.5)+v+t()**1.65*157);if(d.some(z=>Math.hypot(y-z.x,M-z.z)<(v+z.r)*.93))continue;d.push({x:y,z:M,r:v});const b=x&&t()>.42,T=x?v*(b?.31+t()*.28:.49+t()*.61):.092+v*(.046+t()*.081),_=x?60:13,w=c.length/3,P=t()*6.283,R=.47+t()*.39,D=.3+t()*.36,U=b?[1.065,1.012,.974,.95,.931,.84,.044]:x?[1.1,1.03,1,.914,.72,.51,.043]:[1.08,1.03,1,.92,.85,.68,.043];for(let z=0;z<_;z++){const L=z/_*Math.PI*2,O=Math.sin(L+P),X=Math.cos(L+P),B=Math.max(0,1-Math.abs(O-D)/.107)+Math.max(0,1-Math.abs(O+.32)/.072),tt=.92+.09*Math.sin(L*3+P)+.055*Math.cos(L*7)-.17*B+t()*.08,Y=b?.59:.91,Q=Math.sign(O)*Math.abs(O)**Y*v*tt,it=Math.sign(X)*Math.abs(X)**Y*v*tt*R,At=b?.87+.103*O+.044*Math.sin(L*5+P):.61+.19*Math.sin(L+P)+.108*Math.sin(4*L+P)+.086*Math.cos(7*L),Dt=T*(x?At+t()*.054-.16*B:.76+t()*.21),q=b?.962:x?.805:.94,rt=[-Math.max(1.3,T),-.098,.045,Dt*.35,Dt*.89,Dt,T*q];for(let gt=0;gt<o;gt++){const Lt=U[gt],Mt=gt>3&&x?Math.sin(P)*(1-Lt)*v*.22:0;if(c.push(y+Q*Lt+Mt,Ui+rt[gt],M+it*Lt),f.push(y,M,v),r.copy(s[gt]).multiplyScalar(.86+.17*t()),x&&gt>=2&&gt<6&&r.lerp(s[1],B*.63),h.push(r.r,r.g,r.b),gt===0)continue;const Nt=w+z*o+gt,we=w+(z+1)%_*o+gt;u.push(Nt-1,we-1,Nt,Nt,we-1,we)}z>=2&&u.push(w+o-1,w+z*o-1,w+(z+1)*o-1)}}const p=new me;p.setAttribute("position",new Xt(c,3)),p.setAttribute("color",new Xt(h,3)),p.setAttribute("floe",new Xt(f,3)),p.setIndex(u),p.computeVertexNormals();const g=new ye(p,i);e.add(g)}return e}function H_(n){const t=on(77),e=new me,i=new Float32Array(6900*3);for(let o=0;o<i.length;o++)i[o]=t();e.setAttribute("position",new en(i,3));const s=new Np(e,new Ln({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds,snow;
      uniform vec2 windTo;
      varying float opacity;
      void main(){
        vec3 seed=position;
        float t=seconds*(.78+.3*seed.x);
        vec3 drift=vec3(windTo.x*5.,-1.72,windTo.y*5.);
        vec3 p=fract(seed+drift*t/64.)*64.-32.+cameraPosition;
        p.x+=sin(3.*t+seed.z*86.)*.25;
        vec4 view=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(42./max(.01,-view.z),1.,5.);
        opacity=snow*(.4+seed.y*.48)*smoothstep(-2.5,-1.,p.y)*(1.-smoothstep(16.,31.,distance(cameraPosition,p)));
      }`,fragmentShader:"varying float opacity; void main(){gl_FragColor=vec4(.93,.967,1.,opacity*(1.-smoothstep(.1,.49,length(gl_PointCoord-.5))));}"}));return s.frustumCulled=!1,s}class G_{root=new se;sun=new Q2(16773583,2.25);fill=new Qp(14938879,11905690,1.65);fog=new Qu(12637405,.0037);offing=new F_;floes;coast=B_();shore=new I_;relief=this.coast.geometry.attributes.position.clone();sky;snowfall;water;uniforms={daylight:{value:1},seconds:{value:0},cloudCover:{value:0},mist:{value:0},snow:{value:0},windTo:{value:new ot(1,0)},sun:{value:new A},grain:{value:new ws}};run=0;constructor(){const t=on(180),e=new Uint8Array(256*256*4);for(let s=0;s<e.length;s++)e[s]=t()*256;const i=new ws(e,256,256);i.wrapS=i.wrapT=wo,i.magFilter=i.minFilter=vn,i.needsUpdate=!0,this.uniforms.grain.value=i,this.sky=new ye(new Te(1600,32,24),new Ln({uniforms:this.uniforms,side:Xn,depthWrite:!1,vertexShader:"varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:O_})),this.sky.renderOrder=-2,this.water=new L_(this.uniforms),this.floes=z_(this.water),this.snowfall=H_(this.uniforms),this.root.add(this.sky,this.water,this.coast,this.floes,this.snowfall,this.offing),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-30,right:30,bottom:-26,top:26,near:1,far:130}),this.sun.shadow.normalBias=.016,this.sun.shadow.bias=-15e-5,this.sun.target.position.set(0,8,0)}update(t,e){const i=this.uniforms,s=sn(e.elevation,-.108,.545)**.65,o=t*e.speed*1852/3600;this.run+=o,i.seconds.value+=t,i.daylight.value=s,i.cloudCover.value=e.cloud,i.mist.value=e.mist,i.snow.value=e.snow,i.windTo.value.set(Math.cos(e.apparentAngle),Math.sin(e.apparentAngle));const r=Math.cos(e.elevation);if(i.sun.value.set(r*Math.cos(e.sunlightAngle),Math.sin(e.elevation),r*Math.sin(e.sunlightAngle)),this.water.update(t,o,e),!this.root.visible){this.sun.position.set(12,45,19),this.sun.intensity=1.86,this.sun.color.set(16773340),this.fill.intensity=2.16;return}if(this.snowfall.visible=this.water.visible&&e.snow>.025,this.sun.position.copy(i.sun.value).multiplyScalar(55).add(this.sun.target.position),this.sun.intensity=(.42+s*2.74)*(1-e.cloud*.49)*(1-.72*e.mist)*sn(e.elevation,-.06,.05),this.fill.intensity=.78+s*.96+e.mist*.34,this.sun.color.setRGB(1,.49+.42*s,.26+.51*s),this.fog.color.setRGB(.13+.475*s,.168+.533*s,.235+.545*s),this.fog.density=.0022+e.mist**2*.0135+e.snow*.001,this.offing.update(e,i.seconds.value),this.coast.rotation.y=e.heading*Ve,this.shore.update(e)){const a=this.coast.geometry.attributes.position;for(let l=0;l<si;l++){const c=this.shore.height(l/si);for(let h=l;h<a.count;h+=si)a.setY(h,Ui-1.18+(this.relief.getY(h)-Ui)*c)}a.needsUpdate=!0,this.coast.geometry.computeVertexNormals()}for(let a=0;a<jr*2;a++){const l=this.floes.children[a],c=a>>1,h=a%2===0?1:-1,u=Xe.euclideanModulo(c*Qr-this.run+Qr*jr/2,Qr*jr)-Qr*jr/2,f=sn(Math.abs(u),225,365),d=1.1+.85*Math.sin(i.seconds.value*.066+a*2.53);l.position.set(u,0,h*(d+(1-e.ice)**2*(a%5===1?89:350)+f*315)),l.visible=f<.999&&(e.ice>.005||a%5===1)}}}const Hr=new A;function gi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Hr.copy(t),Hr[i]=0,Hr.normalize();const c=.5*r/(r+a),h=1-Hr.angleTo(n)/l;return Math.sign(Hr[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Ji extends nn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new A,c=new A,h=new A(t,e,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,g=new A,m=.5/r;for(let x=0,v=0;x<u.length;x+=3,v+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*o,u[x+1]=h.y*Math.sign(l.y)+c.y*o,u[x+2]=h.z*Math.sign(l.z)+c.z*o,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/p)){case 0:g.set(1,0,0),d[v+0]=gi(g,c,"z","y",o,i),d[v+1]=1-gi(g,c,"y","z",o,e);break;case 1:g.set(-1,0,0),d[v+0]=1-gi(g,c,"z","y",o,i),d[v+1]=1-gi(g,c,"y","z",o,e);break;case 2:g.set(0,1,0),d[v+0]=1-gi(g,c,"x","z",o,t),d[v+1]=gi(g,c,"z","x",o,i);break;case 3:g.set(0,-1,0),d[v+0]=1-gi(g,c,"x","z",o,t),d[v+1]=1-gi(g,c,"z","x",o,i);break;case 4:g.set(0,0,1),d[v+0]=1-gi(g,c,"x","y",o,t),d[v+1]=1-gi(g,c,"y","x",o,e);break;case 5:g.set(0,0,-1),d[v+0]=gi(g,c,"x","y",o,t),d[v+1]=1-gi(g,c,"y","x",o,e);break}}static fromJSON(t){return new Ji(t.width,t.height,t.depth,t.segments,t.radius)}}const _m=`
uniform vec4 spectrum[${Ni.length}];
uniform float axisHeight, innerRadius, seaLevel, storm;
float waveAt(vec2 at,out vec2 slope){
  float h=0.;
  slope=vec2(0.);
  for(int i=0;i<${Ni.length};++i){
    vec4 w=spectrum[i];
    float a=dot(w.xy,at)+w.z;
    float s=sin(a);
    h+=w.w*(s+0.18*(s*s-0.5));
    slope+=w.xy*w.w*cos(a)*(1.+0.36*s);
  }
  return h;
}`,V_=`
${_m}
varying vec3 p;
varying vec2 slope;
varying float swell, surface, wallDistance;
void main(){
  vec2 at=position.xz*vec2(28.9,14.5);
  float h=waveAt(at,slope);
  // Solve for the moving contact line against the inner wall. Both the
  // surface and the submerged faces use this same parameterization.
  float rim=pow(abs(position.z),5.);
  float radius=innerRadius-0.57*smoothstep(25.,29.,at.x);
  h*=1.-0.45*rim;
  float head=axisHeight-seaLevel-h;
  float z=position.z*sqrt(max(0.,radius*radius-head*head));
  float bed=axisHeight-sqrt(max(0.,radius*radius-z*z));
  surface=normal.y;
  float y=mix(bed,seaLevel+h,position.y*.5+.5);
  float end=pow(abs(position.x),9.);
  float radial=length(vec2(axisHeight-y,z));
  float shoulder=1.07+4.66*sqrt(clamp((20.56-radial)/7.66,0.,1.));
  float heel=1.9-1.91*smoothstep(18.4,21.16,radial);
  float x=at.x+end*mix(-heel,shoulder,step(0.,at.x));
  wallDistance=min(30.*(1.-abs(position.x)),14.*(1.-abs(position.z)));
  y+=.075*exp(-wallDistance*5.);
  p=vec3(x,y,z);
  swell=h;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,W_=`
${Ec}
uniform float storm, flash;
uniform sampler2D waterline;
uniform mat4 worldToHull;
uniform samplerCube room;
varying vec3 p;
varying vec2 slope;
varying float swell, surface, wallDistance;
void main(){
  vec3 local=(worldToHull*vec4(p,1.)).xyz;
  float beam=texture2D(waterline,vec2((local.x+17.5)/35.,.5)).r*5.;
  float edge=abs(local.z)-beam;
  if(abs(local.x)<17.5 && edge<-.24)discard;
  vec2 uv=p.xz+vec2(seconds*(.75+storm*1.65),0.);
  float height=clamp(.5+swell/(.75+storm*2.8),0.,1.);
  vec2 chop=vec2(0.);
  vec2 ripple=uv*vec2(2.8,1.6);
  float w=.52;
  for(int i=0;i<4;i++){
    chop+=(texture2D(grain,(ripple+seconds*.63)/256.).rg-.5)*w;
    ripple=mat2(1.74,1.32,-1.32,1.74)*ripple;
    w*=.59;
  }
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y)+vec3(chop.x,0.,chop.y)*(.54+storm*.93));
  vec3 v=normalize(cameraPosition-p);
  vec3 r=reflect(-v,n);
  float reflectance=.027+.85*pow(1.-clamp(dot(n,v),0.,1.),4.);
  float shade=smoothstep(.12,4.,edge+.55)*(1.-smoothstep(15.,19.,abs(local.x)))+smoothstep(15.,19.,abs(local.x));
  vec3 deep=mix(vec3(.003,.047,.072),vec3(.002,.017,.032),storm);
  vec3 shallow=mix(vec3(.027,.31,.32),vec3(.024,.16,.19),storm);
  vec3 colour=mix(deep,shallow,height*height*.89);
  vec3 sky=mix(textureCube(room,r,1.).rgb*.58+vec3(.054,.12,.16),vec3(.088,.16,.23)+.25*r.y+flash,storm);
  colour=mix(colour,sky,reflectance*.8)*(.36+.64*shade);
  vec3 light=normalize(vec3(-.7,.54,-.65));
  float glint=pow(max(0.,dot(light,r)),145.);
  colour+=glint*mix(vec3(1.8,1.33,.72),vec3(.62,.94,1.13),storm);
  float run=17.-local.x;
  float trail=smoothstep(0.,2.,run)*(1.-smoothstep(27.,44.,run))*(1.-smoothstep(.3,2.8,abs(abs(local.z)-sqrt(max(0.,run))*1.9)));
  float hull=(1.-smoothstep(0.,2.1,abs(edge)))*(1.-smoothstep(16.,18.,abs(local.x)));
  float wake=max(hull,trail*.87);
  float froth=field(uv*vec2(1.45,2.65)+chop*1.6);
  float crest=smoothstep(.64,.94,height+.26*length(slope))*storm;
  float foam=smoothstep(.61,.99,froth+.31*wake+.28*crest)*(.24+.76*min(1.,wake+crest+storm*.35));
  foam*=.64+.36*noise2(vec2(uv.x*8.+seconds,uv.y*13.));
  float lip=1.-smoothstep(.08,.49,abs(edge));
  foam=max(foam,lip*hull*.67);
  if(surface<.5){
    float down=max(0.,swell+${Ui.toFixed(3)}-p.y);
    colour=mix(deep,shallow,(.16+froth*.48)*exp(-.52*down));
    foam*=exp(-down*2.8);
  }
  colour=mix(colour,vec3(.77,.91,.94)*(.85+flash*.3),foam);
  colour+=vec3(.25,.42,.43)*exp(-wallDistance*8.)*(.26+froth)*max(0.,surface);
  gl_FragColor=vec4(colour+vec3(.15,.24,.33)*flash,1.);
}`,X_=`
${Ec}
uniform float flash;
varying vec3 p;
void main(){
  vec2 uv=vec2(p.x+.36*p.z+seconds*1.1,p.y)*vec2(.064,.15);
  float clouds=field(uv+field(uv*.81+seconds*.015)*1.52);
  clouds+=.21*(field(uv*3.84+.05*seconds)-.5);
  float stormBank=smoothstep(.32,.78,clouds);
  float haze=exp(-abs(p.y-2.)*.084);
  vec3 colour=mix(vec3(.046,.087,.137),vec3(.005,.012,.026),stormBank);
  colour+=vec3(.21,.31,.36)*haze*(1.-.69*stormBank);
  float glow=exp(-.005*dot(p.xy-vec2(10.,16.),p.xy-vec2(10.,16.)));
  colour+=vec3(.58,.78,1.)*(.13+flash)*glow*(1.-.85*stormBank);
  float fade=1.-smoothstep(28.5,36.,abs(p.x));
  gl_FragColor=vec4(colour,fade*(.955+.045*haze));
}`;function q_(){const n=on(1936),t=new Float32Array(6*2250);for(let i=0;i<t.length;i+=6){const s=n()*56-28,o=n()*36,r=n()*40-20;t.set([s,o,r,s,o,r],i)}const e=new me;return e.setAttribute("position",new en(t,3)),e}const Y_=`
uniform float seconds;
varying vec3 p;
varying float alpha;
void main(){
  float t=mod(position.y-seconds*(18.+.22*position.z),36.);
  float end=mod(float(gl_VertexID),2.);
  float y=t-2.5-end*1.01;
  p=vec3(mod(position.x+y*.48,56.)-28.,y,position.z);
  alpha=(.074+end*.255)*(.5+.5*fract(position.x*7.38));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;function $_(n){const t=on(1848),e=new Float32Array(1550*3);for(let o=0;o<e.length;o++)e[o]=t();const i=new me;i.setAttribute("position",new en(e,3));const s=new Np(i,new Ln({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
    ${_m}
    uniform float seconds;
    uniform mat4 worldToHull;
    uniform sampler2D waterline;
    varying float alpha;
    void main(){
      float side=sign(position.z-.5);
      float scatter=abs(2.*position.z-1.);
      float age=fract(position.x+seconds*(.88+position.y*.65));
      float bow=16.9-position.y*position.y*6.;
      float beam=texture2D(waterline,vec2((bow+17.5)/35.,.5)).r*5.;
      vec2 origin=vec2(bow,side*(beam+.16+scatter*.68));
      vec2 slope;
      float h=waveAt(origin,slope);
      float air=4.*age*(1.-age);
      float impact=smoothstep(-1.1,1.5,(worldToHull*vec4(origin.x,seaLevel+h,origin.y,1.)).y-seaLevel+1.2*slope.x);
      vec3 p=vec3(origin.x-age*(3.+position.y*4.5),seaLevel+h+air*(.42+3.25*scatter*impact)-age*.76,origin.y+side*age*(1.+3.65*scatter));
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(projectionMatrix[1][1]*180./-view.z,1.3,6.)*(.36+.83*fract(position.y*43.));
      alpha=(.12+.61*impact)*air*(.94-.45*scatter);
    }`,fragmentShader:`varying float alpha;
    void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.7,.89,1.,alpha*(1.-smoothstep(.06,.49,r)));}`}));return s.frustumCulled=!1,s}class Z_{root=new se;weather=new se;clock={value:0};storm={value:0};flash={value:0};spectrum=Ni.map(()=>new Je);heave=0;pitch=0;roll=0;constructor(t,e,i,s,o){const r={seconds:this.clock,storm:this.storm,flash:this.flash,spectrum:{value:this.spectrum},waterline:{value:s.waterline},grain:{value:s.grain},worldToHull:{value:s.worldToHull},seaLevel:{value:Ui},axisHeight:{value:e},innerRadius:{value:i},room:{value:o}},a=new ye(new nn(2,2,2,236,1,108),new Ln({uniforms:r,vertexShader:V_,fragmentShader:W_}));a.frustumCulled=!1;const l=new ye(t,new Ln({uniforms:r,side:Xn,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:X_}));l.renderOrder=-4;const c=new As(q_(),new Ln({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:Y_,fragmentShader:`varying vec3 p;varying float alpha;uniform float axisHeight,innerRadius;
        void main(){float d=length(p.yz-vec2(axisHeight,0.));gl_FragColor=vec4(.68,.85,.99,alpha*(1.-smoothstep(innerRadius-3.,innerRadius,d)));}`}));this.weather.add(l,c,$_(r)),this.root.add(a,this.weather)}update(t,e){const i=this.clock.value+=t;this.weather.visible=e,this.storm.value=e?1:0;const s=i%13.7-6.4;this.flash.value=e?Math.exp(-s*s*12):0,this.heave=this.pitch=this.roll=0;for(let o=0;o<Ni.length;o++){const{k:r,angle:a,omega:l,amplitude:c}=Ni[o],h=-r*Math.cos(a),u=r*Math.sin(a),f=o*4.32-l*i,d=c*(e?3.18:.49);this.spectrum[o].set(h,u,f,d);const p=d*Math.exp(-Math.abs(h)*5.3-Math.abs(u)*1.7);this.heave+=Math.sin(f)*p,this.pitch+=Math.cos(f)*h*p,this.roll-=Math.cos(f)*u*p*1.56}e&&(this.roll+=.089)}get stormy(){return this.weather.visible}illuminate(t,e){t.position.set(-33,43,24),t.color.set(this.weather.visible?11720959:16770749),t.intensity=(this.weather.visible?1.62:2.38)+this.flash.value*2.1,e.intensity=this.weather.visible?.69:1.05}}const Qn=-17.2,ts=12683843,ac=5448725,vf=2428940;function K_(){const n=on(1714);return En(1024,384,t=>{const e=t.createImageData(1024,384);for(let i=0;i<384;i++)for(let s=0;s<1024;s++){const o=(i*1024+s)*4,r=23*Math.sin(.052*i+.004*s)*Math.exp(-((s-369)**2)/42e3),a=i+.018*s+r+4.3*Math.sin(.013*s+i*.05)+.8*Math.cos(.061*s+.13*i),l=13*Math.sin(a*.81)+7*Math.cos(a*1.51)+6*Math.sin(a*4.37+n()),c=15*Math.sin(a*.21)+8*Math.cos(a*.068)+l+n()*13;e.data[o]=164+c,e.data[o+1]=103+c*.8,e.data[o+2]=66+c*.53,e.data[o+3]=255}t.putImageData(e,0,0);for(let i=0;i<3500;i++){const s=n()*1700-690,o=n()*410-15,r=20+n()*700;t.strokeStyle=n()<.49?"#390f0473":"#ebc99459",t.lineWidth=.28+n()**5*2,t.beginPath();for(let a=0;a<=r;a+=10){const l=s+a;t.lineTo(l,o+3*Math.sin(l*.027+o*.08)+6*Math.cos(l*.012-o*.039)+12*Math.sin(o*.05)*Math.exp(-((l-589)**2)/3e4)+n()*.51)}t.stroke()}})}function J_(){return new Gt({color:14132304,roughness:.28,metalness:.48})}function Ne(n,t,e,i){const s=new ye(t,e);return s.position.set(...i),n.add(s),s}function lc(n,t,e,i){const s=e.map(([o,r])=>new ot(o,r));return Ne(n,new Mc(s,80),t,i)}function Q_(){const n=on(109);return En(512,512,t=>{t.fillStyle="#c0b7aa",t.fillRect(0,0,512,512);for(let e=0;e<6e4;e++)t.fillStyle=e%2?"#f6e7c346":"#381a1471",t.fillRect(512*n(),512*n(),1+n()*2,1+n())})}function j_(){const n=new Fn(65,78,156,172),t=n.attributes.position,e=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){const s=t.getX(i),o=t.getY(i),r=Math.abs(Math.sin(Math.PI*(s/12+o/13))),a=Math.abs(Math.sin(Math.PI*(s/12-o/13))),l=Math.pow(r*a,.4),c=Math.min(r,a),h=Math.exp(-5*(r*r+a*a)),u=5.6*(s/32.5)**4*Math.max(0,o/39)**4;t.setXYZ(i,s,o-u,4.5*(s/32.5)**2+3.18*l-1.6*h+.16*Math.sin(5*s+2*o)*(1-c)**4);const f=.21+.76*l+.22*c-.16*h;e.fill(f,i*3,i*3+3)}return n.setAttribute("color",new en(e,3)),n.computeVertexNormals(),n}function tM(n){const t=new se,e=new Gt({color:7677724,roughness:.47,map:n,bumpMap:n,bumpScale:.075}),i=n.clone();i.repeat.set(4,5),e.bumpMap=i,e.bumpScale=.14;const s=e.clone();s.vertexColors=!0,Ne(t,new Ji(73,86,12,5,6),e,[0,0,-5.9]),Ne(t,j_(),s,[0,0,1.1]);const o=new $e;for(let a=-5;a<=5;a++)for(let l=-5;l<=5;l++){if((l+a)%2)continue;const c=l*6,h=a*6.5;o.oval(4659219,[c,h,4.5*(c/32.5)**2+1.25],[1.05,1.05,.72])}for(const a of[-1,1]){const l=Ne(t,new Ji(10,71,22,4,4.9),e,[a*35,-1,8]);l.rotation.x=-.1;for(let c=-12;c<=12;c++)o.oval(ts,[a*35,c*2.55,18.96-c*.255],[.67,.67,.64]);Ne(t,new Ji(14,16,52,4,6),e,[a*36,-29,25]),o.box(ac,[a*36,-55,39],[6,43,6])}const r=new Ua([new A(-34,29,7),new A(-30,36,5),new A(-18,40,3),new A(0,41,2),new A(18,40,3),new A(30,36,5),new A(34,29,7)]);Ne(t,new wr(r,48,4,14),e,[0,0,0]);for(let a=0;a<=31;a++){const l=r.getPointAt(a/31);o.oval(ts,[l.x,l.y,l.z+3.94],[.63,.63,.61])}return Ne(t,new Ji(75,15,59,4,6),e,[0,-43,24]),t.add(o.build()),t.position.set(49,-9,-114),t.rotation.y=-.35,t.rotation.x=-.096,t}const _f=[5582877,7612187,1586221,9913895,2434868,4601630,5251874,8541241,2110776,3682591];function eM(){const n=new se,t=new $e,e=on(1884);t.box(2166282,[0,56,-255],[660,348,9]),t.box(2560777,[0,-106,-30],[700,9,566]),t.box(3742736,[0,212,-30],[700,12,566]);for(const l of[-1,1]){t.box(3874841,[l*317,54,-18],[6,336,540]);for(let c=0;c<9;c++)t.box(ac,[l*313,47,c*55-233],[4,320,5]),t.box(ts,[l*310.8,47,c*55-232],[.56,320,.4])}const i=new $e,s=new Qt(1,1,1,10,1,!0,-Math.PI/2,Math.PI);for(let l=-3;l<=3;l++){const c=l*83-12;for(const h of[-1,1]){const u=c+h*41.4;t.box(ac,[u,61,-229],[7,292,34]),t.box(7420703,[u,66,-211],[6,260,4]);for(let f=-1;f<=1;f++)t.beam(3545095,[u+f*1.53,-61,-208.8],[u+f*1.53,188,-208.8],.44);for(const f of[-64,-60,181,187])t.box(ts,[u,f,-211],[8,1.1,6.8])}for(let h=0;h<7;h++){const u=-69+h*37;t.box(5383956,[c,u,-231],[79,3.3,37]),t.box(9589035,[c,u+.42,-212],[78,1.4,2.5]),t.box(11632708,[c,u+1.17,-211],[77,.37,1]);let f=c-37,d=0,p=0,g=0,m=0;for(;f<c+34&&(d<=0&&(d=1+Math.floor(e()**2*6),p=20+e()*12,g=3.05+e()*4.33,m=_f[Math.floor(e()*_f.length)]),!(f+g>c+37.9));){const x=p-e()*1.2,v=-218-e()*2.2,y=f+g/2,M=u+1.74,b=g*.48;i.box(m,[y,M+x/2,v-9],[g-.22,x,18]),i.add(s,m,[y,M+x/2,v],[b,x,.81]);const T=e()>.45?.7:.59,_=e()>.5?12686674:9593647;i.add(s,e()>.5?1971215:4462869,[y,M+x*T,v+.04],[b,x*.18,.83]);for(const w of[.056,.137,T-.09,T+.09,.91])i.add(s,_,[y,M+x*w,v+.09],[b,.28,.91]);for(const w of[-.91,.17,.92])i.box(_,[y,M+x*T+w,v+.94],[g*(.28+.35*e()),.28,.1]);f+=g,d--}}}const o=i.build(),r=o.geometry.attributes.position,a=o.geometry.attributes.color;for(let l=0;l<r.count;l++){const c=r.getX(l),h=r.getY(l),u=.26+.56*Math.exp(-((c+52)**2+(h-38)**2)/6100)+.14*Math.cos(.062*c);a.setXYZ(l,a.getX(l)*u,a.getY(l)*u,a.getZ(l)*u)}return o.material.roughness=.55,n.add(t.build(),o),n}function nM(n){const t=new se;lc(t,n,[[0,0],[13,0],[13,1.4],[12,2],[11,2.1],[11,3],[9.6,4.2],[6,5],[5,7],[6,8],[4,9],[2.1,12],[1.45,26],[3.4,28],[3.7,29],[2,30],[2,40],[0,40]],[0,0,0]);const e=new Gt({color:3496005,emissive:2307105,roughness:.22});Ne(t,new Te(7.3,32,20),e,[0,31,0]).scale.y=.74;const i=new _r({map:En(128,256,l=>{const c=l.createLinearGradient(0,0,0,256);c.addColorStop(0,"#c3792b"),c.addColorStop(.33,"#ffd97e"),c.addColorStop(.83,"#fff6c5"),c.addColorStop(1,"#eaa551"),l.fillStyle=c,l.fillRect(0,0,128,256);for(let h=0;h<128;h+=4)l.fillStyle="#d9873e39",l.fillRect(h,0,1.3,256);l.fillStyle="#6e3d18",l.fillRect(0,12,128,3),l.fillRect(0,237,128,3)}),side:tn});lc(t,i,[[16,40],[16.6,41],[15.7,43],[13.2,46],[10.3,52],[8.7,57.5],[8.7,59]],[0,0,0]);for(const[l,c]of[[16.3,40],[8.8,59]])Ne(t,new Qe(l,.51,8,56),n,[0,c,0]).rotation.x=Math.PI/2;const s=En(256,256,l=>{const c=l.createRadialGradient(128,128,0,128,128,128);c.addColorStop(0,"#ffe79985"),c.addColorStop(.38,"#ffad4745"),c.addColorStop(1,"#ff913000"),l.fillStyle=c,l.fillRect(0,0,256,256)}),o=new Ip(new ju({map:s,depthWrite:!1,blending:pa}));o.scale.set(58,52,1),o.position.set(0,45,9),t.add(o);const r=new $e;for(let l=0;l<48;l++){const c=l*Math.PI/24,h=new Ua([[16.4,41],[13.34,46],[10.41,52],[8.78,58]].map(([u,f])=>new A(Math.cos(c)*u,f,Math.sin(c)*u)));r.add(new wr(h,8,.068,4),ts,[0,0,0],[1,1,1])}t.add(r.build());const a=new _s(16758620,3350,185,1.79);return a.position.set(2,39,3),t.add(a),t.position.set(-55,Qn,-48),t}function iM(n){const t=on(17);n.fillStyle="#143b32",n.fillRect(0,0,1536,896);for(let e=0;e<137e3;e++)n.fillStyle=e%2?"#16302368":"#baa56921",n.fillRect(t()*1536,t()*896,2.4,1.44);n.strokeStyle="#ba965c";for(const e of[15,22,27,54])n.lineWidth=e===22?3.5:1.9,n.strokeRect(e,e,1536-e*2,896-e*2);for(const e of[0,1536])for(const i of[0,896]){n.save(),n.translate(e,i),n.scale(e?-1:1,i?-1:1);for(const s of[56,62,76])n.beginPath(),n.arc(54,54,s,0,Math.PI/2),n.stroke();for(let s=0;s<=12;s++){const o=s*Math.PI/24;n.beginPath(),n.ellipse(54+69*Math.cos(o),54+69*Math.sin(o),4.6,2.6,o,0,2*Math.PI),n.stroke()}n.restore()}}function sM(n){const t=new se,e=En(512,128,r=>{const a=on(42);r.fillStyle="#d7b377",r.fillRect(0,0,512,128);for(let l=0;l<360;l++)r.fillStyle=l%2?"#69442187":"#fff8ca76",r.fillRect(a()*512-125,a()*128,a()*460,1.2)}),i=new Gt({map:e,roughness:.88}),s=[5123615,9778472,2117957],o=["THE NAUTICAL ALMANAC","VOYAGES OF DISCOVERY","ARCTIC EXPEDITION"];for(const[r,a]of s.entries()){const l=new se,c=new $e,h=new Gt({map:n,color:a,roughness:.44,bumpMap:n,bumpScale:.15}),u=36-2*r,f=24-r;Ne(l,new nn(u-.95,4.1,f-1.3),i,[0,0,-.1]);for(const p of[-1,1]){Ne(l,new Ji(u,.56,f,2,.25),h,[0,p*2.24,0]);for(const g of[.94,1.38])c.box(ts,[0,2.536,p*(f/2-g)],[u-2*g,.042,.1]),c.box(ts,[p*(u/2-g),2.536,0],[.1,.042,f-2*g]);for(const g of[1.5,2.04,5.8,6.21])c.box(ts,[p*(u/2-g),0,f/2+.74],[.16,4.46,.1])}Ne(l,new Ji(u,5,2.6,3,1.17),h,[0,0,f/2-.6]);const d=En(768,128,p=>{p.textAlign="center",p.textBaseline="middle",p.font="bold 46px Georgia,serif",p.fillStyle="#efd19a",p.fillText(o[r],384,67,699),p.strokeStyle="#e7bd71",p.lineWidth=3,p.strokeRect(9,10,750,108),p.lineWidth=1.5,p.strokeRect(15,16,738,96)});Ne(l,new Fn(17,2.73),new Gt({map:d,transparent:!0,depthWrite:!1,roughness:.31}),[0,0,f/2+.73]),l.add(c.build()),l.position.set(r*.73,r*5.09+2.53,0),l.rotation.y=[-.26,-.073,-.35][r],t.add(l)}return t.position.set(66,Qn,-15),t}function oM(n){const t=on(1819);n.fillStyle="#ceb685",n.fillRect(0,0,1024,768);for(let e=0;e<42e3;e++)n.fillStyle=e%2?"#794c2327":"#fffde137",n.fillRect(t()*1024,t()*768,t()*5,1.6);n.strokeStyle="#684e3199",n.lineWidth=2;for(let e=32;e<998;e+=64)n.beginPath(),n.moveTo(e,32),n.lineTo(e,736),n.stroke();for(let e=32;e<737;e+=64)n.beginPath(),n.moveTo(32,e),n.lineTo(992,e),n.stroke();n.lineWidth=5,n.strokeRect(24,24,976,720);for(const[e,i,s]of[[162,206,116],[175,442,138],[369,152,77],[596,293,143],[484,523,49],[766,553,141]]){n.beginPath();for(let o=0;o<128;o++){const r=o*Math.PI/64,a=s*(.77+.23*Math.sin(r*5)+.13*Math.cos(r*7)+.17*t());n.lineTo(e+a*Math.cos(r),i+a*Math.sin(r))}n.closePath(),n.fillStyle="#a28a5d",n.fill(),n.stroke()}n.fillStyle="#392417",n.font="bold 37px Georgia, serif",n.fillText("BAFFIN BAY",82,671),n.font="italic 21px Georgia, serif",n.fillText("Admiralty Chart",87,701),n.translate(370,380);for(let e=0;e<16;e++)n.rotate(Math.PI/8),n.beginPath(),n.moveTo(-9,0),n.lineTo(0,e%4?65:118),n.lineTo(9,0),n.fill()}function rM(n){const t=new se,e=new Gt({map:En(1024,768,oM),roughness:.93,side:tn}),i=new Fn(37,27,48,24),s=i.attributes.position;for(let a=0;a<s.count;a++){const l=s.getX(a),c=s.getY(a);s.setZ(a,.13+.46*Math.pow(Math.abs(l)/18.5,13)+.06*Math.sin(c*.7+l*.3)+.16*Math.exp(-l*l))}i.computeVertexNormals(),Ne(t,i,e,[0,0,0]).rotation.x=-Math.PI/2;const o=new se;lc(o,n,[[0,0],[6,0],[6.3,.24],[6.3,1.14],[6.12,1.41],[5.64,1.41],[5.4,.84],[0,.84]],[0,0,0]);const r=En(512,512,a=>{a.fillStyle="#e8d7ac",a.fillRect(0,0,512,512),a.translate(256,256),a.fillStyle="#21180d",a.font="bold 46px Georgia",a.textAlign="center";for(let l=0;l<120;l++)a.fillRect(-1,-250,3,l%5?15:33),l%30===0&&a.fillText("NESW"[l/30],0,-164),l%15===0&&(a.beginPath(),a.moveTo(-20,0),a.lineTo(0,-140),a.lineTo(18,0),a.fill()),a.rotate(Math.PI/60)});return Ne(o,new e0(5.43,64),new Gt({map:r}),[0,.89,0]).rotation.x=-Math.PI/2,Ne(o,new Qe(1.22,.26,8,32),n,[0,.73,-7.22]).rotation.x=Math.PI/2,Ne(o,new Te(.49,14,8),n,[0,1.12,0]),o.position.set(-6,.29,3),t.add(o),t.position.set(55,Qn,19),t.rotation.y=-.24,t}function aM(n,t){const e=new se,i=Q_();e.add(eM(),tM(i),nM(t),sM(i),rM(t));const s=new _s(16757619,3700,215,1.86);s.position.set(97,53,-63);const o=new _s(16756567,6800,235,1.88);o.position.set(-49,44,-156),e.add(s,o);const r=new Jp({color:12748377,map:n,roughness:.44,bumpMap:n,bumpScale:.048,clearcoat:.48,clearcoatRoughness:.38}),a=Ne(e,new Ji(335,9,151,3,2),r,[0,Qn-4.7,6]);a.receiveShadow=!0;const l=new $e;for(const d of[-2,-3,-8.6])l.box(d===-3?ts:vf,[0,Qn+d,81],[331,.55,1.4]);for(let d=-31;d<=31;d++)l.box(7682590,[d*5.18,Qn-6.1,81.5],[2.4,3.7,1.34]);for(const d of[-104,104]){l.box(ac,[d,Qn-44,8],[96,74,129]);for(let p=0;p<3;p++){const g=Qn-21-22*p;l.box(vf,[d,g,73],[92,21,3]),l.box(7418907,[d,g,74],[88,18,4]);for(const m of[-1,1])l.oval(ts,[d+m*22,g,77],[5,2,1.6])}}e.add(l.build());const c=new Gt({map:En(1536,896,iM),roughness:.56,bumpMap:i,bumpScale:.091}),h=Ne(e,new Fn(128,75),c,[6,Qn,2]);h.rotation.x=-Math.PI/2,h.receiveShadow=!0;const u=En(256,256,d=>{const p=d.createRadialGradient(128,128,28,128,128,127);p.addColorStop(0,"#100601ee"),p.addColorStop(.64,"#140701bc"),p.addColorStop(1,"#08020200"),d.fillStyle=p,d.fillRect(0,0,256,256)}),f=new _r({map:u,transparent:!0,depthWrite:!1});for(const[d,p,g,m]of[[0,0,101,46],[-61,-40,45,37],[66,-15,68,47],[55,19,55,40],[0,0,81,40]])Ne(e,new Fn(g,m),f,[d,Qn+.027,p]).rotation.x=-Math.PI/2;return e}const lM=new l0(-1,1,1,-1,0,1);class cM extends me{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const hM=new cM;class uM{constructor(t){this._mesh=new ye(hM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const dM=`
#include <packing>
uniform sampler2D source, depth;
uniform vec2 size;
uniform float focalDistance, nearPlane, farPlane, frameHeight;
varying vec2 uvScreen;
float viewDistance(vec2 uv) {
  return -perspectiveDepthToViewZ(texture2D(depth,uv).r,nearPlane,farPlane);
}
void main(){
  vec2 uv=uvScreen;
  float centre=viewDistance(uv);
  float tilt=(uv.y-0.45)+0.075*(uv.x-0.5);
  float focal=focalDistance+tilt*frameHeight*0.14;
  float separation=abs(centre-focal)/max(centre,0.1);
  float defocus=smoothstep(0.105,0.61,separation);
  float edge=smoothstep(0.20,0.60,abs(tilt));
  float blur=min(11.,min(size.y,size.x*1.25)*0.0105)*(defocus*0.51+edge*0.78);
  blur*=1.-.71*smoothstep(.32,.49,abs(uv.x-.5));
  vec3 colour=texture2D(source,uv).rgb;
  vec2 disc=vec2(1.,0.);
  mat2 rotate=mat2(-0.73737,0.67549,-0.67549,-0.73737);
  if(blur>0.42){
    float weight=1.;
    for(int i=0;i<18;i++){
      disc=rotate*disc;
      vec2 tap=uv+disc*sqrt((float(i)+0.5)/18.)*blur/size;
      float sampleDepth=viewDistance(tap);
      float w=smoothstep(-0.24,-0.04,(sampleDepth-centre)/centre);
      vec3 rgb=texture2D(source,tap).rgb;
      w*=1.+1.8*max(rgb.r,max(rgb.g,rgb.b));
      colour+=w*rgb;
      weight+=w;
    }
    colour/=weight;
  }
  // Compare opposite taps to suppress occlusion on inclined, flat surfaces.
  float contact=0.;
  float radius=clamp(1.15*size.y/frameHeight,3.,19.);
  for(int i=0;i<6;i++){
    disc=rotate*disc;
    vec2 offset=disc*(float(i)+1.)*radius/(size*6.);
    vec2 diff=centre-vec2(viewDistance(uv+offset),viewDistance(uv-offset));
    vec2 term=smoothstep(.025,.47,diff)*(1.-smoothstep(.45,3.9,diff));
    contact+=max(term.x,term.y)*smoothstep(.01,.83,diff.x+diff.y);
  }
  colour*=1.-.085*contact;
  float vignette=smoothstep(0.09,0.74,length(uv-0.5));
  colour*=1.-0.49*vignette;
  // A film shoulder keeps the highlights in the ivory canvas and the lamp.
  colour*=vec3(1.065,1.012,.969);
  colour=colour*(1.26*colour+.25)/(colour*(1.14*colour+.37)+.27);
  colour+=vec3(.0015,.0028,.0042);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  colour+=.018*(grain-.5)*sqrt(colour);
  gl_FragColor=vec4(colour,1.);
}`,fM=`
uniform sampler2D backgroundImage,sceneDepth,grain;
uniform samplerCube room;
uniform float storm;
uniform vec2 resolution;
varying vec3 point, outward;
float strip(float value,float centre,float width,float feather){
  return 1.-smoothstep(width,width+feather,abs(value-centre));
}
// A thin inner layer of spray beads where the swell strikes the sides.
vec3 droplets(vec2 uv){
  vec2 cell=floor(uv);
  vec4 seed=texture2D(grain,(cell+.5)/256.);
  vec2 d=fract(uv)-.5+(seed.xy-.5)*.65;
  d.y*=.75;
  float r=.051+.139*seed.b*seed.b;
  float mask=(1.-smoothstep(.6*r,1.15*r,length(d)))*step(.68,seed.w);
  return vec3(d/r,1.)*mask;
}
void main(){
  vec2 coord=gl_FragCoord.xy/resolution;
  if(gl_FragCoord.z>texture2D(sceneDepth,coord).r+0.0000003)discard;
  vec3 eye=normalize(cameraPosition-point);
  vec3 n=normalize(outward);
  float x=point.x;
  float heel=1.-smoothstep(-31.1,-27.2,x);
  float lip=smoothstep(47.6,48.3,x);
  vec2 wall=vec2(x,atan(point.y-12.85,point.z)*21.75);
  vec3 imperfections=texture2D(grain,wall*vec2(.48,1.4)/256.).rgb-.5;
  vec3 grainDetail=texture2D(grain,wall*15./256.).rgb-.5;
  vec3 drops=vec3(0.);
  if(storm>.5){
    drops=(droplets(wall*1.15)+.73*droplets(wall*2.23))*(1.-smoothstep(3.,25.,point.y))*(1.-smoothstep(24.,34.,abs(x)));
  }
  vec3 tangent=normalize(vec3(1.,0.,.001)-n*n.x);
  vec3 bitangent=cross(n,tangent);
  n=normalize(n+imperfections*(.008+.021*heel+.016*lip)+grainDetail*.0013+(tangent*drops.x+bitangent*drops.y)*.48);
  float facing=clamp(dot(n,eye),0.,1.);
  float rim=1.-facing;
  float fresnel=.038+.962*pow(rim,4.1);
  vec3 reflection=reflect(-eye,n);
  vec2 normalView=(viewMatrix*vec4(n,0.)).xy;
  float thickness=.6+rim*2.5+heel*1.85+lip;
  vec2 scale=vec2(min(1.,resolution.y/resolution.x),min(1.,resolution.x/resolution.y));
  vec2 shift=normalView*(.0014+.007*rim+.009*drops.z)*thickness*scale;
  vec3 transmitted=texture2D(backgroundImage,coord-shift).rgb;
  transmitted.r=texture2D(backgroundImage,coord-shift*.967).r;
  transmitted.b=texture2D(backgroundImage,coord-shift*1.036).b;
  transmitted*=exp(-vec3(.091,.037,.044)*thickness);
  vec3 environment=textureCube(room,reflection,1.).rgb;
  vec3 colour=mix(transmitted,environment*1.32+vec3(.014,.026,.033),fresnel);
  // Opposite sash and ceiling lights exceed the range of the room probe.
  float u=reflection.x+.004*x;
  float sky=strip(reflection.y,.62,.178,.072)*smoothstep(-.34,.12,reflection.z);
  float windows=strip(u,-.28,.134,.01)+strip(u,.34,.076,.016);
  float panes=(1.-.92*strip(u,-.28,.009,.006))*(1.-.91*strip(reflection.y,.69,.012,.007));
  colour+=vec3(.83,.91,1.)*sky*windows*panes*(.058+.27*fresnel);
  float back=1.-smoothstep(-.3,.03,reflection.z);
  float streak=strip(reflection.y,.79+.037*reflection.x,.004,.021)*back;
  float sweep=strip(reflection.y,-.74-.05*reflection.x,.003,.019)*back;
  float softbox=strip(reflection.y,.86,.019,.089)*back;
  float falloff=.12+.88*pow(.5+.5*cos(.072*x+1.04),2.);
  colour+=vec3(.82,.95,1.)*(.71*streak+.113*softbox)*falloff;
  colour+=vec3(1.,.76,.44)*sweep*.29;
  vec3 lamp=normalize(vec3(-61.,23.,-40.)-point);
  float spec=max(dot(lamp,reflection),0.);
  colour+=vec3(1.,.56,.21)*(.16*pow(spec,22.)+1.88*pow(spec,330.));
  float seam=strip(x,-29.9,.025,.078)+strip(x,48.95,.033,.091)+strip(x,51.36,.058,.104);
  colour+=vec3(.69,.96,.97)*(seam*(.114+.4*fresnel)+.37*pow(rim,13.));
  colour+=vec3(.009,.044,.047)*(heel+lip+rim);
  float edgeLight=strip(facing,.13,.006,.038)+.55*strip(facing,.29,.004,.017);
  colour+=vec3(.78,.99,1.)*edgeLight*(.043+.43*falloff)*(.56+.44*n.y);
  colour*=1.-drops.z*.3;
  colour+=vec3(.55,.76,.92)*drops.z*(.05+1.35*pow(max(0.,drops.y),3.));
  gl_FragColor=vec4(colour,1.);
  #include <colorspace_fragment>
}`;class pM{sceneBuffer=new pi(1,1,{depthTexture:new bo(1,1),colorSpace:Wn,samples:4});image=new pi(1,1,{depthBuffer:!1,colorSpace:Wn});glass=new Cp;resolution=new ot;sceneSize=new ot;storm={value:0};uniforms={source:{value:this.sceneBuffer.texture},depth:{value:this.sceneBuffer.depthTexture},size:{value:this.sceneSize},nearPlane:{value:0},farPlane:{value:0},focalDistance:{value:0},frameHeight:{value:0}};focus=new uM(new Ln({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uvScreen;void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:dM}));constructor(t,e,i){const s=new Ln({uniforms:{backgroundImage:{value:this.image.texture},sceneDepth:{value:this.sceneBuffer.depthTexture},resolution:{value:this.resolution},room:{value:e},grain:{value:i},storm:this.storm},vertexShader:`varying vec3 point,outward;
        void main(){point=(modelMatrix*vec4(position,1.)).xyz;outward=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);}`,fragmentShader:fM});this.glass.background=this.image.texture,this.glass.add(new ye(t,s))}render(t,e,i,s){this.storm.value=s?1:0,t.getDrawingBufferSize(this.resolution);const o=Math.min(1,1920/Math.max(this.resolution.x,this.resolution.y));this.sceneSize.copy(this.resolution).multiplyScalar(o).round(),this.sceneBuffer.setSize(this.sceneSize.x,this.sceneSize.y),this.image.setSize(this.sceneSize.x,this.sceneSize.y),this.uniforms.nearPlane.value=i.near,this.uniforms.farPlane.value=i.far,this.uniforms.focalDistance.value=Math.hypot(i.position.x,i.position.y-8,i.position.z),this.uniforms.frameHeight.value=2*this.uniforms.focalDistance.value*Math.tan(Xe.degToRad(i.fov/2)),t.setRenderTarget(this.sceneBuffer),t.render(e,i),t.setRenderTarget(this.image),this.focus.render(t),t.setRenderTarget(null),t.render(this.glass,i)}}const Mf=`varying vec2 pane;
void main(){pane=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Mm=`
varying vec2 pane;
uniform sampler2D grain;
uniform float seconds;
float noiseAt(vec2 p){
  vec2 f=fract(p);
  return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
}
float cloud(vec2 p){
  float v=0.,w=.51;
  for(int i=0;i<5;i++){
    v+=w*noiseAt(p);
    p=mat2(1.66,1.21,-1.21,1.66)*p+5.3;
    w*=.5;
  }
  return v;
}`,mM=`${Mm}
void main(){
  vec2 p=pane;
  float t=seconds;
  float draft=cloud(vec2(6.*p.x,3.*p.y-1.87*t));
  float tongues=cloud(vec2(10.*p.x+3.*draft,4.*p.y-3.4*t));
  float heat=1.13*tongues+.74*draft-p.y*.91-1.9*pow(abs(p.x-.5),2.)-.11;
  float fire=smoothstep(.21,.33,heat);
  vec3 glow=vec3(.68,.078,.003)*exp(-3.*p.y)*(.75+.56*draft);
  vec3 c=mix(vec3(.013,.003,.002)+glow,vec3(1.,.106,.004),fire);
  c=mix(c,vec3(1.,.64,.057),smoothstep(.29,.54,heat));
  c=mix(c,vec3(1.,.96,.59),smoothstep(.51,.76,heat));
  vec2 ash=vec2(p.x*38.+sin(7.*p.y+t),p.y*18.-t*7.);
  float spark=step(.962,noiseAt(floor(ash)))*(1.-smoothstep(.05,.24,length(fract(ash)-.5)));
  gl_FragColor=vec4(c+spark*vec3(1.,.51,.08),1.);
}`,gM=`${Mm}
vec3 beads(vec2 uv,float speed){
  float column=floor(uv.x);
  vec4 seed=texture2D(grain,(vec2(column,21.)+.5)/256.);
  float run=seconds*speed*(.25+seed.g*.75);
  float y=uv.y+seed.r*13.+run+.12*sin(5.*run+seed.g*4.);
  float x=fract(uv.x)-.25-seed.b*.5+.062*sin(uv.y*4.+seed.r*17.)+.024*sin(uv.y*11.);
  vec2 delta=vec2(x,(fract(y)-.26)*2.9);
  float r=.13+.11*seed.a;
  float drop=1.-smoothstep(r*.6,r,length(delta));
  float trail=(1.-smoothstep(.009,.052,abs(x)))*smoothstep(.25,.31,fract(y))*(1.-smoothstep(.31,.98,fract(y)));
  return vec3(delta*drop/r+vec2(x*trail*19.,0.),drop+trail*.63);
}
vec3 outside(vec2 uv){
  float grey=cloud(uv*vec2(3.,7.)+vec2(seconds*.026,0.));
  vec3 sky=mix(vec3(.062,.131,.2),vec3(.49,.68,.79),grey+.21-.37*uv.y);
  float ridge=.31+.13*noiseAt(vec2(uv.x*8.,3.))+.034*noiseAt(vec2(uv.x*72.,8.));
  sky=mix(sky,vec3(.028,.068,.098),1.-smoothstep(ridge-.05,ridge+.03,uv.y));
  float streak=noiseAt(uv*vec2(248.,5.)+vec2(0.,seconds*5.));
  return sky+.108*smoothstep(.78,.99,streak);
}
void main(){
  vec3 wet=beads(pane*vec2(19.,6.),.42)+.66*beads(pane*vec2(41.,13.)+7.,.63)+.58*beads(pane*vec2(67.,25.),0.);
  vec3 c=outside(pane-wet.xy*.19);
  c*=1.-.42*wet.z;
  c+=vec3(.76,.92,1.)*max(0.,-wet.y+.17*wet.x)*1.46;
  vec2 edge=min(pane,1.-pane);
  c*=.61+.39*smoothstep(0.,.086,min(edge.x,edge.y));
  gl_FragColor=vec4(c,1.);
}`;function xM(n){const t=new se,e=new $e,i=on(1850),s=5317907,o=12421706,r=2234646;e.box(3348752,[0,39,-10],[99,276,12]),e.box(2233101,[0,0,-2],[75,58,7]);for(const a of[-1,1]){e.box(s,[a*40,-3,4],[15,65,17]);for(let l=-2;l<=2;l++)e.beam(8799524,[a*40+l*2,-26,13],[a*40+l*2,22,13],.73);for(const l of[-29,-26,23,26])e.box(o,[a*40,l,5],[17,1.05,21]);e.box(9004622,[a*30,-3,5],[5,52,8]),e.box(7684127,[a*40,89,-2],[3,102,6])}e.box(s,[0,28,5],[99,11,20]),e.box(o,[0,31,7],[103,1.3,22]),e.box(7749925,[0,34,7],[106,5,24]),e.box(7229763,[0,-29,9],[104,5,35]),e.box(o,[0,-25,12],[64,1,23]);for(let a=0;a<10;a++){const l=-21+i()*9,c=i()*28-14;e.beam(a%2?3676944:2429713,[c-11,l,7+i()*4],[c+11,l+i()*10-4,9],2.4)}for(let a=-26;a<=26;a+=4)e.beam(r,[a,-26,15],[a,-12,15],.61);for(const a of[-22,-15])e.box(r,[0,a,15],[55,1.3,1.3]);return t.add(e.build()),Ne(t,new Fn(56,48),n,[0,-1,2]),t.position.set(-134,-7,-179),t}function vM(n){const t=new se,e=new $e;e.box(3546130,[0,0,-6],[104,276,9]);for(const i of[-45,-15,15,45])e.box(2627087,[i,0,2],[Math.abs(i)===45?6:1.65,138,6]);for(const i of[-66,-33,0,33,66])e.box(3284243,[0,i,2],[92,i===0?3:1.75,6]);for(const i of[-1,1])e.box(6567966,[i*49,0,3],[5,144,10]),e.box(11499844,[i*46,0,8],[.65,142,1]),e.box(7685162,[0,i*69,6],[108,6,18]);return t.add(e.build()),Ne(t,new Fn(90,133),n,[0,0,0]),t.position.set(107,9,-181),t}class _M{elapsed={value:0};firelight=new _s(16742699,5200,149,1.76);constructor(t,e){const i={seconds:this.elapsed,grain:{value:e}},s=xM(new Ln({uniforms:i,vertexShader:Mf,fragmentShader:mM})),o=vM(new Ln({uniforms:i,vertexShader:Mf,fragmentShader:gM}));this.firelight.position.set(0,-6,23),s.add(this.firelight);const r=new _s(10080255,6500,180,1.89);r.position.set(0,19,15),o.add(r),t.add(s,o)}update(t){const e=this.elapsed.value+=t;this.firelight.intensity=5100+680*Math.sin(e*9.4)+460*Math.sin(e*15.7)+530*Math.sin(e*4.3)}}const Vn=12.85,Bs=21.75,vo=Math.PI;function MM(n){const t=n.createLinearGradient(0,0,0,192);t.addColorStop(0,"#88511a"),t.addColorStop(.15,"#f9df98"),t.addColorStop(.49,"#e4b663"),t.addColorStop(.95,"#b0752d"),t.addColorStop(1,"#825326"),n.fillStyle=t,n.fillRect(0,0,1536,192);const e=on(1852);for(let i=0;i<770;i++)n.fillStyle=i%2?"#4c200c20":"#fff7b425",n.fillRect(e()*1536,e()*192,e()*510,1);n.strokeStyle="#59300d",n.lineWidth=5,n.strokeRect(9,9,1518,174),n.lineWidth=2,n.strokeRect(19,19,1498,154),n.textAlign="center",n.textBaseline="middle",n.fillStyle="#311507",n.font="bold 99px Georgia,serif",n.fillText("H.M.S.  RESOLUTE",768,98,744),n.font="bold 65px Georgia,serif",n.fillText("1852",1320,98,210),n.font="bold 49px Georgia,serif",n.fillText("ARCTIC",216,98,213);for(const i of[362,1174])n.beginPath(),n.moveTo(i,43),n.lineTo(i+10,96),n.lineTo(i,149),n.lineTo(i-10,96),n.fill()}function yM(n,t,e){const i=new se;for(const[o,r,a,l,c]of[[69,1.25,28.5,.8,.55],[67.8,.34,27.4,1.48,.15],[66.9,3.85,26.5,3.52,.56],[67.5,.32,27.1,5.48,.14],[68.3,.89,27.9,6.05,.35]]){const h=Ne(i,new Ji(o,r,a,3,c),r<.4?e:t,[1,Qn+l,0]);h.receiveShadow=!0,h.castShadow=!0}const s=new Gt({map:En(1536,192,MM),roughness:.37,metalness:.17});for(const o of[-1,1]){Ne(i,new nn(31.6,3.42,.19),s,[1,Qn+3.51,13.29*o]);for(const r of[-13.93,15.93])Ne(i,new Te(.181,10,8),e,[r,Qn+3.51,13.39*o])}for(const o of[-20,21]){const r=new Wp;r.moveTo(-12.5,Qn+6.43);for(let c=-28;c<=28;c++){const h=c*.5;r.lineTo(h,Vn-Math.sqrt((Bs+.064)**2-h*h))}r.lineTo(12.5,Qn+6.43),r.closePath();const a=new r0(r,{depth:3,bevelSegments:3,bevelSize:.17,bevelThickness:.14});a.rotateY(vo/2);const l=Ne(i,a,t,[o-1.5,0,0]);l.castShadow=l.receiveShadow=!0;for(const c of[-1,1]){const h=new Qe(Bs+.22,.2,9,64,1.39);h.rotateZ(-vo/2-.695).rotateY(vo/2),Ne(i,h,e,[o+c*1.54,Vn,0]),Ne(i,new Te(.53,12,9),e,[o,-3.94,c*14.03])}}n.add(i)}function wM(n){const t=on(1849);n.fillStyle="#b88149",n.fillRect(0,0,512,256);for(let e=0;e<16400;e++)n.fillStyle=e%3?"#74432061":"#f4cd8b88",n.fillRect(t()*512,t()*256,t()*5,t()*2.4);for(let e=0;e<415;e++)n.fillStyle="#3e220ca9",n.fillRect(t()*512,t()*256,3+t()**4*17,1+t()**2*3)}function bM(n,t){const e=En(512,256,wM),i=new Gt({map:e,bumpMap:e,bumpScale:.24,roughness:.94});lc(n,i,[[0,46],[4.58,46],[5.02,51.1],[5.6,51.9],[5.94,55.7],[5.64,56.1],[0,56.1]],[0,Vn,0]).rotation.z=-vo/2;const s=new Gt({color:11893312,roughness:.89}),o=[];for(let h=0;h<=384;h++){const u=h*vo/32;o.push(new A(42.3+h/96,Vn+6.16*Math.sin(u),6.16*Math.cos(u)))}Ne(n,new wr(new Ua(o),384,.36,8),s,[0,0,0]);const r=new Gt({color:9377294,roughness:.39}),a=Ne(n,new Qt(2.11,2.24,.55,36),r,[44.4,Vn-.24,6.64]);a.rotation.x=vo/2,Ne(n,new Qe(1.76,.087,8,34),t,[44.4,Vn-.24,6.935]);const l=new $e,c=14790237;l.beam(c,[44.4,Vn+.61,6.95],[44.4,Vn-1.47,6.95],.098),l.beam(c,[43.69,Vn+.19,6.95],[45.11,Vn+.19,6.95],.085);for(const h of[-1,1])l.beam(c,[44.4,Vn-1.47,6.95],[44.4+h,Vn-.76,6.95],.117);n.add(l.build()),Ne(n,new Qe(.25,.079,8,18),t,[44.4,Vn+.88,6.95])}function SM(){const t=[[-30.1,0],[-30.35,9],[-31.2,15],[-31.8,18.7],[-31.65,19.84],[-31.2,20.53],[-30.5,21.01],[-29.54,21.47],[-28.35,21.68],[-27.3,Bs],[-22,Bs],[-6,Bs+.11],[18,Bs],[25,Bs],[27.5,21.63],[29.6,21.13],[31.25,20.2],[32.7,18.7],[33.94,16.52],[35.1,13.49],[36.25,10.23],[37.4,8.14],[38.6,6.9],[40,6.22],[41.6,5.9],[47.4,5.8],[47.8,5.89],[48.1,6.75],[48.36,6.99],[49.3,7.09],[51.13,6.98],[51.73,6.6],[51.92,5.97],[51.8,5.1],[51.3,4.91],[48.2,4.86]].map(([i,s])=>new ot(s,i)),e=new Mc(t,144);return e.rotateZ(-vo/2).translate(0,Vn,0),e}class EM{root=new se;lens;sea;weather;constructor(t,e){const i=K_(),s=J_(),o=aM(i,s);this.weather=new _M(o,e.grain);const r=new yc(256,{generateMipmaps:!0,minFilter:Li}),a=new sc(.5,740,r);a.position.set(0,Vn,0);const l=new Qp(16771021,8404782,1.7);o.add(l),a.update(t,o),o.remove(l);const c=new Jp({map:i,color:9851958,bumpMap:i,bumpScale:.047,roughness:.36,clearcoat:.64,clearcoatRoughness:.26,envMap:r.texture});s.envMap=r.texture,s.envMapIntensity=1.65;const h=SM();this.sea=new Z_(h,Vn,Bs-.62,e,r.texture),this.root.add(o,this.sea.root),yM(this.root,c,s),bM(this.root,s),this.lens=new pM(h,r.texture,e.grain)}frame(t,e){e.set(10,8.4,0);const i=156,s=Math.max(92*Math.max(1,702/innerHeight),(t.aspect<.92?140:149)/t.aspect);t.fov=Xe.radToDeg(2*Math.atan(s/(2*i))),t.updateProjectionMatrix(),t.position.set(.133,.173,1).normalize().multiplyScalar(i).add(e)}render(t,e,i){this.lens.render(t,e,i,this.sea.stormy)}}const Ta={fore:di(qe.fore),main:di(qe.main),mizzen:di(qe.mizzen)},Oi={crowsNest:go,bowsprit:{heel:[14.2,1,0],cap:[23.4,3,0]},jibBoom:{tip:[30.6,3.85,0]},yards:{fore:{course:6.8,topsail:Mo.fore.span,topgallant:4.1,royal:2.9},main:{course:7.4,topsail:Mo.main.span,topgallant:4.4,royal:3.1}}},u0=new Gt({color:2365968,roughness:.82,metalness:.05}),ym=new Gt({color:12092991,roughness:.68,metalness:.04}),wm=new Gt({color:1709069,roughness:.75,metalness:.15}),d0=new Mr({color:1380620}),f0=new Mr({color:1840655}),TM=new Mr({color:6832934,transparent:!0,opacity:.32,depthWrite:!1}),AM=En(1024,512,n=>{const t=on(1852);n.fillStyle="#fff8e4",n.fillRect(0,0,1024,512);for(let e=0;e<16;e++){const i=e*64,s=n.createLinearGradient(i,0,i+64,0);s.addColorStop(0,"#74533645"),s.addColorStop(.05,"#7556391d"),s.addColorStop(.35,"#fffbf309"),s.addColorStop(.88,`rgba(154,115,77,${t()*.112})`),s.addColorStop(1,"#fff9dc44"),n.fillStyle=s,n.fillRect(i,0,64,512),n.fillStyle="#704b2835",n.fillRect(i,0,1.6,512);for(let o=0;o<512;o+=6)n.fillRect(i+3,o,1,3);for(let o=0;o<12;o++)n.fillStyle=`rgba(129,88,47,${t()*.043})`,n.fillRect(i+t()*62,t()*256,t()*6,t()*300)}for(const e of[0,507])n.fillStyle="#8758275e",n.fillRect(0,e,1024,5);for(let e=0;e<6600;e++)n.fillStyle=e%3?"#7f573114":"#fff9e952",n.fillRect(t()*1024,t()*512,.5+4*t(),1);for(const e of[0,1024])for(const i of[0,512])n.fillStyle="#aa805834",n.beginPath(),n.moveTo(e,i),n.lineTo(e?944:80,i),n.lineTo(e,i?425:87),n.fill();for(const e of[158,315]){n.fillStyle="#76502c2e",n.fillRect(0,e,1024,4),n.fillStyle="#482f2182";for(let i=32;i<1024;i+=64)n.fillRect(i,e,2,11+t()*13)}}),RM=new Gt({map:AM,color:16775661,emissive:3616544,roughness:.88,metalness:0,side:tn,vertexColors:!0}),bm=[],Sm=[],Em=[],Tm=[];function Gn(n,t){n.applyMatrix4(t),bm.push(n)}function p0(n,t){n.applyMatrix4(t),Sm.push(n)}function Au(n,t){n.applyMatrix4(t),Em.push(n)}function dn(n,t=0,e=0,i=0){const s=new ae,o=new wn().setFromEuler(new ai(e,i,t,"XYZ"));return s.compose(new A(...n),o,new A(1,1,1)),s}function Gr(n,t,e,i=8){const s=new Qt(t,n,e,i,1,!1);return s.translate(0,e/2,0),s}function CM(n,t){const e=new Qt(t*.35,t,n*2,8,1,!1);return e.rotateX(Math.PI/2),e}function jn(n,t){Tm.push(n[0],n[1],n[2],t[0],t[1],t[2])}function Gs(n,t,e){return[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}function m0(n){const t=qe[n],e=kn[n],i=[t,0,0];Gn(Gr(.26,.21,e.lowerTop),dn(i));{const r=new Qt(1.05,1.05,.14,8);p0(r,dn([t,e.lowerTop+.05,0]));const a=new Qe(1.05,.05,6,8);a.rotateX(Math.PI/2),Gn(a,dn([t,e.lowerTop+.14,0]));const l=new nn(.9,.12,.14);Gn(l.clone(),dn([t,e.lowerTop-.1,-.5])),Gn(l.clone(),dn([t,e.lowerTop-.1,.5]))}const s=e.crosstrees-e.lowerTop;Gn(Gr(.16,.12,s),dn([t,e.lowerTop,0]));{const r=new nn(.75,.1,.1);Gn(r,dn([t,e.crosstrees,0]));const a=new nn(.6,.1,.12);Gn(a.clone(),dn([t,e.crosstrees-.08,-.35])),Gn(a.clone(),dn([t,e.crosstrees-.08,.35]))}if(n!=="mizzen"){const r=e.topgallantTop-e.crosstrees;Gn(Gr(.1,.075,r),dn([t,e.crosstrees,0]));const a=e.truck-e.topgallantTop;Gn(Gr(.065,.045,a),dn([t,e.topgallantTop,0]))}else{const r=e.topgallantTop-e.crosstrees;Gn(Gr(.085,.055,r),dn([t,e.crosstrees,0]))}Gn(new Te(.08,8,6),dn([t,e.truck,0]));const o=n==="mizzen"?5:7;for(const r of[-1,1]){for(let a=0;a<o;a++){const l=t-.34-a*.42,c=r*(di(l)+uo),h=[l,.76,c],u=[t,e.lowerTop,r*.84];if(jn([l,-.4,r*di(l)],h),jn(h,u),Au(new Qt(.1,.1,.06,10),dn(h,0,Math.PI/2)),a>0){const f=l+.42,d=r*(di(f)+uo),p=Math.floor(e.lowerTop/.43);for(let g=1;g<=p;g++){const m=g/(p+1),x=Gs([f,.76,d],u,m),v=Gs(h,u,m);jn(x,v)}}}for(let a=0;a<3;a++){const l=r*(.5+a*.22),c=[t-.3+a*.25,e.lowerTop,l],h=[t,e.crosstrees,r*.1];if(jn(c,h),a>0){const u=r*(.5+(a-1)*.22),f=5;for(let d=1;d<=f;d++){const p=d/(f+1),g=Gs([t-.3+(a-1)*.25,e.lowerTop,u],h,p),m=Gs(c,h,p);jn(g,m)}}}jn([t,e.crosstrees,r*.3],[t-2.6,0,r*(Ta[n]+uo)*.85]),n!=="mizzen"&&jn([t,e.topgallantTop,r*.2],[t-2,0,r*(Ta[n]+uo)*.7])}}m0("fore");m0("main");m0("mizzen");const{heel:gr,cap:Ss}=Oi.bowsprit,{tip:Ru}=Oi.jibBoom;function xr(n,t,e,i,s,o,r){const a=Math.hypot(e-n,i-t),l=Math.atan2(i-t,e-n),c=new Qt(o,s,a,8);c.rotateZ(-Math.PI/2);const h=new ae;h.makeRotationZ(l),h.setPosition((n+e)/2,(t+i)/2,0),r?r.add(new ye(c.applyMatrix4(h),u0)):Gn(c,h)}xr(gr[0],gr[1],Ss[0],Ss[1],.22,.14);xr(Ss[0],Ss[1],Ru[0],Ru[1],.1,.06);jn(gr,[gr[0]+1.2,-1.4,0]);jn(Ss,[gr[0]+1.2,-1.4,0]);for(const n of[-1,1])jn([Ss[0],Ss[1],n*.14],[qe.fore-1.5,1,n*2.2]);jn([qe.mizzen,kn.mizzen.topgallantTop,0],[qe.main,kn.main.crosstrees,0]);const Am=new se,un={},cc=[];function PM(n){const t=[];for(const i of[-1,1]){const s=i*(n*.963-.52)/3;for(let o=0;o<=3;o++){const r=i*.52+o*s;if(t.push(0,-.036,r,-hr,-fa+.049,r),o!==3)for(let a=0;a<6;a++)for(const l of[a/6,(a+1)/6])t.push(-hr,-fa+.049-.055*Math.sin(l*Math.PI),r+l*s)}}const e=new me;return e.setAttribute("position",new Xt(t,3)),new As(e,d0)}function Js(n,t,e,i,s){const o=qe[t]+gs,r=CM(i,s),a=new ye(r,ym),l=new se;l.position.set(o,e,0);const c=new ye(new Qt(s*1.3,s*1.2,gs,8),u0);c.rotation.z=Math.PI/2,c.position.set(o-gs/2,e,0),l.add(a,PM(i)),Am.add(l,c),un[n]={mesh:l,truss:c,y:e,mastXpos:o,halfSpan:i},cc.push({yardKey:n,side:-1},{yardKey:n,side:1})}Js("fore_course","fore",10.15,Oi.yards.fore.course,.12);Js("fore_topsail","fore",Mo.fore.height,Oi.yards.fore.topsail,.1);Js("fore_topgallant","fore",24,Oi.yards.fore.topgallant,.07);Js("fore_royal","fore",27.4,Oi.yards.fore.royal,.05);Js("main_course","main",10.8,Oi.yards.main.course,.13);Js("main_topsail","main",Mo.main.height,Oi.yards.main.topsail,.105);Js("main_topgallant","main",25.9,Oi.yards.main.topgallant,.075);Js("main_royal","main",29.5,Oi.yards.main.royal,.052);const hc=Object.keys(un),LM=new nn(.16,.26,.12),uc=new Jn(LM,wm,cc.length);uc.instanceMatrix.setUsage(Na);const ln=qe.mizzen,wi={innerY:2.6,tipX:ln-9.2,tipY:2.9},an={innerY:10.2,tipX:ln-7.6,tipY:13.6},ha=an.tipX-ln-.25,Sr=new se;Sr.position.x=ln;xr(0,wi.innerY,wi.tipX-ln,wi.tipY,.13,.09,Sr);xr(0,an.innerY,an.tipX-ln,an.tipY,.1,.06,Sr);const Rm=new me;Rm.setAttribute("position",new Xt([-.48,an.innerY+.215,0,-.48,kn.mizzen.lowerTop,0,an.tipX-ln,an.tipY,0,0,kn.mizzen.crosstrees,0,wi.tipX-ln,wi.tipY,0,an.tipX-ln,an.tipY,0,an.tipX-ln,an.tipY,0,ha,an.tipY,0,ha,an.tipY,0,ha,an.tipY-1.54,0],3));Sr.add(new As(Rm,d0));const Cm=new me,dc=new en(new Float32Array(12),3).setUsage(Na);Cm.setAttribute("position",dc);const Pm=new As(Cm,f0);Pm.frustumCulled=!1;for(const n of[-1,1]){const t=n<0?1:3;dc.setXYZ(t,-16.94,.86,n*1.41)}{const[n,t,e]=Oi.crowsNest,i=new Qt(.95,.8,1.1,10,1,!0);p0(i,dn([n,t,e]));const s=new Qe(.95,.05,6,10);s.rotateX(Math.PI/2),Gn(s,dn([n,t+.55,e]));const o=new Qt(.9,.9,.08,10);Gn(o,dn([n,t-.5,e]));for(const r of[-.41,-.12,.27]){const a=new Qe(.87+.13*r,.025,5,10);a.rotateX(Math.PI/2),Gn(a,dn([n,t+r,e]))}for(let r=0;r<10;r++){const a=r*Math.PI/5;jn([n+.8*Math.cos(a),t-.52,.8*Math.sin(a)],[n+.95*Math.cos(a),t+.55,.95*Math.sin(a)])}xr(n,t-.6,qe.fore,t-.6,.08,.08),xr(n,t-.6,qe.fore,t-1.6,.07,.07);for(const r of[-1,1]){const a=[qe.fore-.16,kn.fore.lowerTop+.12,r*.99],l=[n,t-.46,r*.56];for(const c of[-.24,.24])jn([a[0]+c,a[1],a[2]],[n+c,l[1],l[2]]);for(let c=0;c<10;c++){const[h,u,f]=Gs(a,l,c/10);jn([h-.24,u,f],[h+.24,u,f])}}}const Cu={};{const n=new nn(.16,.14,.22),t=new Qt(.035,.045,.24,6),e=new Qe(.11,.028,5,10);e.rotateX(Math.PI/2);for(const i of hc){const s=un[i],o=i.startsWith("fore"),r=o?"main":"mizzen";o&&(s.braceLead=un[i.replace("fore","main")]);const a=kn[r],l=kn[o?"fore":"main"],c=Math.min(s.y*.83,a.truck-1),h=Math.max(.21,.82+(Ta[r]-.82)*(1-c/a.lowerTop)),u=i.endsWith("course")?l.lowerTop-.24:Math.min(l.truck,s.y+(i.endsWith("royal")?1.5:3.05)),f=(s.y-10)*.022;Cu[i]=[];for(const d of[-1,1]){const p=[s.mastXpos-gs,u,d*.09],g=[qe[r]+(o?-.56:.22),c,d*h],m=[qe[r]+(o?-1.9:.25)-f,1,d*(Ta[r]-.15)];Cu[i].push({side:d,lift:p,block:g,pin:m}),Au(n.clone(),dn(g)),p0(t.clone(),dn([m[0],m[1]+.12,m[2]])),Au(e.clone(),dn([m[0]+.1*d,m[1]-.02,m[2]]))}}}const ua=new se;{const n=Ms(bm,!1),t=Ms(Sm,!1),e=Ms(Em,!1);ua.add(new ye(n,u0)),ua.add(new ye(t,ym)),ua.add(new ye(e,wm))}const Tc=[];function g0(n){const[t,e]=n.split("_"),i=e==="royal"?"topgallant":e==="topgallant"?"topsail":e==="topsail"?"course":void 0;return i?un[t+"_"+i]:void 0}function Sl(n,t,e,i,s,o){const r=un[t],a=g0(t);Tc.push({key:n,kind:"square",anchor:[r.mastXpos,r.y,0],halfSpanTop:r.halfSpan-.32,halfSpanBottom:a?a.halfSpan*.926:r.halfSpan*1.038,dropHeight:e,minSpread:i,maxSpread:s,segX:16,segY:10,reefRows:o,yardKey:t})}for(const n of["fore","main"]){const t=`${n}_course`,e=`${n}_topsail`,i=`${n}_topgallant`,s=`${n}_royal`;Sl(t,t,un[t].y-3.1,.44,.68,[.35,.6]),Sl(e,e,un[e].y-un[t].y-.11,.03,.32,[.3,.5,.68]),Sl(i,i,un[i].y-un[e].y-.11,.7,.87),Sl(s,s,un[s].y-un[i].y-.11,.87,1)}function Fa(n,t,e,i,s,o){const r=(e.y+.48-t[1])/(t[0]-e.mastXpos),a=[e.mastXpos-gs,e.y+.48+r*gs,0];Lm(n,t,a,i,s,o)}function Lm(n,t,e,i,s,o){jn(e,t);const r=t[0]-e[0],a=Gs(t,e,(t[0]>qe.fore?.34:1.58)/r),l=Gs(e,t,(e[0]===ln?1.08:gs+1.05)/r);Tc.push({key:n,kind:"triangle",anchor:a,halfSpanTop:0,halfSpanBottom:0,dropHeight:0,p0:a,p1:l,clew:i,minSpread:s,maxSpread:o,segX:9,segY:12})}Fa("fore_staysail",Gs(gr,Ss,.57),un.fore_course,[16.38,3.18,0],.1,.4);Fa("inner_jib",Ss,un.fore_topsail,[20.23,4.18,0],.3,.55);Fa("outer_jib",Ru,un.fore_topgallant,[26.3,4.48,0],.7,.93);Fa("main_topmast_staysail",[qe.fore,kn.fore.lowerTop+.3,0],un.main_topsail,[4.5,12.4,0],.2,.5);Fa("main_topgallant_staysail",[qe.fore,kn.fore.crosstrees+.23,0],un.main_topgallant,[5.7,20.46,0],.6,.85);Lm("mizzen_topmast_staysail",[qe.main,kn.main.lowerTop+.32,0],[ln,kn.mizzen.crosstrees,0],[-7.55,13.28,0],.25,.55);const Dm=new me;Dm.setAttribute("position",new Xt(Tm,3));const DM=new As(Dm,d0);ua.add(DM,Am,uc);function Im(n,t,e,i,s,o,r){Tc.push({key:n,kind:"quad",anchor:t,halfSpanTop:0,halfSpanBottom:0,dropHeight:0,corners:[t,e,i,s],minSpread:o,maxSpread:r,segX:8,segY:6})}Im("spanker",[ln-.4,wi.innerY+.18,0],[wi.tipX+.39,wi.tipY+.16,0],[an.tipX+.24,an.tipY-.24,0],[ln-.42,an.innerY+.025,0],.15,.5);Im("gaff_topsail",[ln-1.3,an.innerY+.79,0],[an.tipX+.45,an.tipY,0],[ln-.55,kn.mizzen.crosstrees-.55,0],[ln-.55,kn.mizzen.crosstrees-.55,0],.6,.9);const Nm=new se,Ac=[];function fh(n,t,e){const i=t.clone().normalize();let s=e.clone();s=s.sub(i.clone().multiplyScalar(s.dot(i))).normalize();const o=new A().crossVectors(i,s).normalize(),r=new ae;return r.makeBasis(i,s,o),r.setPosition(new A(...n)),r}function IM(n){const t=n.segX,e=n.segY,i=new Float32Array((t+1)*(e+1)*3),s=new Float32Array((t+1)*(e+1)*3),o=[],r=[],a=[];for(let g=0;g<=t;g++)a.push([]);const l=[];if(n.reefRows)for(const g of n.reefRows)l.push(Math.round(g*e));let c;if(n.kind==="square"){c=fh(n.anchor,new A(0,0,1),new A(0,-1,0));const g=g0(n.key)?Math.max(.86,.11*n.dropHeight):.11*n.dropHeight;for(let m=0;m<=e;m++){const x=m/e,v=n.halfSpanTop+(n.halfSpanBottom-n.halfSpanTop)*x,y=x*n.dropHeight;for(let M=0;M<=t;M++){const b=M/t,T=(b-.5)*2*v,_=(m*(t+1)+M)*3;i[_]=T,i[_+1]=y-g*Math.sin(b*Math.PI)*x*x,i[_+2]=0,s[_]=(b-.5)*2*n.halfSpanTop;const w=Math.sin(b*Math.PI),P=Math.abs(Math.sin(b*Math.PI*8));s[_+1]=x*(.125+w*.186+P*.096),s[_+2]=Math.sin(x*Math.PI)*(.086+w*.105+P*.066)+Math.sin(b*Math.PI*3+m)*.027,o.push(b,1-x);const R=.92+.08*Math.sin(b*Math.PI);r.push(R,R,R*.97),a[M].push(_/3)}}}else if(n.kind==="triangle"){const g=n.p0,m=n.p1,x=n.clew,v=new A(m[0]-g[0],m[1]-g[1],m[2]-g[2]);c=fh(g,v,new A(1,0,0));const y=new ae().copy(c).invert(),M=new A(0,0,0),b=new A(...m).applyMatrix4(y),T=new A(...x).applyMatrix4(y);for(let _=0;_<=e;_++){const w=_/e,P=M.clone().lerp(b,w),R=T.clone().lerp(b,w);for(let D=0;D<=t;D++){const U=D/t,z=P.clone().lerp(R,U),L=(_*(t+1)+D)*3;i[L]=z.x,i[L+1]=z.y-.037,i[L+2]=0,s[L]=b.x*w,s[L+1]=-.037-.076*U*(1-w),s[L+2]=Math.sin(w*Math.PI*5+U*3)*.035*U*(1-w),o.push(U,w);const O=.93+.07*(1-U);r.push(O,O,O*.97),a[D].push(L/3)}}}else{const[g,m,x,v]=n.corners,y=new A(m[0]-g[0],m[1]-g[1],m[2]-g[2]),M=new A(v[0]-g[0],v[1]-g[1],v[2]-g[2]);c=fh(g,y,M);const b=new ae().copy(c).invert(),T=D=>new A(...D).applyMatrix4(b),_=T(g),w=T(m),P=T(x),R=T(v);for(let D=0;D<=e;D++){const U=D/e,z=_.clone().lerp(R,U),L=w.clone().lerp(P,U);for(let O=0;O<=t;O++){const X=O/t,B=z.clone().lerp(L,X),tt=(D*(t+1)+O)*3;if(i[tt]=B.x,i[tt+1]=B.y,i[tt+2]=0,n.key==="spanker"){const Q=Math.min(1,U**14+.014*(1-U));s[tt]=z.x+(B.x-z.x)*Q,s[tt+1]=z.y+(B.y-z.y)*Q,s[tt+2]=Math.sin(X*Math.PI*7)*.075*(1-U)}else s[tt]=B.x,s[tt+1]=B.y*.022,s[tt+2]=Math.sin(X*Math.PI*3)*.04*(1-U);o.push(X,U);const Y=.93+.07*Math.sin(X*Math.PI);r.push(Y,Y,Y*.97),a[O].push(tt/3)}}}const h=[];for(let g=0;g<e;g++)for(let m=0;m<t;m++){const x=g*(t+1)+m,v=g*(t+1)+m+1,y=(g+1)*(t+1)+m,M=(g+1)*(t+1)+m+1;h.push(x,y,v,v,y,M)}const u=new me;u.setAttribute("position",new en(i.slice(),3)),u.setAttribute("uv",new Xt(o,2)),u.setAttribute("color",new Xt(r,3)),u.setIndex(h),u.computeVertexNormals();const f=new ye(u,RM);f.receiveShadow=!0,f.frustumCulled=!1;const d=new se;d.matrixAutoUpdate=!1,d.matrix.copy(c),d.add(f),Nm.add(d);const p=[];for(let g=0;g<=t;g++)p.push(g);for(let g=1;g<=e;g++)p.push(g*(t+1)+t);for(let g=t-1;g>=0;g--)p.push(e*(t+1)+g);for(let g=e-1;g>=1;g--)p.push(g*(t+1));return{def:n,group:d,mesh:f,geom:u,base:i,furled:s,nx:t,ny:e,perimeter:p,seamCols:a,reefRowIdx:l,restFrame:c}}for(const n of Tc)Ac.push(IM(n));let Fl=0;for(const n of Ac)Fl+=n.perimeter.length,Fl+=Math.max(0,n.seamCols.length-2)*n.ny,Fl+=n.reefRowIdx.length*n.nx;const Ol=new Float32Array(Fl*2*3),Aa=new me;Aa.setAttribute("position",new en(Ol,3));Aa.setDrawRange(0,0);const NM=new As(Aa,TM),UM=hc.reduce((n,t)=>n+(t.startsWith("fore")?8:6),0),hs=new Float32Array(UM*2*3),x0=new me;x0.setAttribute("position",new en(hs,3));const kM=new As(x0,f0),fc=[];for(const n of Ac){const{def:t,nx:e,ny:i}=n;if(t.yardKey){const s=g0(t.yardKey);for(const o of[-1,1]){const r=i*(e+1)+(o<0?0:e),a=t.anchor[0]-7.8,l=s?[0,.08,o*s.halfSpan*.96]:[a,.95,o*(di(a)-.092)];fc.push({sail:n,corner:r,point:l,yard:s})}}else if(t.kind==="triangle"&&t.clew){const s=t.clew[0]>qe.fore?16.1:t.clew[0]-1.38;for(const o of[-1,1])fc.push({sail:n,corner:e,point:[s,.93,o*(di(s)-.19)]})}}const v0=new me,ta=new en(new Float32Array(fc.length*6),3).setUsage(Na);v0.setAttribute("position",ta);const Um=new As(v0,f0);Um.frustumCulled=!1;function FM(n){let t=0;for(const{sail:e,corner:i,point:s,yard:o}of fc)n<=e.def.minSpread&&!o||(Kn.fromBufferAttribute(e.geom.attributes.position,i).applyMatrix4(e.group.matrix),ta.setXYZ(t++,Kn.x,Kn.y,Kn.z),o?(Kn.set(...s).applyQuaternion(o.mesh.quaternion).add(o.mesh.position),ta.setXYZ(t++,Kn.x,Kn.y,Kn.z)):ta.setXYZ(t++,...s));v0.setDrawRange(0,t),ta.needsUpdate=!0}function OM(){const n=document.createElement("canvas");n.width=256,n.height=160;const t=n.getContext("2d");t.fillStyle="#f2f1ea",t.fillRect(0,0,n.width,n.height),t.strokeStyle="#b5121b",t.lineWidth=20,t.beginPath(),t.moveTo(n.width/2,0),t.lineTo(n.width/2,n.height),t.moveTo(0,n.height/2),t.lineTo(n.width,n.height/2),t.stroke();const e=n.width*.42,i=n.height*.5;t.fillStyle="#17296b",t.fillRect(0,0,e,i),t.strokeStyle="#f2f1ea",t.lineWidth=6,t.beginPath(),t.moveTo(0,0),t.lineTo(e,i),t.moveTo(e,0),t.lineTo(0,i),t.stroke(),t.strokeStyle="#b5121b",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(e,i),t.moveTo(e,0),t.lineTo(0,i),t.stroke(),t.fillStyle="#b5121b",t.fillRect(e*.46,0,e*.08,i),t.fillRect(0,i*.46,e,i*.08);const s=new kp(n);return s.colorSpace=Wn,s}function km(n,t,e,i){const s=new Float32Array((n+1)*(t+1)*3),o=[];for(let l=0;l<=t;l++)for(let c=0;c<=n;c++){const h=(l*(n+1)+c)*3;s[h]=c/n*e,s[h+1]=-(l/t)*i,s[h+2]=0,o.push(c/n,1-l/t)}const r=[];for(let l=0;l<t;l++)for(let c=0;c<n;c++){const h=l*(n+1)+c,u=l*(n+1)+c+1,f=(l+1)*(n+1)+c,d=(l+1)*(n+1)+c+1;r.push(h,f,u,u,f,d)}const a=new me;return a.setAttribute("position",new en(s.slice(),3)),a.setAttribute("uv",new Xt(o,2)),a.setIndex(r),a.computeVertexNormals(),{geom:a,base:s,nx:n,ny:t}}const BM=OM(),zM=new Gt({map:BM,side:tn,roughness:.75}),HM=new Gt({color:11866651,side:tn,roughness:.7}),Fm=km(10,5,2.6,1.5),GM=new ye(Fm.geom,zM),To=new se;To.position.set(an.tipX,an.tipY,0);To.rotation.y=-.36;To.add(GM);const Om=km(18,2,7.5,.22),VM=new ye(Om.geom,HM),Oa=new se;Oa.position.set(qe.main,kn.main.truck+.3,0);Oa.rotation.y=To.rotation.y;Oa.add(VM);const is=new se;is.name="rig";is.add(ua);is.add(Sr,Pm);is.add(Nm);is.add(NM);is.add(kM);is.add(Um);is.add(To);is.add(Oa);function ph(n,t,e){if(t<=n)return e>=t?1:0;const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Kn=new A,WM=new A,XM=new A,qM=new ae,YM=new ae;function mh(n,t){return Kn.set(0,-.08,t*n.halfSpan).applyQuaternion(n.mesh.quaternion).add(n.mesh.position)}function $M(){function n(t,e,i,s,o=.36){const r=Math.min(1.2,Math.max(0,s/18)),a=.082*r,l=1.1+r*2.4,c=Math.min(.6,Math.max(-.6,i)),h=XM.set(Math.cos(o),0,Math.sin(o)),u=Math.atan2(h.z,-h.x)*ph(0,.22,Math.abs(h.z))*Math.min(1,r*2),f=Xe.clamp(u*.415,-.44,.44)*ph(.15,.5,e);Sr.rotation.y=f,To.position.set(ln+ha*Math.cos(f),an.tipY,-ha*Math.sin(f));const d=(wi.tipX-ln)*.79;for(const b of[0,2])dc.setXYZ(b,ln+d*Math.cos(f),wi.innerY+(wi.tipY-wi.innerY)*.79,-d*Math.sin(f));dc.needsUpdate=!0;const p=ip(e);for(const b of hc){const T=un[b];T.mesh.rotation.y=c*(b.startsWith("main")?Mo.main.turn:Mo.fore.turn);const _=b.endsWith("_topsail")?p:0;T.truss.position.y=T.mesh.position.y=T.y-_}for(let b=0;b<cc.length;b++){const T=cc[b],_=un[T.yardKey];uc.setMatrixAt(b,YM.compose(mh(_,T.side),_.mesh.quaternion,_.mesh.scale))}uc.instanceMatrix.needsUpdate=!0;let g=0;for(const b of Ac){let T=1;const _=ph(b.def.minSpread,b.def.maxSpread,e),w=b.group.matrix,P=b.def.yardKey?un[b.def.yardKey]:void 0,R=P?Math.abs(Math.sin(P.mesh.rotation.y)):0,D=P?gs*Math.cos(P.mesh.rotation.y):0,U=P&&P.mastXpos>0?"fore":"main",z=kn[U].lowerTop,L=(Ta[U]+uo-.84)/(z-.76);if(P)T-=(P.y-P.mesh.position.y)/b.def.dropHeight,w.makeRotationY(P.mesh.rotation.y).multiply(b.restFrame).setPosition(P.mesh.position);else if(b.def.kind==="triangle")w.multiplyMatrices(b.restFrame,qM.makeRotationX(u*.16*_));else{const[q,rt]=b.def.anchor;w.makeRotationY(f).multiply(b.restFrame).setPosition(ln+(q-ln)*Math.cos(f),rt,-(q-ln)*Math.sin(f))}b.group.matrixWorldNeedsUpdate=!0;const O=b.geom.attributes.position,X=O.array,tt=WM.setFromMatrixColumn(w,2).dot(h),Y=Math.sign(tt||1)*Math.max(.22,Math.abs(tt)),Q=1+(1-Math.abs(Y))*1.6,it=(b.def.kind==="square"?b.def.dropHeight*.28:.68)*(.55+.45*r)*Y;for(let q=0;q<=b.ny;q++)for(let rt=0;rt<=b.nx;rt++){const Lt=(q*(b.nx+1)+rt)*3,Mt=b.base[Lt],Nt=b.base[Lt+1],we=b.furled[Lt],qt=b.furled[Lt+1],le=b.furled[Lt+2],de=we+(Mt-we)*_,j=qt+(Nt*T-qt)*_,ft=rt/b.nx,dt=q/b.ny,bt=Math.sin(Math.PI*dt),xt=Math.sin(Math.PI*ft),Ft=b.def.kind==="square"?bt*(.7+.3*xt):b.def.kind==="triangle"?(.27+bt*.73)*(1-dt)*(xt+ft*.84*bt):bt*(.82*xt+ft*.45),Ot=.78+.22*dt,ue=ft*2.3+dt*1.6+t*l,ne=(Math.sin(ue)*a+Math.sin(ue*2.3+rt)*a*.35)*Q,be=it*_*(.55+.45*bt)*Ft*Ot*T,k=(rt%2?-.018:.018)*r,te=b.def.kind==="square"?k*bt*(1-xt*.42):0;let ce=le*(1-_)+be+(ne*Ft+te)*_;if(P){const ht=(.84+L*(z-P.mesh.position.y+j))*R-D+.05,Pe=1.16-D,Bt=Math.max(ht,Pe,.17-.27*j,-.27,.17-.41*(b.def.dropHeight*T-j)),Zt=.17+.39*j;ce=Xe.clamp(ce+.17,Bt,Zt)}X[Lt]=de,X[Lt+1]=j,X[Lt+2]=ce}O.needsUpdate=!0,b.geom.computeVertexNormals();const At=b.group.matrix,Dt=q=>{const rt=q*3;Kn.set(X[rt],X[rt+1],X[rt+2]).applyMatrix4(At),Ol[g++]=Kn.x,Ol[g++]=Kn.y,Ol[g++]=Kn.z};for(let q=0;q<b.perimeter.length;q++)Dt(b.perimeter[q]),Dt(b.perimeter[(q+1)%b.perimeter.length]);for(let q=1;q<b.seamCols.length-1;q++){const rt=b.seamCols[q];for(let gt=0;gt<rt.length-1;gt++)Dt(rt[gt]),Dt(rt[gt+1])}for(const q of b.reefRowIdx)for(let rt=0;rt<b.nx;rt++)Dt(q*(b.nx+1)+rt),Dt(q*(b.nx+1)+rt+1)}Aa.attributes.position.needsUpdate=!0,Aa.setDrawRange(0,g/3),FM(e);let m=0;for(const b of hc){const T=un[b],_=T.braceLead;for(const{side:w,lift:P,block:R,pin:D}of Cu[b])hs.set(P,m),mh(T,w).toArray(hs,m+3),Kn.toArray(hs,m+6),m+=9,_&&(mh(_,w).toArray(hs,m),Kn.toArray(hs,m+3),m+=6),hs.set(R,m),hs.set(R,m+3),hs.set(D,m+6),m+=9}x0.attributes.position.needsUpdate=!0;const x=(b,T,_,w)=>{const P=b.geom.attributes.position,R=P.array;for(let D=0;D<=b.ny;D++)for(let U=0;U<=b.nx;U++){const L=(D*(b.nx+1)+U)*3,O=U/b.nx,X=b.base[L],B=b.base[L+1],tt=(1-r*w)*-.18*O*O,Y=Math.sin(O*6-t*(2.2+r*3.5))*T*O*(.3+r),Q=Math.sin(O*10-t*(3.1+r*4.2)+1.7)*T*.4*O;R[L]=X,R[L+1]=B+tt,R[L+2]=(Y+Q)*_}P.needsUpdate=!0,b.geom.computeVertexNormals()},v=-o,y=o+f,M=Math.sin(y);To.rotation.y=Math.cos(y)>0&&Math.abs(M)<Math.sin(.48)?f-(M<0?-.48:.48):v,Oa.rotation.y=v,x(Fm,.22,1,.7),x(Om,.14,1,.85)}return{root:is,update:n}}const gn=new xe,Nn=new xe,qo=new xe,ZM=new St,gh=2170395;function yf(n,t){const e=new Jn(n,new Gt({roughness:.91}),t);return e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.instanceMatrix.setUsage(Na),e.count=0,e}function Ye(n,t,e,i,s,o,r,a,l,c=0,h=0){qo.position.set(i,s,o),qo.rotation.set(h,0,c),qo.scale.set(r,a,l),qo.updateMatrix(),qo.matrix.premultiply(t.matrix),n.setMatrixAt(n.count,qo.matrix),n.setColorAt(n.count,ZM.setHex(e)),n.count++}class KM{root=new se;fur=yf(new Te(1,10,7),288);ears=yf(new yr(1,1,5),12);constructor(){this.root.add(this.fur,this.ears)}model(t,e){const{id:i,x:s,z:o,yaw:r,coat:a,bib:l,size:c,pose:h}=t,u=h==="rest",f=h==="feed",d=h==="trot",p=d?Math.sin(t.phase):0,g=Math.sin(e*2+i*1.3),m=i===5,x=u?.197:.462+.023*p*p;gn.position.set(s,x*c,o),gn.rotation.set(0,r,0),gn.scale.setScalar(c),gn.updateMatrix();const v=this.fur;Ye(v,gn,a,0,.006,0,.421,.157+.003*g,.148),Ye(v,gn,l,.112,-.061,0,.268,.124,.14),Ye(v,gn,a,-.254,-.012,0,.189,.166,.158),Ye(v,gn,a,.19,.021,0,.184,.179,.151);for(const b of[-1,1])for(const T of[-1,1]){const _=p*b*T,w=T*.24,P=w+(u?.196:.02+_*.114),R=-x+.041+Math.max(0,-b*T*Math.cos(t.phase))*(d?.063:0),D=u?.11:T<0?.042:-.014;Ye(v,gn,a,w+D*.5,R*.26,b*.092,.081,u?.079:.166,.073,.12*T+.21*_),Ye(v,gn,l,(P+w)/2+D,R*.65,b*.092,u?.144:.044,u?.05:.158,.044,u?0:.33*_-D*4),Ye(v,gn,l,P,R,b*.092,.073,.042,.047)}const y=u?-.26:f?-1.12+g*.045:.33+.043*g;f&&(Ye(v,gn,4408389,.446,-x+.033,0,.125,.047,.125),Ye(v,gn,9655606,.446,-x+.067,0,.102,.026,.102)),Nn.position.set(.243,u?-.01:f?.016:.041,0),Nn.rotation.set(0,(u?.08:.32)*Math.sin(.73*e+i*3),y),Nn.updateMatrix(),Nn.matrix.premultiply(gn.matrix),Ye(v,Nn,l,.093,-.001,0,.161,.141,.134,.23),Ye(v,Nn,a,.139,.058,0,.174,.129,.118,.25),Ye(v,Nn,a,.251,.101,0,.148,.132,.136),Ye(v,Nn,l,.347,.031,0,.127,.058,.073,-.36),Ye(v,Nn,gh,.457,.009,0,.037,.036,.046),Ye(v,Nn,gh,.406,-.012,0,.046,.009,.06,-.21);for(const b of[-1,1])Ye(v,Nn,l,.296,.052,.085*b,.09,.07,.049,-.3),Ye(v,Nn,gh,.358,.105,.092*b,.019,u?.005:.017,.017),u||Ye(v,Nn,16578276,.371,.111,.103*b,.004,.004,.004),Ye(v,Nn,14730143,.343,.144,.087*b,.028,.012,.018,-.24),m?Ye(v,Nn,a,.192,.069,b*.12,.074,.131,.036,-.5):Ye(this.ears,Nn,a,.216,.247,.081*b,.065,.153,.051,.17,b*.26);Ye(v,Nn,8078898,.123,.05,0,.028,.147,.144,.23);const M=Math.sin(e*(d?8:3.5)+i)*(u?.018:.068);u||m?(Ye(v,gn,a,-.469,u?-.046:-.065,M,.195,.052,.058,.48),Ye(v,gn,l,-.638,u?-.118:-.179,M*1.9,.119,.041,.052,u?.15:.62)):(Ye(v,gn,a,-.407,.12,M,.081,.166,.075,.17),Ye(v,gn,a,-.416,.208,M*1.28,.092,.079,.066,-.45),Ye(v,gn,l,-.342,.244,M*1.5,.144,.061,.068,.27),Ye(v,gn,l,-.216,.236,M*1.6,.071,.049,.058,-.48))}update(t,e,i,s){this.fur.count=this.ears.count=0;for(const o of t)o.z*i<=s&&this.model(o,e);for(const o of[this.fur,this.ears])o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}const po=new xe,JM=["lower","hold"],QM=new St(16760168),jM=new St(10330264),wf=new St(14873343),El=new St;function xh(n,t,e,i=!1){const s=new _r({map:n,depthWrite:!1,transparent:!0,opacity:e,blending:i?pa:sr,side:tn,forceSinglePass:!0}),o=new Jn(new Fn(1,1),s,t);return o.count=0,o.frustumCulled=!1,o.renderOrder=3,o.instanceMatrix.setUsage(Na),o}function Yo(n,t,e,i,s,o,r){po.position.set(t,e,i),po.scale.set(s,o,1),po.updateMatrix(),n.setMatrixAt(n.count,po.matrix),n.setColorAt(n.count,r),n.count++}class t4{root=new se;shadow;smoke;glow;hearth=new _s(16746548,0,3.9,1.6);lamps=[new _s(16760438,0,5.4,1.52),new _s(16760438,0,5.4,1.52)];face=new wn;fittings;constructor(t){this.fittings=t;const e=En(64,64,s=>{const o=s.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"#fffffffa"),o.addColorStop(.33,"#ffffff91"),o.addColorStop(.73,"#ffffff1e"),o.addColorStop(1,"#ffffff00"),s.fillStyle=o,s.fillRect(0,0,64,64)}),i=En(128,128,s=>{const o=on(993);for(let r=0;r<56;r++){const a=r*2.39,l=o()*39,c=64+Math.cos(a)*l,h=64+Math.sin(a)*l,u=s.createRadialGradient(c,h,0,c,h,17+o()*12);u.addColorStop(0,"#ffffff9d"),u.addColorStop(1,"#ffffff00"),s.fillStyle=u,s.fillRect(0,0,128,128)}});this.shadow=xh(e,70,.58),this.shadow.material.color.set(1773842),this.smoke=xh(i,44,.136),this.glow=xh(e,116,.21,!0),this.hearth.position.set(-4.48,ee.hold+.54,-.7),this.root.add(this.shadow,this.smoke,this.glow,this.hearth,...this.lamps)}lanterns(t,e,i,s,o,r,a){const l=.95+.043*Math.sin(e*8)+.03*Math.sin(e*11.9),c=s||i==="all"||i==="hold";this.hearth.intensity=c&&-.7*r<=o&&a?1.56*l:0;for(const f of JM)if(!(i!==f&&i!=="all"&&!s))for(const d of this.fittings[f].lamps)d.z*r>o||Yo(this.glow,d.x,d.y,d.z,.84*l,1.12*l,QM);const h=i==="hold"?"hold":"lower",u=this.fittings[h].lamps;for(let f=0;f<this.lamps.length;f++){const d=this.lamps[f];if(d.intensity=0,i==="upper")continue;let p=1/0,g;for(const m of u){if(m.z*r>o||f&&m.equals(this.lamps[0].position))continue;const x=s?m.distanceToSquared(t):Math.abs(m.x-(f===0?-9.9:5.5));x<p&&(g=m,p=x)}g&&(d.position.copy(g),d.intensity=(s?4.4:h==="lower"?1.94:2.89)*l)}}update(t,e,i,s,o,r,a,l,c,h,u,f){this.glow.count=this.smoke.count=this.shadow.count=0;for(const d of i){if(d.y!==ee[d.deck]||d.pose==="sleep"||d.pose==="climb")continue;const p=d.pose==="kneel"?1.04:.86,g=d.pose==="sit"?.37:.048;po.rotation.set(-Math.PI/2,d.yaw,0,"YXZ"),Yo(this.shadow,d.x+g*Math.sin(d.yaw),d.y+.011,d.z+g*Math.cos(d.yaw),p,d.pose==="walk"?1.05:p,El.setScalar(1))}for(const d of s)d.z*h>c||(po.rotation.set(-Math.PI/2,d.yaw,0,"YXZ"),Yo(this.shadow,d.x,.011,d.z,.79*d.size,1.29*d.size,El.setScalar(1)));if(this.face.copy(e.quaternion).invert().multiply(t.quaternion),po.quaternion.copy(this.face),this.lanterns(t.position,r,a,l,c,h,u),f&&(l||a==="lower"||a==="all")&&c>=0)for(let d=0;d<7;d++){const p=(r*.39+d/7)%1,g=.105+p*.29;Yo(this.glow,9.85+p*.081*Math.sin(d),ee.lower+1.25+p*.651,-.4+Math.sin(7*p+d)*.066,g,g*1.6,El.copy(wf).multiplyScalar((1-p)**2))}if(a==="all"||a==="upper"){const d=Math.min(1,Math.max(0,(4-o.temperature)*.18));for(const p of i){if(!d||p.deck!=="upper"||p.pose==="climb"||p.pose==="kneel"||p.y<0)continue;const g=(r*(1+p.station.effort*.48)+p.id*2.362)%4.14;if(g>.94)continue;const m=.052+g*.41,x=g*o.apparentWind*.074;Yo(this.glow,p.x+.155*Math.sin(p.yaw)+x*Math.cos(o.apparentAngle),p.y+1.54+g*.128,p.z+.155*Math.cos(p.yaw)+x*Math.sin(o.apparentAngle),m,m*.86,El.copy(wf).multiplyScalar(d*(1-g)))}f&&c>=0&&this.plume(10.35,1.38,0,o,r,1.06),u&&c>=.5*h&&this.plume(-4.5,.49,.5,o,r+.3,.64)}for(const d of[this.shadow,this.smoke,this.glow])d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0))}plume(t,e,i,s,o,r){for(let a=0;a<22;a++){const l=(o*.43+a/22)%1,c=s.apparentWind*.69*l**1.32,h=r*(.17+l*1.4),u=1.07*Math.sqrt(l)+.173*Math.sin(a*19.7)*l;Yo(this.smoke,t+c*Math.cos(s.apparentAngle),e+u,i+c*Math.sin(s.apparentAngle)+.21*l*Math.sin(a*7.63),h,h,jM)}}}const e4=[[0,4,7,9,7,4,2,4,0,4,7,12,9,null,7,null,5,2,5,9,7,4,2,4,0,2,4,2,0,null,0,null],[12,11,9,7,9,12,14,null,11,7,4,7,9,null,7,null,5,9,7,5,4,7,2,4,5,2,-1,2,0,null,0,null]],Bm=.245;function pc(n){return Math.sin(Math.PI*n/Bm)}class n4{note=0;next=0;wave;sound;play(t,e){const i=t.currentTime;if(!e){this.next&&(this.sound.gain.setTargetAtTime(0,i,.039),this.next=0,this.note=0);return}if(!this.wave){this.wave=t.createPeriodicWave(new Float32Array(12),new Float32Array([0,1,.59,.41,.21,.19,.21,.125,.092,.052,.034,.01])),this.sound=t.createGain(),this.sound.gain.value=0;const d=t.createBiquadFilter();d.type="peaking",d.frequency.value=535,d.gain.value=3.1,this.sound.connect(d).connect(t.destination)}if(this.next||this.sound.gain.setTargetAtTime(.073,i,.068),this.next>i+.084)return;const s=e4[Math.floor(this.note/64)%2],o=this.note%32,r=s[o],a=s[o+1]===null?2:1,l=Math.max(i,this.next),c=l+a*Bm,h=293.665*2**(r/12),u=t.createOscillator(),f=t.createGain();u.setPeriodicWave(this.wave),u.frequency.setValueAtTime(h*.994,l),u.frequency.linearRampToValueAtTime(h,l+.028);for(let d=1;d<=a*4;d++)u.frequency.linearRampToValueAtTime(h*(1+.0027*Math.sin(d*1.87)),l+.028+d*.049);f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(o%4===0?1:.79,l+.028),f.gain.linearRampToValueAtTime(.56,c-.067),f.gain.linearRampToValueAtTime(0,c+.019),u.connect(f).connect(this.sound),u.start(l),u.stop(c+.03),this.note+=a,this.next=c}}const Ae={footH:.07,shin:.44,thigh:.44,pelvis:.14,torso:.36,neck:.07,headR:.095,shoulderW:.19,hipW:.11,upperArm:.27,foreArm:.25},vh=Ae.footH+Ae.shin+Ae.thigh,i4=new wn().setFromEuler(new ai(0,Math.PI/2,Math.PI/2,"ZYX")),s4=new A(0,1,0),bf=new wn,Sf=new wn;function Ef(n,t){const e=new xe;e.position.set(t*Ae.shoulderW,-.02,.01),n.add(e);const i=new xe;i.position.set(0,-.27,0),e.add(i);const s=new xe;return s.position.set(0,-.25,0),i.add(s),{shoulder:e,elbow:i,wrist:s}}function Tf(n,t){const e=new xe;e.position.set(t*Ae.hipW,0,0),n.add(e);const i=new xe;i.position.set(0,-.44,0),e.add(i);const s=new xe;return s.position.set(0,-.44,0),i.add(s),{hip:e,knee:i,ankle:s}}function o4(){const n=new xe,t=new xe;n.add(t);const e=new xe;t.add(e);const i=new xe;i.position.set(0,Ae.pelvis,0),e.add(i);const s=new xe;s.position.set(0,Ae.torso,0),i.add(s);const o=new xe;o.position.set(0,Ae.neck+Ae.headR,0),s.add(o);const r=Ef(s,-1),a=Ef(s,1),l=Tf(e,-1),c=Tf(e,1);return{root:n,anchor:t,hips:e,spine:i,chest:s,head:o,shoulderL:r.shoulder,elbowL:r.elbow,wristL:r.wrist,shoulderR:a.shoulder,elbowR:a.elbow,wristR:a.wrist,hipL:l.hip,kneeL:l.knee,ankleL:l.ankle,hipR:c.hip,kneeR:c.knee,ankleR:c.ankle}}function Af(n){return Math.acos(n<-1?-1:n>1?1:n)}function Rf(n){const t=Ae.thigh,e=Ae.shin,i=t+e-.002,s=Math.min(Math.max(n-Ae.footH,.05),i),o=Af((t*t+e*e-s*s)/(2*t*e)),r=Math.PI-o;return{hipAngle:Af((t*t+s*s-e*e)/(2*t*s)),kneeAngle:r}}function r4(n,t,e){const i=t.id*2.399963%(Math.PI*2),s=Math.sin(e*.6+i),o=Math.sin(e*1.3+i*1.7);if(n.root.position.set(t.x,t.y,t.z),n.anchor.position.set(0,0,0),n.anchor.rotation.set(0,0,0),n.root.rotation.set(0,t.yaw,0),n.hips.position.set(0,vh,0),n.spine.rotation.set(o*.015,0,0),n.chest.rotation.set(0,0,0),n.head.rotation.set(0,0,0),n.shoulderL.rotation.set(.08,0,-.09),n.shoulderR.rotation.set(.08,0,.09),n.elbowL.rotation.set(-.24,0,0),n.elbowR.rotation.set(-.24,0,0),n.wristL.rotation.set(0,0,0),n.wristR.rotation.set(0,0,0),n.hipL.rotation.set(0,0,.025+s*.015),n.hipR.rotation.set(0,0,-.025-s*.015),n.kneeL.rotation.set(.04,0,0),n.kneeR.rotation.set(.04,0,0),n.ankleL.rotation.set(0,0,0),n.ankleR.rotation.set(0,0,0),t.pose==="sleep"){bf.setFromAxisAngle(s4,t.yaw),Sf.copy(bf).multiply(i4),n.root.quaternion.copy(Sf),n.anchor.position.set(0,-.876,0),n.spine.rotation.x=.135,n.hipL.rotation.set(-.237,0,.064),n.hipR.rotation.set(-.229,0,-.064),n.kneeL.rotation.x=.375,n.kneeR.rotation.x=.36,n.shoulderL.rotation.set(-.153,0,.29),n.shoulderR.rotation.set(-.142,0,-.292),n.elbowL.rotation.set(-.55,0,.41),n.elbowR.rotation.set(-.57,0,-.48),n.head.rotation.y=.25,n.head.rotation.x=.1+o*.01,n.root.updateMatrixWorld(!0);return}switch(t.pose){case"stand":{if(n.head.rotation.y=Math.sin(e*.25+i)*.12,n.head.rotation.x=Math.sin(e*.33+i)*.04,t.station.activity==="steer")n.shoulderL.rotation.x=-.97+.08*s,n.shoulderR.rotation.x=-.97-.08*s,n.shoulderL.rotation.z=-.39,n.shoulderR.rotation.z=.39,n.elbowL.rotation.x=-.9,n.elbowR.rotation.x=-.9,n.wristL.rotation.z=.3,n.wristR.rotation.z=-.3;else if(t.station.activity==="service")n.shoulderL.rotation.set(-.55,0,.3),n.shoulderR.rotation.set(-.55,0,-.3),n.elbowL.rotation.x=-1.85,n.elbowR.rotation.x=-1.85;else if(t.station.activity==="guard"||t.station.activity==="inspect")n.spine.rotation.x=-.03,t.station.activity==="inspect"&&(n.head.rotation.y=Math.sin(e*.35+i)*.4,n.head.rotation.x=.08);else if(t.station.activity==="teach"){const r=Math.max(0,Math.sin(e*.9+i));n.shoulderL.rotation.set(-.85,0,.22),n.elbowL.rotation.x=-1.55,n.shoulderR.rotation.set(-.5-r*.4,0,-.35),n.elbowR.rotation.x=-.9-r*.3,n.head.rotation.y=Math.sin(e*.4+i)*.2,n.head.rotation.x=.1}else if(t.station.activity==="signal"){const r=e*1.1+i;n.shoulderL.rotation.set(-1.9+Math.sin(r)*.4,0,.5),n.shoulderR.rotation.set(-.5+Math.sin(r+1.4)*.4,0,-.9),n.elbowL.rotation.x=-.1,n.elbowR.rotation.x=-.15,n.head.rotation.x=0}else if(t.station.activity==="lead"){const r=Math.sin(e*1.3+i);n.spine.rotation.x=.1+Math.max(0,r)*.2,n.shoulderR.rotation.set(-.3+r*.9,0,-.25),n.elbowR.rotation.x=-.2+Math.max(0,-r)*.5,n.shoulderL.rotation.set(-.15,0,.1),n.elbowL.rotation.x=-.3,n.head.rotation.x=.1+Math.max(0,r)*.1}else if(t.station.activity==="drink"){const r=Math.max(0,Math.sin(e*.8+i));n.shoulderR.rotation.set(-1.3-r*.5,0,-.15),n.elbowR.rotation.x=-1.6-r*.7,n.head.rotation.x=-.1-r*.25}break}case"look":{n.hipL.rotation.z=-.09,n.hipR.rotation.z=.03,t.station.activity==="observe"||t.station.activity==="survey"||t.station.activity==="sextant"?(n.head.rotation.y=.07,n.shoulderR.rotation.set(-.98,0,-.19),n.elbowR.rotation.set(-2.15,0,-.36),n.shoulderL.rotation.set(-1.47,0,.36),n.elbowL.rotation.set(-1.04,0,.27)):t.id%3===0?(n.head.rotation.y=Math.sin(e*.15+i)*.35,n.head.rotation.x=-.1,n.shoulderR.rotation.set(-1.3,0,-.5),n.elbowR.rotation.set(-1.9,0,.3)):(n.head.rotation.y=Math.sin(e*.18+i)*.5,n.head.rotation.x=-.08);break}case"salute":{n.shoulderR.rotation.set(-1.44,0,.29),n.elbowR.rotation.set(-2.17,0,-.61),n.wristR.rotation.x=-.2,n.head.rotation.x=-.02;break}case"walk":{const r=t.stride*4.64+i,a=Math.sin(r),l=Math.sin(r+Math.PI);n.hipL.rotation.x=-a*.55,n.hipR.rotation.x=-l*.55,n.kneeL.rotation.x=.18+Math.max(0,a)*1,n.kneeR.rotation.x=.18+Math.max(0,l)*1,n.shoulderL.rotation.x=-l*.5,n.shoulderR.rotation.x=-a*.5,n.elbowL.rotation.x=-.3-Math.max(0,l)*.4,n.elbowR.rotation.x=-.3-Math.max(0,a)*.4,t.station.activity==="service"?(n.shoulderL.rotation.set(-.55,0,.3),n.shoulderR.rotation.set(-.55,0,-.3),n.elbowL.rotation.x=-1.85,n.elbowR.rotation.x=-1.85):t.fuel>0&&(n.shoulderR.rotation.set(-.25,0,-.1),n.elbowR.rotation.x=-1.35,n.chest.rotation.z=.06),n.chest.rotation.y=-a*.09,n.anchor.position.y=Math.abs(Math.sin(r))*.028,n.head.rotation.y=Math.sin(e*.2+i)*.08;break}case"climb":{const r=t.stride*8.35+i,a=Math.sin(r),l=Math.sin(r+Math.PI);n.spine.rotation.x=.28,n.shoulderL.rotation.x=-2.2-Math.max(0,a)*.6,n.shoulderR.rotation.x=-2.2-Math.max(0,l)*.6,n.elbowL.rotation.x=-.3-Math.max(0,-a)*.7,n.elbowR.rotation.x=-.3-Math.max(0,-l)*.7,n.hipL.rotation.x=-.5-Math.max(0,l)*.7,n.hipR.rotation.x=-.5-Math.max(0,a)*.7,n.kneeL.rotation.x=.7+Math.max(0,l)*.9,n.kneeR.rotation.x=.7+Math.max(0,a)*.9,n.head.rotation.x=-.12,n.wristL.rotation.z=.25,n.wristR.rotation.z=-.25;break}case"work":{const r=e*2.4+i;n.chest.rotation.y=Math.sin(r)*.12;{const l=vh-.07;n.hips.position.y=l;const c=Rf(l);n.hipL.rotation.x=-c.hipAngle,n.hipR.rotation.x=-c.hipAngle,n.kneeL.rotation.x=c.kneeAngle,n.kneeR.rotation.x=c.kneeAngle}const a=t.station.activity;if(a==="carpentry"){const l=Math.sin(r*1.5);n.spine.rotation.x=.55+Math.max(0,l)*.08,n.shoulderL.rotation.set(-.85-l*.25,0,.12),n.shoulderR.rotation.set(-.85-l*.25,0,-.12),n.elbowL.rotation.x=-.35-Math.max(0,-l)*.5,n.elbowR.rotation.x=-.35-Math.max(0,-l)*.5,n.head.rotation.x=.3}else if(a==="splice"){const l=Math.sin(r*1.8);n.spine.rotation.x=.45,n.shoulderL.rotation.set(-.95,0,.3+l*.1),n.shoulderR.rotation.set(-.95,0,-.3-l*.1),n.elbowL.rotation.x=-1.1,n.elbowR.rotation.x=-1.1,n.wristL.rotation.z=l*.3,n.wristR.rotation.z=-l*.3,n.head.rotation.x=.35}else if(a==="windlass")n.spine.rotation.x=.3-.14*Math.sin(e*1.83),n.head.rotation.x=.24;else if(a==="pump"){const l=-Math.sin(e*3.1),c=Math.max(0,l);n.spine.rotation.x=.3+c*.15,n.shoulderL.rotation.x=-.6-c*.7,n.shoulderR.rotation.x=-.6-c*.7,n.elbowL.rotation.x=-.3-(1-c)*.6,n.elbowR.rotation.x=-.3-(1-c)*.6,n.head.rotation.x=.15}else if(a==="melt"||a==="cook"){const l=e*1.6+i;n.spine.rotation.x=.4,n.shoulderR.rotation.set(-.8,0,-.1),n.elbowR.rotation.set(-.9+Math.sin(l)*.2,0,Math.cos(l)*.2),n.shoulderL.rotation.set(-.5,0,.2),n.elbowL.rotation.x=-.5,n.head.rotation.x=.25}else if(a==="tend"){const l=Math.sin(r*1.4);n.spine.rotation.x=.5+Math.max(0,l)*.1,n.shoulderR.rotation.set(-.55-Math.max(0,l)*.5,0,-.08),n.elbowR.rotation.x=-.25-Math.max(0,-l)*.6,n.shoulderL.rotation.set(-.4,0,.15),n.elbowL.rotation.x=-.45,n.head.rotation.x=.3}else if(a==="draw"){const l=Math.max(0,Math.sin(r*1.3));n.spine.rotation.x=.45-l*.1,n.shoulderL.rotation.set(-.9+l*.2,0,.18),n.shoulderR.rotation.set(-.9+l*.2,0,-.18),n.elbowL.rotation.x=-.9,n.elbowR.rotation.x=-.9,n.head.rotation.x=.2}else n.spine.rotation.x=.62,n.shoulderL.rotation.x=-1.05+Math.sin(r)*.2,n.shoulderR.rotation.x=-1.05-Math.sin(r)*.2,n.shoulderL.rotation.z=.15,n.shoulderR.rotation.z=-.15,n.elbowL.rotation.x=-.55,n.elbowR.rotation.x=-.55,n.head.rotation.x=.35;break}case"haul":{const r=e*1.7+i,a=Math.sin(r),l=(1-a)/2;n.spine.rotation.x=t.station.activity==="reef"?.322-.093*a:.12-a*.34,n.shoulderL.rotation.x=-.5-l*1.25,n.shoulderR.rotation.x=-.5-l*1.25,n.shoulderL.rotation.z=.08,n.shoulderR.rotation.z=-.08,n.elbowL.rotation.x=-.25-(1-l)*1.45,n.elbowR.rotation.x=-.25-(1-l)*1.45;{const c=vh-.05;n.hips.position.y=c;const h=Rf(c);n.hipL.rotation.x=-h.hipAngle-.05,n.hipR.rotation.x=-h.hipAngle-.05,n.kneeL.rotation.x=h.kneeAngle,n.kneeR.rotation.x=h.kneeAngle}n.hipL.rotation.z=.12,n.hipR.rotation.z=-.12,n.head.rotation.x=.1-a*.05,n.wristL.rotation.z=.2,n.wristR.rotation.z=-.2;break}case"sit":{n.hips.position.y=.54,n.hipL.rotation.x=-1.51,n.hipR.rotation.x=-1.48,n.kneeL.rotation.x=1.53,n.kneeR.rotation.x=1.58;const r=t.station.activity;if(r==="fiddle")n.spine.rotation.x=.082,n.head.rotation.z=.21,n.head.rotation.y=-.27,n.head.rotation.x=.14+pc(e)*.029;else if(r==="listen")n.spine.rotation.x=.19,n.head.rotation.y=Math.sin(.55*e+i)*.46,n.head.rotation.x=.081+pc(e)*.051,n.shoulderL.rotation.x=-.38,n.shoulderR.rotation.x=-.36,n.elbowL.rotation.x=-.63,n.elbowR.rotation.x=-.79;else if(r==="meal"){const a=Math.max(0,Math.sin(e*1.7+i));n.spine.rotation.x=.31+o*.05-a*.16,n.shoulderL.rotation.x=-1.17,n.shoulderR.rotation.x=-1.18+.133*Math.sin(e*1.7+i),n.elbowL.rotation.x=-.74,n.elbowR.rotation.x=-.74-.1*Math.sin(e*1.7+i)-a*1.47,n.elbowR.rotation.z=-.18-a*.23,n.head.rotation.y=s*.18,n.head.rotation.x=.16+.07*o}else if(r==="drink"){const a=Math.max(0,Math.sin(e*.8+i));n.spine.rotation.x=.1,n.shoulderL.rotation.x=-.3,n.elbowL.rotation.x=-.6,n.shoulderR.rotation.set(-1.25-a*.5,0,-.15),n.elbowR.rotation.x=-1.55-a*.7,n.head.rotation.x=-.1-a*.25}else if(r==="read")n.spine.rotation.x=.28,n.shoulderL.rotation.set(-1.02,0,.22),n.shoulderR.rotation.set(-1,0,-.22),n.elbowL.rotation.x=-1.55,n.elbowR.rotation.x=-1.55,n.wristL.rotation.x=.15,n.wristR.rotation.x=.15,n.head.rotation.x=.42+o*.02,n.head.rotation.y=Math.sin(e*.3+i)*.06;else if(r==="write"||r==="lesson"){const a=Math.sin(e*2.1+i),l=r==="lesson";n.spine.rotation.x=.3,n.shoulderL.rotation.set(l?-1.05:-.86,0,.26),n.shoulderR.rotation.set(-.95,0,-.1+a*.05),n.elbowL.rotation.x=l?-1.65:-1.5,n.elbowR.rotation.x=-1.35,n.wristR.rotation.x=-.2+a*.12,n.head.rotation.x=l?.34:.38,n.head.rotation.y=-.1}else if(r==="play"){const a=Math.max(0,Math.sin(e*1.1+i));n.spine.rotation.x=.26+a*.05,n.shoulderL.rotation.set(-.95,0,.3),n.shoulderR.rotation.set(-1.05-a*.25,0,-.26),n.elbowL.rotation.x=-1.35,n.elbowR.rotation.x=-1.2-a*.3,n.head.rotation.x=.3,n.head.rotation.y=s*.1}else if(r==="stitch"){const a=Math.max(0,Math.sin(e*2.1+i));n.spine.rotation.x=.33,n.shoulderL.rotation.set(-.8,0,.3),n.shoulderR.rotation.set(-.95-a*.3,0,-.16),n.elbowL.rotation.x=-1.4,n.elbowR.rotation.x=-1.1-a*.5,n.wristR.rotation.x=a*.3,n.head.rotation.x=.4}else n.spine.rotation.x=.22+o*.04,n.shoulderL.rotation.x=-.3,n.shoulderR.rotation.x=-.3,n.elbowL.rotation.x=-.6,n.elbowR.rotation.x=-.6,n.head.rotation.y=s*.2,n.head.rotation.x=.05;break}case"kneel":{const r=t.station.activity;if(n.hips.position.y=Ae.thigh+.096,n.hipL.rotation.x=-1.512,n.kneeL.rotation.x=1.512,n.hipR.rotation.x=0,n.kneeR.rotation.x=Math.PI/2,n.ankleR.rotation.x=-1.46,r==="scrub"){const a=Math.sin(e*2.8+i);n.spine.rotation.x=.95+Math.abs(a)*.08,n.shoulderR.rotation.set(-1.25,0,-.15+a*.35),n.elbowR.rotation.x=-.5,n.shoulderL.rotation.set(-1.1,0,.25),n.elbowL.rotation.x=-.3,n.head.rotation.x=-.1}else if(r==="treat"){const a=Math.sin(e*1.6+i);n.spine.rotation.x=.9,n.shoulderL.rotation.set(-1.1,0,.2),n.shoulderR.rotation.set(-1+a*.1,0,-.2),n.elbowL.rotation.x=-.6,n.elbowR.rotation.x=-.55,n.head.rotation.x=-.15}else if(r==="draw"){const a=Math.max(0,Math.sin(e*1.5+i));n.spine.rotation.x=.85-a*.25,n.shoulderL.rotation.set(-1.3+a*.3,0,.15),n.shoulderR.rotation.set(-1.3+a*.3,0,-.15),n.elbowL.rotation.x=-.4-a*.3,n.elbowR.rotation.x=-.4-a*.3,n.head.rotation.x=-.05}else if(r==="dogs"){const a=Math.sin(e*1.3+i);n.spine.rotation.x=.7,n.shoulderR.rotation.set(-.9+a*.15,0,-.1),n.elbowR.rotation.x=-.5,n.shoulderL.rotation.set(-.6,0,.3),n.elbowL.rotation.x=-.9,n.head.rotation.x=.2}else{const a=Math.sin(e*2.35+i);n.spine.rotation.x=1.08+.12*a,n.head.rotation.x=-.16,n.shoulderL.rotation.x=-1.4,n.shoulderR.rotation.x=-1.15+.3*a,n.elbowL.rotation.x=-.17,n.elbowR.rotation.x=-.24}break}}n.root.updateMatrixWorld(!0)}function Jt(n,t){const e=new St(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let o=0;o<i;o++)s[o*3]=e.r,s[o*3+1]=e.g,s[o*3+2]=e.b;return n.setAttribute("color",new en(s,3)),n}function ni(n){const t=Ms(n,!1);for(const e of n)e.dispose();if(!t)throw new Error("figure geometry merge failed");return t}function Ro(n,t,e,i=2.4){const s=n.attributes.position;for(let o=0;o<s.count;o++){const r=s.getX(o),a=s.getY(o),l=s.getZ(o);if(Math.hypot(r,l)<1e-5)continue;const h=Math.atan2(l,r),u=1+t*Math.sin(h*e+a*i);s.setX(o,r*u),s.setZ(o,l*u)}return s.needsUpdate=!0,n.computeVertexNormals(),n}const Be=16777215;function a4(){const n=Ae.headR,t=new Te(n,24,18),e=t.attributes.position;Jt(t,Be);const i=t.attributes.color;for(let a=0;a<e.count;a++){const l=e.getX(a)/n,c=e.getY(a)/n,h=e.getZ(a)/n,u=Math.max(0,-c),f=Math.max(0,h),d=Math.exp(-(((Math.abs(l)-.327)/.247)**2+((c-.065)/.135)**2))*f,p=Math.exp(-(((Math.abs(l)-.45)/.264)**2+((c+.2)/.233)**2))*f,g=.888-.179*u,m=.035*Math.exp(-(((c+.42)/.145)**2))*f;e.setXYZ(a,l*n*g,n*(c*1.124-.043),n*(h*(h>0?.948:1.074)+u*u*.53-.087*d+.052*p+m));const x=.98-.26*d-.28*Math.pow(u,2);i.setXYZ(a,x,x-.105*p,x-.101*p)}t.computeVertexNormals();const s=[t],o=new Te(n,10,7);o.scale(.116,.26,.127),o.rotateX(-.45),o.translate(0,-.081*n,.952*n),s.push(Jt(o,16771552));for(const a of[-1,1]){const l=new Te(n,9,7);l.scale(.119,.246,.123),l.rotateX(-.22),l.translate(a*n*.871,-.107*n,-.04*n);const c=new Te(n,7,5);c.scale(.084,.077,.086),c.translate(a*.084*n,-.226*n,.959*n),s.push(Jt(l,16769236),Jt(c,16242633))}const r=new Qt(.057,.062,.112,12);return r.translate(0,-.123,-.016),s.push(Jt(r,14206126)),ni(s)}function l4(){const n=Ae.headR,t=[];for(const e of[-1,1]){const i=new Te(n,9,6);i.scale(.132,.047,.061),i.rotateY(.41*e),i.translate(.311*n*e,.021*n,.827*n);const s=new Te(n,8,6);s.scale(.057,.051,.039),s.translate(.306*n*e,.025*n,.875*n),t.push(Jt(i,12564647),Jt(s,2628891))}return ni(t)}function c4(){const n=Ae.headR,t=[];for(const s of[-1,1]){const o=new Te(n,9,5);o.scale(.198,.038,.046),o.rotateZ(.067*s),o.rotateY(.411*s),o.translate(.338*n*s,.149*n,.857*n);const r=new Te(n,6,4);r.scale(.043,.019,.039),r.translate(.096*n*s,-.268*n,1.002*n),t.push(Jt(o,5255974),Jt(r,6503217))}const e=new Te(n,12,6);e.scale(.223,.058,.069),e.translate(0,-.487*n,.965*n);const i=new Te(n,10,5);return i.scale(.209,.023,.038),i.translate(0,-.472*n,1.004*n),t.push(Jt(e,11892067),Jt(i,5844776)),ni(t)}function h4(){const n=Ae.headR,t=new Te(n,18,7,-.37,Math.PI+.74,0,Math.PI/2),e=t.attributes.position;for(let i=0;i<e.count;i++){const s=e.getY(i)/n,o=Math.max(0,e.getZ(i)/n),r=-.08-.48*o**3;e.setXYZ(i,e.getX(i)*(1-o*.25),n*(r*(1-s)-1.34*s),e.getZ(i)*.915+n*s*.465)}return t.scale(-1,1,1),t.computeVertexNormals(),Jt(t,Be)}function u4(){const n=Ae.headR,t=[];for(const e of[-1,1]){const i=new Te(n,8,5);i.scale(.236,.084,.095),i.rotateZ(-.28*e),i.rotateY(.27*e),i.translate(e*.158*n,-n*.382,n*.958),t.push(Jt(i,Be))}return ni(t)}function d4(){const n=Ae.headR,t=new Te(n,20,9,0,Math.PI*2,0,Math.PI/2),e=t.attributes.position;for(let i=0;i<e.count;i++){const s=Math.acos(Math.min(1,e.getY(i)/n))/(Math.PI/2),o=Math.atan2(e.getX(i),e.getZ(i)),r=1.53-.59*Math.cos(o)+.085*Math.cos(5*o)+.045*Math.sin(11*o),a=n*Math.sin(s*r)*(1+.024*Math.sin(o*14+s));e.setXYZ(i,a*Math.sin(o)*.955,n*(Math.cos(s*r)*1.175-.025),a*Math.cos(o)*(Math.cos(o)<0?1.137:1.049))}return t.computeVertexNormals(),Jt(t,Be)}function f4(){const n=Ae.headR,t=new Qt(n*1.02,n*1.12,n*.76,16);t.translate(0,n*.98,0);const e=new Qt(n*1.56,n*1.56,n*.085,20);e.translate(0,n*.612,0);const i=new Qt(n*1.12,n*1.14,n*.21,16);return i.translate(0,n*.75,0),ni([Jt(t,Be),Jt(e,Be),Jt(i,3221539)])}function p4(){const n=Ae.headR,t=new Te(n,16,9,0,Math.PI*2,0,Math.PI/2);t.scale(1.09,1.07,1.04),t.translate(0,.32*n,0);const e=new Qt(n*1.109,n*1.12,n*.31,16);e.translate(0,.45*n,0);const i=new Qe(n*1.086,.042*n,5,16);return i.rotateX(Math.PI/2),i.translate(0,.594*n,0),ni([Jt(t,Be),Jt(e,13290186),Jt(i,Be)])}function m4(){const n=Ae.headR,t=new Qt(1.24*n,n,.68*n,18);t.translate(0,.936*n,0);const e=new Qt(1.09*n,1.05*n,.35*n,18);e.translate(0,.59*n,0);const i=new Te(n,12,5);i.scale(.947,.065,.684),i.rotateX(.22),i.translate(0,.41*n,.789*n);const s=new Qt(.142*n,.142*n,.055*n,8);return s.rotateX(Math.PI/2),s.translate(0,.744*n,1.1*n),ni([Jt(t,1516344),Jt(e,1052433),Jt(i,2038035),Jt(s,15385963)])}function g4(){const n=[];for(const t of[-1,1]){const e=new nn(.109,.019,.076);e.translate(t*.155,Ae.torso+.04,0),n.push(Jt(e,12290366));for(let i=0;i<5;i++){const s=new Te(.011,6,4);s.translate(t*(.061-i*.004),.32-i*.065,.139-i*.005),n.push(Jt(s,15055461))}}return ni(n)}function x4(){const n=Ae.neck,t=new Te(n*.5,8,6);t.translate(0,.006,.151);const e=new yr(.043,.166,7);e.scale(1,1,.43),e.translate(0,-.076,.151);const i=new Qe(.118,.025,6,15);return i.rotateX(Math.PI*.5),i.translate(0,.04,.008),ni([Jt(t,Be),Jt(e,Be),Jt(i,Be)])}function v4(){const n=new Qt(.207,.166,.411,14);n.scale(1,1,.718),n.translate(0,.172,0),Ro(n,.032,6);const t=new Te(.077,8,6);t.translate(-.19*.95,Ae.torso-.033,0);const e=new Te(.077,8,6);e.translate(Ae.shoulderW*.95,Ae.torso-.033,0);const i=new Qt(.086,.119,.079,12);i.translate(0,Ae.torso+.053,0);const s=new Qt(.005,.004,.317,5);return s.rotateX(.066),s.translate(0,.17,.136),ni([Jt(n,Be),Jt(t,Be),Jt(e,Be),Jt(i,15131868),Jt(s,7630176)])}function _4(){const n=new Qt(.171,.183,.203,14);n.scale(1,1,.77),n.translate(0,.044,0),Ro(n,.04,5);const t=new Qe(.175,.018,6,14);t.rotateX(Math.PI/2),t.scale(1,1,.77),t.translate(0,.14,0);const e=new nn(.035,.03,.015);return e.translate(0,.14,.14),Jt(n,Be),Jt(t,4864038),Jt(e,9202478),ni([n,t,e])}function M4(){const n=new So(.064,Ae.upperArm-.087,3,9);return n.translate(0,-.27/2,0),Ro(n,.03,4),Jt(n,Be),n}function y4(){const n=new Qt(.059,.046,Ae.foreArm,10);n.translate(0,-.25/2,0),Ro(n,.028,4);const t=new Qe(.044,.012,6,10);return t.rotateX(Math.PI/2),t.translate(0,-.25+.03,0),Jt(n,Be),Jt(t,14211288),ni([n,t])}function w4(){const n=new nn(.05,.048,.022);n.translate(0,-.028,.006);const t=new nn(.044,.044,.018);t.translate(0,-.064,.01);const e=new So(.014,.02,4,6);return e.rotateZ(.9),e.translate(.03,-.015,.02),Jt(n,Be),Jt(t,Be),Jt(e,Be),ni([n,t,e])}function b4(){const n=new So(.032,.022,4,8);n.translate(0,-.032,0);const t=new Qt(.027,.031,.05,8);t.rotateZ(Math.PI/2),t.translate(0,-.058,.014);const e=new So(.015,.022,4,6);return e.rotateZ(1.1),e.translate(.028,-.028,-.014),Jt(n,Be),Jt(t,Be),Jt(e,Be),ni([n,t,e])}function S4(){const n=new So(.096,Ae.thigh-.125,4,9);return n.translate(0,-.44/2,0),Ro(n,.032,5),Jt(n,Be),n}function E4(){const n=new Qt(.093,.065,Ae.shin-.024,12,8),t=n.attributes.position;for(let e=0;e<t.count;e++){const i=t.getY(e),s=1+.089*Math.cos(i*59)*Math.max(0,.5-i*2);t.setXYZ(e,t.getX(e)*s,i,t.getZ(e)*s)}return n.translate(0,-.44/2+.043,0),Ro(n,.022,5),Jt(n,Be)}function T4(){const n=new Qt(.197,.253,.56,16,1,!0);return n.scale(1,1,.83),n.translate(0,-.149,0),Ro(n,.055,7,1.6),Jt(n,Be)}function A4(){const n=new nn(.1,Ae.footH,.2);n.translate(0,-.07/2,.06);const t=new nn(.08,Ae.footH*.6,.06);t.translate(0,-.07*.75,-.06);const e=new Qt(.101,.074,.148,12);e.translate(0,.06,0);const i=new Qt(.103,.105,.021,12);i.translate(0,.137,0);const s=new Te(.069,10,6);return s.scale(.85,.52,1),s.translate(0,-.033,.137),ni([Jt(n,Be),Jt(t,Be),Jt(e,Be),Jt(i,11577240),Jt(s,Be)])}function R4(){return{head:a4(),faceDetail:c4(),eyes:l4(),hair:d4(),hat:f4(),watchCap:p4(),serviceCap:m4(),uniformTrim:g4(),scarf:x4(),beard:h4(),mustache:u4(),torso:v4(),hips:_4(),coatSkirt:T4(),upperArm:M4(),lowerArm:y4(),hand:w4(),handGrip:b4(),upperLeg:S4(),lowerLeg:E4(),foot:A4()}}const Cf=new A(0,-1,0),Vr=new A,Wr=new A,Tl=new A,_h=new A,Pf=new wn,zm=new ae;function Hm(n){return .36+.32*Math.sin(n*1.83)}function Gm(n){return .31*Math.sin(n*3.1)}function fe(n,t,e,i,s){const o=t?n.shoulderR:n.shoulderL,r=t?n.elbowR:n.elbowL,a=t?n.wristR:n.wristL,l=Ae.upperArm,c=Ae.foreArm+.046;Vr.set(e,i,s).applyMatrix4(zm).sub(o.position);const h=Xe.clamp(Vr.length(),.095,l+c-1e-4);Wr.copy(Vr).normalize();const u=(l*l+h*h-c*c)/(2*h),f=Math.sqrt(Math.max(0,l*l-u*u));Tl.set(t?.53:-.53,-1,-.65),Tl.addScaledVector(Wr,-Tl.dot(Wr)).normalize(),_h.copy(Wr).multiplyScalar(u).addScaledVector(Tl,f),Vr.copy(Wr).multiplyScalar(h).sub(_h).normalize(),o.quaternion.setFromUnitVectors(Cf,_h.normalize()),Pf.copy(o.quaternion).invert(),r.quaternion.setFromUnitVectors(Cf,Vr.applyQuaternion(Pf)),a.rotation.set(0,0,0),o.updateMatrixWorld(!0)}function C4(n,t,e,i){const s=t.station.activity,o=t.id*2.399963%(Math.PI*2);if(t.pose!=="sleep"&&t.pose!=="climb"&&(!t.path.length||s==="service"||s==="supply"||t.fuel>0)){if(zm.copy(n.chest.matrixWorld).invert().multiply(n.root.matrixWorld),s==="reef"){const r=.5+.5*Math.sin(1.7*e+o);fe(n,!0,.162,fa+.072,hr),fe(n,!1,-.19-.12*r,fa-.237+.3*r,hr-.026)}else if(t.pose==="haul"){const r=.5+.5*Math.sin(e*1.7+o);fe(n,!1,-.07,1.51-.51*r,.58-.28*r),fe(n,!0,.07,1.37-.51*r,.48-.28*r)}else if(t.pose==="walk"&&t.fuel>0)fe(n,!0,.33,.85,.06);else if(t.pose==="salute")fe(n,!0,.087,1.655,.099);else if(s==="guard"||s==="inspect")fe(n,!0,-.035,1.082,-.217),fe(n,!1,.044,1.048,-.225);else if(s==="bell")fe(n,!1,.51*Math.sin(t.bellSwing)-.225,1.48-.51*Math.cos(t.bellSwing),.41);else if(s==="sextant")fe(n,!0,.145,1.479,.222),fe(n,!1,-.01,1.382,.39);else if(s==="chipLog")fe(n,!0,.128,1.314,.425),fe(n,!1,-.151,1.314,.425);else if(s==="steer"){const r=.052*Math.sin(e*.61+o);fe(n,!1,-.5*Math.cos(.65+r),1+.5*Math.sin(.65+r),.466),fe(n,!0,.5*Math.cos(.65-r),1+.5*Math.sin(.65-r),.466)}else if(s==="windlass"){const r=Hm(e),a=.55+.66*Math.cos(r),l=.63-.66*Math.sin(r);fe(n,!0,.137,a,l),fe(n,!1,-.137,a,l)}else if(s==="pump"){const r=Gm(e);for(const a of[!1,!0]){const l=a?.525:.355,c=-.06-(l-.3)*.09;fe(n,a,l*Math.cos(r)-c*Math.sin(r)-.44,1.2+l*Math.sin(r)+c*Math.cos(r),.465)}}else if(s==="observe"||s==="survey")fe(n,!0,.042,1.602,.204),fe(n,!1,.042,1.592,.466);else if(s==="service"||s==="supply")fe(n,!0,.14,1.196,.355),fe(n,!1,-.14,1.196,.355);else if(s==="teach")fe(n,!1,-.153,1.124,.328);else if(s==="drink"){const r=Math.max(0,Math.sin(e*.8+o));fe(n,!0,.19-.125*r,1.14+.41*r,.335-.18*r)}else if(s==="read"){const r=t.pose==="sit"?.963:1.129;fe(n,!1,-.155,r,.463),fe(n,!0,.155,r,.463)}else if(s==="fiddle"){const r=pc(e);fe(n,!0,.167+r*.09,1.14-r*.021,.315+r*.016),fe(n,!1,-.19,1.105,.506+Math.sin(e*8.6)*.017)}else if(s==="listen")fe(n,!0,.082,.831+.025*Math.max(0,pc(e)),.551),fe(n,!1,-.105,.837,.545);else if(s==="cook"){const r=e*2.4+o;fe(n,!0,.058+.069*Math.cos(r),1.365+Math.sin(2*r)*.035,.443+.07*Math.sin(r)),fe(n,!1,-.203,1.081,.435)}else if(s==="meal"){const r=ku(t)?Math.max(0,Math.sin(e*1.7+o)):0;fe(n,!0,.084-.061*r,.895+.224*r,.535-.249*r),fe(n,!1,-.14,.854,.562)}else if(s==="write"||s==="lesson"){const r=t.pose==="sit"?.852:1.076;fe(n,!0,.083+Math.sin(e*3.6+o)*.043,r,.507),fe(n,!1,-.134,r,.464)}else if(s==="play"){const r=Math.max(0,Math.sin(e*1.1+o));fe(n,!0,.073,.848+.064*r,.505+.219*r),fe(n,!1,-.14,.854,.55)}else if(s==="scrub"&&t.pose==="kneel")fe(n,!0,.18+.23*Math.sin(e*2.8+o),.138,.437);else if(s==="tend")fe(n,!0,.09,.926,.468+Math.sin(e*2.86+o)*.092);else if(s==="draw"){const r=.94+.1*Math.max(0,Math.sin(e*3.12+o));fe(n,!0,.15,r,.5),fe(n,!1,-.15,r,.5)}}i.left.set(0,-.046,0).applyMatrix4(n.wristL.matrixWorld),i.right.set(0,-.046,0).applyMatrix4(n.wristR.matrixWorld)}function P4(n){let t=n*2654435761>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Lf=[15185292,14261878,13077085,15779748,12155988,9067066,7029798],Mh=[2759698,4139546,7029795,9071162,12105912,1709330,8016432,14270602],Df=[1840143,2891026,3810582];function yn(n,t,e){const i=new St(t),s={h:0,s:0,l:0};return i.getHSL(s),s.h=(s.h+(n()-.5)*e*.08+1)%1,s.s=Xe.clamp(s.s+(n()-.5)*e*.25,0,1),s.l=Xe.clamp(s.l+(n()-.5)*e*.18,.04,.96),i.setHSL(s.h,s.s,s.l),i}function L4(n){const t=P4(n.id*7919+13),e=yn(t,Lf[Math.floor(t()*Lf.length)],.6),s=n.id<20&&t()<.3?Mh[4]:Mh[Math.floor(t()*Mh.length)],o=yn(t,s,.6),r=yn(t,Df[Math.floor(t()*Df.length)],.5),a=[11156020,3100538,14274472,7024186][Math.floor(t()*4)],l=yn(t,a,.5);let c=new St(16777215),h=c,u=new St(16777215),f=new St(2236962),d="wool",p=!1;switch(n.uniform){case"officer":c=yn(t,1385272,.45),h=c,u=yn(t,2437703,.4),f=yn(t,989736,.3),d="service",p=!1;break;case"marine":c=yn(t,9182244,.4),h=c,u=yn(t,3422020,.35),f=yn(t,1184271,.25),d="service",p=!1;break;case"sailor":c=yn(t,[14210244,3492704,14801343,8753555,13618368][n.id%5],.5),h=c,u=yn(t,1846338,.45),d=t()<.26?"round":"wool",f=yn(t,d==="round"?13085810:[3290952,7547174,3164257,6050124][n.id%4],.3),p=t()<.7;break;case"cook":c=yn(t,15131090,.4),h=e.clone(),u=yn(t,7038296,.4),f=yn(t,15525850,.2),p=t()<.3;break;default:c=yn(t,7031346,.5),h=c,u=yn(t,4868674,.4),f=yn(t,2761760,.3),p=t()<.4;break}const g=t();let m="none";n.uniform==="officer"?m=g<.3?"mustache":g<.5?"full":g<.68?"stubble":"none":n.uniform==="marine"?m=g<.55?"mustache":g<.65?"full":"none":g<.28?m="full":g<.52?m="stubble":g<.62&&(m="mustache");const x=.97+t()*.1,v=.93+t()*.16,y=(n.uniform==="officer"||n.uniform==="marine")&&t()<.8;return{skin:e,hair:o,coat:c,sleeve:h,trouser:u,hat:f,boot:r,scarf:l,headwear:d,hasScarf:p,beardStyle:m,hairScaleY:x,build:v,hasCoatSkirt:y}}function D4(){const t=new Uint8Array(65536),e=on(1852);for(let s=0;s<t.length;s+=4){const o=s/4,a=195+((o+Math.floor(o/128))%4<2?23:0)+37*e();t[s]=t[s+1]=t[s+2]=a,t[s+3]=255}const i=new ws(t,128,128);return i.wrapS=i.wrapT=wo,i.repeat.set(2,1),i.generateMipmaps=!0,i.minFilter=Li,i.magFilter=vn,i.needsUpdate=!0,i}const I4={steer:!0,splice:!0,scrub:!0,carpentry:!0,service:!0,pump:!0,windlass:!0,melt:!0,cook:!0,tend:!0,coal:!0,observe:!0,survey:!0,lead:!0,chipLog:!0,bell:!0,fiddle:!0,sextant:!0,signal:!0,draw:!0,supply:!0,drink:!0,meal:!0,read:!0,write:!0,lesson:!0,teach:!0};function hn(n,t,e){const i=new Jn(n,t,e);return i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,i}function N4(n){const t=new se;t.name="figures";const e=R4(),i=o4(),s=Array.from({length:n},()=>({left:new A,right:new A})),o=new Gt({vertexColors:!0,roughness:.65,metalness:0}),r=D4(),a=new Gt({map:r,vertexColors:!0,roughness:.92}),l=new Gt({vertexColors:!0,roughness:.78,metalness:0}),c=new Gt({vertexColors:!0,roughness:.7,metalness:.05}),h=new Gt({map:r,vertexColors:!0,roughness:.85}),u=new Gt({vertexColors:!0,roughness:.55,metalness:.08}),f=hn(e.head,o,n),d=hn(e.faceDetail,o,n),p=hn(e.eyes,o,n),g=new A(1,1,1),m=new A(.71,.76,.74),x=new St(7367777),v=hn(e.hair,l,n),y=hn(e.hat,c,n),M=hn(e.watchCap,c,n),b=hn(e.serviceCap,c,n),T=hn(e.uniformTrim,c,n),_={round:y,wool:M,service:b},w=hn(e.scarf,h,n),P=hn(e.beard,l,n),R=hn(e.mustache,l,n),D=hn(e.torso,a,n),U=hn(e.hips,a,n),z=hn(e.coatSkirt,a,n),L=hn(e.upperArm,a,n*2),O=hn(e.lowerArm,a,n*2),X=hn(e.hand,o,n*2),B=hn(e.handGrip,o,n*2),tt=hn(e.upperLeg,a,n*2),Y=hn(e.lowerLeg,a,n*2),Q=hn(e.foot,u,n*2),it=[y,M,b,T,P,R,w,z],At=[f,d,p,v,D,U],Dt=[L,O,X,B,tt,Y,Q];t.add(...At,...Dt,...it);const q=new Fn(1.412,.538,20,14),rt=q.attributes.position,gt=new Float32Array(rt.count*3),Lt=new St(4610165),Mt=new St(14272929);for(let ve=0;ve<rt.count;ve++){const ht=rt.getX(ve),Pe=-rt.getY(ve),Bt=ht+.208,Zt=Math.abs(Pe/.269)**4,S=.267+(Math.sin(ht*28+Pe*4)*.011+Math.cos(Pe*22+ht*6)*.008)-Zt*.205-.023*Math.max(0,ht),H=1-.287*(Bt/.93)**4;rt.setXYZ(ve,Bt,S,Pe*H),(ht<-.53&&ht>-.67?Mt:Lt).toArray(gt,ve*3)}q.computeVertexNormals(),q.setAttribute("color",new en(gt,3));const Nt=hn(q,new Gt({vertexColors:!0,roughness:.94,side:tn}),n);t.add(Nt);const we=new ae,qt=new Qe(.42,.025,10,32);qt.rotateX(Math.PI/2);const le=new yr(.07,.22,12);le.rotateZ(Math.PI);const de=new Gt({color:14266956,roughness:.3,metalness:.75,emissive:3811848,emissiveIntensity:.4}),j=new ye(qt,de),ft=new ye(le,de),dt=new se;dt.add(j,ft),dt.visible=!1,t.add(dt);const bt=new Map,xt=new ae,Ft=new A,Ot=new A,ue=new A,ne=new St,be=new St(1,1,1),k=new ae().makeScale(0,0,0);function te(ve,ht,Pe,Bt){ve.setMatrixAt(ht,Bt?xt.copy(Pe.matrixWorld).scale(Bt):Pe.matrixWorld)}function ce(ve,ht,Pe,Bt){const Zt=ve.length;for(const nt of At)nt.count=Zt;for(const nt of Dt)nt.count=Zt*2;let C=0,S=0,H=0,at=!1,et=1.95;Nt.count=0;for(const nt of it)nt.count=0;for(let nt=0;nt<Zt;nt++){const st=ve[nt];let G=bt.get(st.id);G||(G=L4(st),bt.set(st.id,G)),r4(i,st,ht),C4(i,st,ht,s[st.id]);const J=st.pose==="sleep";if(J){if(we.makeRotationY(st.yaw).setPosition(st.x,st.y,st.z),st.station.hammock!==void 0){const ut=Bt[st.station.hammock].matrix;i.root.applyMatrix4(ut),i.root.updateMatrixWorld(!0),we.premultiply(ut)}Nt.setMatrixAt(Nt.count++,we)}te(f,nt,i.head),te(d,nt,i.head);const _t=(ht+st.id*2.394)%(3.23+st.id%9*.379);g.y=J?.12:Math.min(1,.12+Math.abs(_t-.105)*9),te(p,nt,i.head,g);const N=G.build*(st.deck==="upper"?1.12:1);if(Ft.set(J?.865*N:N,1,N),te(D,nt,i.spine,Ft),Ft.x=N,te(U,nt,i.hips,Ft),Ot.set(1,G.hairScaleY,1),te(v,nt,i.head,Ot),st.deck==="upper"){const ut=_[G.headwear];ut!==b&&ut.setColorAt(ut.count,G.hat),te(ut,ut.count++,i.head),G.hasCoatSkirt&&st.pose!=="kneel"&&(z.setColorAt(z.count,G.coat),te(z,z.count++,i.hips,Ft))}if(G.headwear==="service"&&st.pose!=="sleep"&&te(T,T.count++,i.spine,Ft),G.hasScarf&&st.pose!=="sleep"&&(w.setColorAt(w.count,G.scarf),te(w,w.count++,i.chest)),G.beardStyle==="full"||G.beardStyle==="stubble"){const ut=G.beardStyle==="stubble";ue.set(1,ut?.88:1,ut?.97:1.03),ne.copy(G.hair),ut&&ne.lerp(G.skin,.39),P.setColorAt(P.count,ne),te(P,P.count++,i.head,ue)}(G.beardStyle==="full"||G.beardStyle==="mustache")&&(R.setColorAt(R.count,G.hair),te(R,R.count++,i.head));const K=nt*2,$=nt*2+1;te(L,K,i.shoulderL,Ft),te(L,$,i.shoulderR,Ft),te(O,K,i.elbowL,Ft),te(O,$,i.elbowR,Ft),te(tt,K,i.hipL,Ft),te(tt,$,i.hipR,Ft),te(Y,K,i.kneeL,Ft),te(Y,$,i.kneeR,Ft),te(Q,K,i.ankleL,J?m:Ft),te(Q,$,i.ankleR,J?m:Ft);const vt=st.station.activity;st.pose==="climb"||st.pose==="haul"||(vt?I4[vt]:!1)?(te(B,K,i.wristL),te(B,$,i.wristR),X.setMatrixAt(K,k),X.setMatrixAt($,k)):(te(X,K,i.wristL),te(X,$,i.wristR),B.setMatrixAt(K,k),B.setMatrixAt($,k)),f.setColorAt(nt,G.skin),d.setColorAt(nt,be),v.setColorAt(nt,G.hair),D.setColorAt(nt,G.coat),U.setColorAt(nt,G.trouser),ne.copy(G.sleeve),L.setColorAt(K,ne),L.setColorAt($,ne),O.setColorAt(K,ne),O.setColorAt($,ne),X.setColorAt(K,G.skin),X.setColorAt($,G.skin),B.setColorAt(K,G.skin),B.setColorAt($,G.skin),tt.setColorAt(K,G.trouser),tt.setColorAt($,G.trouser),Y.setColorAt(K,G.trouser),Y.setColorAt($,G.trouser),Q.setColorAt(K,J?x:G.boot),Q.setColorAt($,J?x:G.boot),st.id===Pe&&(C=st.x,S=st.y,H=st.z,et=st.pose==="sleep"?.62:st.pose==="sit"?1.53:1.95,at=!0)}for(const nt of it)nt.count&&(nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0));for(const nt of At)nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0);for(const nt of Dt)nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0);Nt.count&&(Nt.instanceMatrix.needsUpdate=!0),dt.visible=at,at&&(j.position.set(C,S+.02,H),j.rotation.y=ht*.6,ft.position.set(C,S+et,H),ft.rotation.y=ht*1.4)}return{root:t,update:ce,hands:s}}class U4{root=new se;flash=new _s(16757845,0,12);smoke=[];age=1/0;constructor(){const t=En(128,128,e=>{const i=e.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"#ffffffe0"),i.addColorStop(.49,"#ffffff85"),i.addColorStop(1,"#ffffff00"),e.fillStyle=i,e.fillRect(0,0,128,128)});for(let e=0;e<48;e++){const i=new Ip(new ju({map:t,depthWrite:!1}));this.smoke.push(i),this.root.add(i)}this.flash.position.set(4.5,2,4.4),this.root.add(this.flash),this.root.visible=!1}start(){this.age=0,this.root.visible=!0}update(t){if(this.root.visible){this.age+=t,this.flash.intensity=Math.max(0,1-this.age*3)*190;for(const[e,i]of this.smoke.entries()){const s=Math.max(0,this.age-e%3*.072),o=1-Math.exp(-1.5*s),r=(e%3-1)*3;i.position.set(4.5+r+o*Math.cos(e*8.33)*1.3+s*.65,1.21+o*Math.sin(e*13.1)+s*.48,4.4+o*(2.1+Math.sin(e*5)*1.75)+s*.43),i.material.opacity=Math.max(0,.82-s*.135),i.material.color.set(s<.15?16761939:15198174),i.scale.setScalar(.94+o*1.48+s*.49)}this.age>6.4&&(this.root.visible=!1)}}}class k4{context;noise;surf;wind;rigging;seaFilter;fiddle=new n4;nextCreak=0;nextSlap=0;nextSound=0;random=on(1845);enabled=!1;async toggle(){if(!this.context){const t=this.context=new AudioContext,e=this.noise=t.createBuffer(1,t.sampleRate*5,t.sampleRate),i=e.getChannelData(0),s=on(190);for(let f=0;f<i.length;f++)i[f]=s()*2-1;const o=t.createBufferSource();o.buffer=e,o.loop=!0;const r=this.seaFilter=t.createBiquadFilter();r.type="lowpass",r.frequency.value=520;const a=this.surf=t.createGain();a.gain.value=.115;const l=this.rigging=t.createBiquadFilter();l.type="bandpass",l.Q.value=3.2;const c=this.wind=t.createGain();c.gain.value=0,o.connect(l).connect(c).connect(t.destination);const h=t.createOscillator();h.frequency.value=.149;const u=t.createGain();u.gain.value=260,h.connect(u).connect(r.frequency),h.start(),o.connect(r).connect(a).connect(t.destination),o.start()}this.enabled?await this.context.suspend():await this.context.resume(),this.enabled=!this.enabled}knock(t,e,i,s=0){const o=this.context,r=o.currentTime+s,a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=2.15;const c=o.createGain();c.gain.setValueAtTime(1e-5,r),c.gain.exponentialRampToValueAtTime(i,r+e*.095),c.gain.exponentialRampToValueAtTime(1e-5,r+e),a.connect(l).connect(c).connect(o.destination),a.start(r,this.random()*2),a.stop(r+e)}creak(t){const e=this.context,i=e.currentTime,s=e.createOscillator(),o=e.createGain(),r=88+this.random()*84;s.type="triangle",s.frequency.setValueAtTime(r,i);for(let a=1;a<=13;a++)s.frequency.linearRampToValueAtTime(r*(1+.29*Math.sin(a*.225)+this.random()*.072),i+a*.054),o.gain.linearRampToValueAtTime(t*Math.sin(Math.PI*a/14)*(.45+.55*this.random()),i+a*.054);o.gain.setValueAtTime(0,i),o.gain.exponentialRampToValueAtTime(1e-5,i+.81),s.connect(o).connect(e.destination),s.start(i),s.stop(i+.83)}ambience(t,e,i,s,o){const r=this.context;this.fiddle.play(r,o&&!i&&e==="lower");const a=r.currentTime,l=e==="lower"||e==="hold";if(s&&(this.knock(175,.24,.49),this.knock(1120,.125,.051,.052)),a<this.nextSound)return;this.nextSound=a+.145;const c=Math.min(1,t.apparentWind/24);this.seaFilter.frequency.setTargetAtTime(l?176:405+t.speed*47,a,.15),this.rigging.frequency.setTargetAtTime(248+c*621+Math.sin(a*.882)*46,a,.28),this.wind.gain.setTargetAtTime(i?0:(l?.034:.193)*c,a,.32),this.surf.gain.setTargetAtTime(i?0:(l?.054:.121)*(.34+t.swell),a,.23),!i&&(a>this.nextCreak&&(this.nextCreak=a+2.8+this.random()*9/(.68+t.swell),this.creak(l?.025:.012)),a>this.nextSlap&&(this.nextSlap=a+1.24+this.random()*3,this.knock(l?208:520,1.58,(l?.052:.15)*t.swell),t.ice>.56&&this.random()>.56&&this.knock(807,.48,.096,.28)))}pipe(){if(!this.enabled||!this.context)return;const t=this.context,e=t.currentTime,i=t.createOscillator(),s=t.createGain();i.frequency.setValueAtTime(1396,e),i.frequency.exponentialRampToValueAtTime(2650,e+.16),i.frequency.exponentialRampToValueAtTime(2420,e+.46),i.frequency.exponentialRampToValueAtTime(1490,e+.75),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.025,e+.065),s.gain.exponentialRampToValueAtTime(1e-4,e+.82),i.connect(s).connect(t.destination),i.start(e),i.stop(e+.83)}bells(t){if(!this.enabled||!this.context)return;const e=this.context;for(let i=0;i<t;i++)for(const s of[601,901,1447,2167]){const o=e.currentTime+Uh(i),r=e.createOscillator();r.frequency.value=s;const a=e.createGain();a.gain.setValueAtTime(58/s,o),a.gain.exponentialRampToValueAtTime(1e-4,o+1.9),r.connect(a).connect(e.destination),r.start(o),r.stop(o+2)}}salute(){if(!this.enabled||!this.context||!this.noise)return;const t=this.context,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noise;const s=t.createBiquadFilter();s.frequency.setValueAtTime(4100,e),s.frequency.exponentialRampToValueAtTime(90,e+.36);const o=t.createGain();o.gain.setValueAtTime(.83,e),o.gain.exponentialRampToValueAtTime(1e-4,e+3),i.connect(s).connect(o).connect(t.destination),i.start(e),i.stop(e+3)}}const _i=7881510,$o=14922850,Xi=1911600,Bl=12424021,co=16049342,Xr=2762790,zl=9211794;function F4(){const n=new $e;n.add(new Qt(.18,.15,.27,12),_i,[0,.14,0],[1,1,1]);for(const t of[.052,.23])n.beam(Xi,[0,t,0],[0,t+.023,0],.18);return n.beam(5802125,[0,.264,0],[0,.28,0],.162),n.add(new Qe(.178,.009,5,12,Math.PI),Xi,[0,.24,0],[1,1.48,1]),n}function If(n){const t=new $e,e=n?.21:.15,i=n?.22:.17;return t.add(new Qt(.17,.2,.15,12),Xi,[0,.075,0],[1,1,1]),t.add(new Qt(e-.02,e-.04,i,14),5923688,[0,.075+i/2,0],[1,1,1]),t.add(new Qe(e,.012,5,16,Math.PI),3817024,[0,.075+i+.03,0],[1,1.1,1]),n&&t.beam(8013094,[0,i+.073,0],[0,i+.082,0],e-.026),t}function O4(n){const t=new $e;switch(n){case"fiddle":{for(const i of[.019,.213])t.oval(8995107,[0,0,i],[.094-i*.048,.038,.107]);t.box(8995107,[0,0,.115],[.121,.052,.197]),t.box(Xi,[0,.021,.334],[.037,.026,.347]),t.box(14268536,[0,.049,.15],[.071,.041,.009]),t.oval(_i,[0,.03,.53],[.021,.032,.04]);for(const i of[-1,1]){t.beam(Xi,[.048*i,.037,.065],[.04*i,.034,.136],.004);for(let s=0;s<2;s++){const o=i*(.006+s*.009);t.beam(co,[o,.067,.01],[o,.059,.486],.0017),t.beam(_i,[0,.028,.444+.03*s],[i*.044,.028,.444+.03*s],.008)}}return t}case"read":case"write":case"lesson":if(n==="lesson")return t.box(2763822,[0,0,0],[.24,.3,.012]),t.box(_i,[0,-.155,0],[.26,.03,.02]),t;for(const e of[-1,1]){t.box(5842719,[e*.092,0,0],[.186,.022,.224],[0,0,e*.12]),t.box(co,[e*.092,.014,0],[.169,.015,.208],[0,0,e*.12]);for(let i=0;i<6;i++)t.box(5653809,[e*.092,.026,i*.023-.067],[.128,.005,.004],[0,0,e*.12])}return n==="write"&&t.beam(Xi,[.092,.035,.03],[.19,.16,.03],.008),t;case"teach":return t.box(11838082,[0,0,.09],[.22,.016,.16],[0,0,.22]),t.box(co,[-.055,.009,.09],[.1,.012,.145],[0,0,.22]),t.box(co,[.065,.009,.09],[.1,.012,.145],[0,0,.14]),t;case"play":t.box(_i,[0,.012,0],[.39,.02,.39]);for(let e=0;e<8;e++)for(let i=0;i<8;i++)if((e+i)%2===0){const s=(e-3.5)*.046,o=(i-3.5)*.046;t.box(co,[s,.025,o],[.046,.005,.046])}return t;case"meal":t.add(new Qt(.125,.075,.064,14),16246467,[0,.045,0],[1,1,1]),t.beam(12157761,[-.175,.003,-.039],[-.175,.021,-.039],.074);for(let e=0;e<7;e++)t.beam(8016684,[-.175+.047*Math.sin(e*.897),.021,-.039+.047*Math.cos(e*.897)],[-.175+.047*Math.sin(e*.897),.023,-.039+.047*Math.cos(e*.897)],.004);return t.beam(13224383,[.184,0,.05],[.184,.13,.05],.059),t.beam(7223594,[.184,.128,.05],[.184,.132,.05],.053),t;case"drink":return t.add(new Qt(.028,.024,.05,10),zl,[0,.025,0],[1,1,1]),t.add(new Qe(.026,.004,5,10),7040882,[0,.05,0],[1,1,1]),t;case"sextant":{const e=new Qe(.244,.009,5,22,Math.PI/3);e.rotateZ(-Math.PI*2/3),e.rotateY(Math.PI/2),t.add(e,$o,[0,0,.171],[1,1,1]);for(const i of[.05,.19,.293])t.beam($o,[0,0,.171],[0,-.214,i],.009);return t.beam(Xi,[0,0,0],[0,0,.119],.023),t.beam($o,[0,0,.101],[0,0,.254],.017),t.beam(_i,[.096,-.088,.126],[.096,-.182,.126],.022),t.beam($o,[.096,-.13,.126],[0,-.13,.126],.012),t.box(5467767,[0,-.012,.18],[.055,.071,.009],[0,.46,0]),t.box(4543563,[0,.006,.262],[.057,.051,.011]),t}case"observe":case"survey":return t.beam(Xi,[0,0,0],[0,0,.22],.034),t.beam($o,[0,0,.18],[0,0,.55],.046),t.beam(Xi,[0,0,.52],[0,0,.62],.058),t.beam(7973043,[0,0,.62],[0,0,.625],.045),t;case"splice":for(let e=0;e<6;e++)t.add(new Qe(.15+e*.022,.014,5,23).rotateX(Math.PI/2),Bl,[0,.02,0],[1,1,1]);return t.beam(Bl,[-.18,.02,.18],[-.43,.02,.21],.014),t;case"stitch":t.box(co,[0,.013,0],[.44,.018,.39]),t.beam(11838082,[-.215,.061,-.17],[.215,.061,-.17],.055);for(let e=0;e<11;e++)t.box(6441789,[.03*e-.15,.025,.065],[.014,.003,.012]);return t;case"carpentry":return t.box(_i,[0,.036,0],[.8,.062,.16]),t.box($o,[.2,.085,0],[.04,.025,.17]),t;case"scrub":case"service":return F4();case"coal":return t.add(new Qt(.1,.13,.16,10),1841688,[0,.08,0],[1,1,1]),t.beam(Xr,[-.1,.18,0],[.1,.18,0],.012),t;case"draw":return t.add(new Qt(.14,.17,.26,10),13351306,[0,.14,0],[1,1,1]),t.add(new Te(.1,8,6),13351306,[0,.27,0],[1,.6,1]),t.beam(7035450,[0,.29,-.05],[0,.29,.05],.012),t;case"dogs":return t.add(new Qt(.11,.09,.04,12),Xr,[0,.02,0],[1,1,1]),t.add(new Te(.035,6,5),7223594,[.02,.045,.01],[1,.6,1]),t;case"melt":return If(!1);case"cook":return If(!0);case"tend":return t.beam(Xr,[0,0,0],[.5,.1,0],.014),t.beam(Xr,[.5,.1,0],[.55,.16,-.02],.012),t;case"signal":for(const e of[-1,1])t.beam(14209728,[e*.02,-.02,0],[e*.02,.26,0],.012),t.box(e<0?11156020:14273338,[e*.02,.26,e*.07],[.012,.16,.14],[0,e*.9,0]);return t;case"lead":return t.add(new yr(.042,.193,8),7040882,[0,-.096,0],[1,1,1]),t.add(new Qe(.023,.007,5,10),Xr,[0,.011,0],[1,1,1]),t;case"chipLog":t.beam(_i,[-.205,0,0],[.205,0,0],.019),t.beam(Bl,[-.087,0,0],[.087,0,0],.066);for(const e of[-1,1])t.beam(_i,[.083*e,0,0],[.102*e,0,0],.097);return t;default:throw new Error(`No equipment for ${n}`)}}const B4=["meal","fiddle","drink","read","write","lesson","teach","play","observe","survey","splice","stitch","carpentry","scrub","service","coal","melt","cook","tend","signal","lead","chipLog","sextant","draw","dogs"],Pt=new xe,z4=new A(0,1,0),H4=new St,G4=new St(15648889),V4=new St(5511441),yh=new A,vi=new A,Ri=new A;function zs(n,t,e){yh.subVectors(e,t);const i=yh.length();i<.001||(Pt.position.lerpVectors(t,e,.5),Pt.scale.set(1,i,1),Pt.quaternion.setFromUnitVectors(z4,yh.multiplyScalar(1/i)),Pt.updateMatrix(),n.setMatrixAt(n.count++,Pt.matrix))}function W4(n,t,e){const i=Math.sign(t.z),{x:s,z:o}=t,r=s>12?13.65:s>5?qe.fore:s<-10?qe.mizzen:qe.main;vi.set(r-.5,1.08,i*(di(r)+uo)),Ri.set(s+.15,.04,o-i*.14),zs(n,vi,e.left),zs(n,e.left,e.right),zs(n,e.right,Ri),Pt.scale.setScalar(1)}class X4{root=new se;models=new Map;ropes;spoons;fare;ladles;brushes;pieces;bow;constructor(t){this.ropes=new Jn(new Qt(.018,.018,1,6),new Gt({color:Bl}),t*3);const e=new $e;e.beam(_i,[.063,0,0],[-.589,.124,-.108],.006),e.beam(co,[.013,-.021,0],[-.589,.106,-.108],.004),e.box(Xi,[.033,-.009,0],[.075,.031,.021]),this.bow=e.build(),this.root.add(this.bow);const i=new $e;i.beam(zl,[0,0,.04],[0,.018,-.117],.008),i.add(new Te(.031,8,5),zl,[0,.018,-.133],[.73,.19,1.1]);const s=new $e;s.box(6371610,[0,0,0],[.18,.047,.087]),s.box(13610365,[0,-.043,0],[.174,.047,.082]),s.beam(_i,[0,0,0],[0,.092,0],.026);const o=i.build(),r=s.build();this.spoons=new Jn(o.geometry,o.material,t),this.fare=new Jn(new Qt(.111,.106,.014,14),new Gt({roughness:.68}),t);const a=new $e;a.beam(_i,[0,0,0],[0,-.281,.133],.012),a.oval(zl,[0,-.278,.147],[.041,.019,.064]);const l=a.build();this.ladles=new Jn(l.geometry,l.material,2),this.brushes=new Jn(r.geometry,r.material,t),this.pieces=new Jn(new Qt(.018,.018,.012,10),new Gt,t*24);for(const c of[this.ropes,this.spoons,this.brushes,this.pieces,this.fare,this.ladles])c.frustumCulled=!1,this.root.add(c);for(const c of B4){const h=O4(c).build(),u=new Jn(h.geometry,h.material,t);u.frustumCulled=!1,u.receiveShadow=!0,this.models.set(c,u),this.root.add(u)}}update(t,e,i,s){this.bow.visible=!1,this.ropes.count=this.spoons.count=this.brushes.count=this.pieces.count=0,this.fare.count=this.ladles.count=0;for(const o of this.models.values())o.count=0;for(const o of t){const r=i[o.id];o.pose==="haul"&&!o.path.length&&o.station.activity!=="reef"&&W4(this.ropes,o,r);const a=o.fuel>0&&o.pose==="walk",l=o.station.activity==="supply"&&o.rations>0,c=a?"coal":l?"draw":o.station.activity;if(!c||o.path.length&&!a&&!l&&!(c==="service"&&o.pose==="walk"))continue;const h=this.models.get(c);if(!h)continue;Pt.position.set(o.x,o.y,o.z),Pt.rotation.set(0,o.yaw,0);const u=o.id*2.399963%(Math.PI*2),f=e*2.4+u;if(c==="fiddle")this.bow.visible=!0,this.bow.position.copy(r.right),this.bow.rotation.set(0,o.yaw,0),Pt.translateX(-.091).translateY(1.117).translateZ(.117),Pt.rotateY(-.265);else if(c==="observe"||c==="survey"||c==="sextant")Pt.translateY(1.611).translateZ(.096).translateX(.042);else if(c==="scrub")o.pose==="kneel"&&(Pt.position.copy(r.right),Pt.position.y=o.y+.068,Pt.updateMatrix(),this.brushes.setMatrixAt(this.brushes.count++,Pt.matrix)),Pt.position.set(o.x,o.y+.008,o.z),Pt.translateX(-.56);else if(c==="service")Pt.position.lerpVectors(r.left,r.right,.5),Pt.translateY(-.418);else if(c==="meal"&&o.pose==="sit"){if(!ku(o))continue;Pt.position.copy(r.right),Pt.rotateX(.32*Math.max(0,Math.sin(e*1.7+u))),Pt.updateMatrix(),this.spoons.setMatrixAt(this.spoons.count++,Pt.matrix),Pt.rotation.set(0,o.yaw,0),Pt.position.set(o.x,o.y+.806,o.z),Pt.translateZ(.657),Pt.translateY(.078),Pt.updateMatrix(),this.fare.setColorAt(this.fare.count,H4.setHex(xc(o.lastMeal).colour)),this.fare.setMatrixAt(this.fare.count++,Pt.matrix),Pt.translateY(-.078)}else if(c==="read")Pt.position.lerpVectors(r.left,r.right,.5),Pt.rotateX(-.37);else if(c==="drink")Pt.position.copy(r.right),Pt.translateY(-.023),Pt.rotateX(-.59*Math.max(0,Math.sin(e*.8+u)));else if(o.pose==="sit"){if(c==="play"&&o.station.game&&o.id!==o.station.game.port)continue;let d=.806,p=.657;if(c==="play")d=.805,p=.9,o.station.game&&this.placePieces(o);else if(c==="write"||c==="lesson")d=.811,p=.61,c==="lesson"&&(d=.895,p=.51,Pt.rotateX(.53));else if(c==="stitch"){p=.73;const g=Math.max(0,Math.sin(e*2.1+u));Pt.rotateX(-g*.2)}Pt.translateY(d).translateZ(p)}else if(o.pose==="kneel")Pt.translateZ(.44);else if(c==="teach")Pt.position.copy(r.left),Pt.translateZ(-.09);else if(c==="lead"){const d=.5+.5*Math.sin(e*.69+u);vi.set(o.x,1.38,-3.05),Ri.set(o.x+d*.28,1-4.5*d,-3.42-.65*d),zs(this.ropes,r.right,vi),zs(this.ropes,vi,Ri),Pt.position.copy(Ri),Pt.scale.setScalar(1),Pt.rotation.set(0,o.yaw,0)}else if(c==="chipLog")vi.lerpVectors(r.left,r.right,.5),s>0&&(Ri.set(-17.57,1.518,vi.z),zs(this.ropes,vi,Ri),vi.set(-19.4-s*.27,-2.67,Ri.z),zs(this.ropes,Ri,vi),Ri.set(-19.4-s,-2.77,vi.z+.4),zs(this.ropes,vi,Ri),Pt.scale.setScalar(1),Pt.rotation.set(0,o.yaw,0)),Pt.position.lerpVectors(r.left,r.right,.5);else if(c==="signal")Pt.position.copy(r.right);else if(c==="coal")Pt.position.copy(r.right),Pt.translateY(-.18);else if(c==="cook"||c==="melt")c==="cook"&&(Pt.position.copy(r.right),Pt.updateMatrix(),this.ladles.setMatrixAt(this.ladles.count++,Pt.matrix)),Pt.position.set(o.x,o.y+.853,o.z>0?.455:-.454);else if(c==="tend")Pt.position.copy(r.right),Pt.rotateY(Math.PI/2);else if(c==="write")Pt.position.lerpVectors(r.left,r.right,.5),Pt.translateY(-.05);else{let d=.91,p=.52;if(c==="carpentry"){const g=Math.sin(f*1.5);d=.78,p=.62+Math.max(0,g)*.05}else if(c==="splice"){const g=Math.sin(f*1.8);d=.86,p=.42,Pt.rotateY(g*.15)}else c==="draw"&&(Pt.position.lerpVectors(r.left,r.right,.5),d=-.136,p=0);Pt.translateY(d).translateZ(p)}Pt.updateMatrix(),h.setMatrixAt(h.count++,Pt.matrix)}for(const o of this.models.values())o.count&&(o.instanceMatrix.needsUpdate=!0);this.ropes.count&&(this.ropes.instanceMatrix.needsUpdate=!0),this.spoons.count&&(this.spoons.instanceMatrix.needsUpdate=!0),this.ladles.count&&(this.ladles.instanceMatrix.needsUpdate=!0),this.fare.count&&(this.fare.instanceMatrix.needsUpdate=!0,this.fare.instanceColor.needsUpdate=!0),this.brushes.count&&(this.brushes.instanceMatrix.needsUpdate=!0)}placePieces(t){const e=t.station.game.squares;for(let i=0;i<64;i++){const s=e[i];if(!s)continue;const o=t.x+((i&7)-3.5)*.046,r=((i>>3)-3.5)*.046;Pt.position.set(o,t.y+.84,r),Pt.scale.y=Math.abs(s),Pt.updateMatrix(),this.pieces.setMatrixAt(this.pieces.count,Pt.matrix),this.pieces.setColorAt(this.pieces.count++,s>0?G4:V4)}this.pieces.instanceMatrix.needsUpdate=!0,this.pieces.instanceColor&&(this.pieces.instanceColor.needsUpdate=!0),Pt.position.set(t.x,t.y,t.z),Pt.scale.y=1}}const Qo=12089155,mo=14461272,ps=2369579,ms=6962209,Pu=12621924,q4=15655877;function Y4(n,t){const e=ee.hold+1.99,i=ee.lower;for(const s of[-1,1]){t.beam(ps,[-4.5,e,0],[-4.5,e,s*3.22],.092),t.beam(Qo,[-4.5,e,s*3.22],[-4.5,i,s*3.22],.073),n.beam(Qo,[-4.5,i,s*3.22],[-4.5,i+.28,s*3.22],.073),n.beam(Qo,[-4.5,i+.28,s*3.22],[-4.5,i+.28,s*3.95],.073);for(let r=-14;r<14;r++){const a=s*(fi(r,i)-.25),l=s*(fi(r+1,i)-.25);for(const c of[i+.18,i+.38])n.beam(Qo,[r,c,a],[r+1,c,l],.046),n.beam(mo,[r,c,a],[r+.054,c,a],.064);r%2===0&&n.beam(ps,[r,i+.07,a],[r,i+.46,a],.026,!0)}const o=s*(fi(14,i)-.25);n.beam(Qo,[14,i+.18,o],[14,i+.38,o],.053)}n.beam(ps,[-4.5,i,.5],[-4.5,0,.5],.09),t.beam(ps,[-4.5,e,0],[-4.5,i,.5],.09)}function $4(n,t,e){const i=new se;i.name=e<0?"pump-port":"pump-starboard",i.position.set(n+.09,1.2,t);const s=new A(0,1,0),o=(c,h,u,f)=>{const d=new A(h[0],h[1],0),p=new A(u[0],u[1],0),g=new A().subVectors(p,d),m=new Qt(f,f,g.length(),8);m.applyQuaternion(new wn().setFromUnitVectors(s,g.clone().normalize())),m.translate((d.x+p.x)/2,(d.y+p.y)/2,0);const x=new St(c),v=new Float32Array(m.attributes.position.count*3);for(let y=0;y<v.length;y+=3)x.toArray(v,y);return m.setAttribute("color",new en(v,3)),m},r=[o(ps,[-.39,.065],[.39,-.065],.036),o(ms,[.3,-.06],[.58,-.085],.044)],a=new Gt({vertexColors:!0,roughness:.77}),l=new ye(Ms(r,!0),a);l.castShadow=l.receiveShadow=!0,i.add(l);for(const c of r)c.dispose();return i}function Z4(n,t,e){const i=[];for(const s of[-1,1]){const o=s*1.49,r=-.92;n.beam(ms,[r,0,o],[r,1.06,o],.112);for(const a of[.11,.51,.92])n.beam(ps,[r,a,o],[r,a+.07,o],.133);n.beam(mo,[r,.69,o],[r+.33,.65,o],.054),t.beam(ms,[r,ee.lower,o],[r,0,o],.089),e.beam(ms,[r,ee.hold,o],[r,ee.lower,o],.089),i.push($4(r,o,s))}return i}function K4(n){for(const t of[-1,1]){n.box(ms,[11.92,.9,t*.53],[.121,1.8,.121]),n.box(mo,[11.92,1.79,t*.53],[.151,.11,.15]);for(const e of[-12.35,-3.14,10.31]){const i=(fi(e,0)-.17)*t;n.box(ms,[e,.785,i],[1.53,.084,.307]);for(let s=-4;s<=4;s++){const o=e+s*.152;if(n.beam(mo,[o,.65,i],[o,.91,i],.025),n.oval(ms,[o,.93,i],[.04,.072,.04]),!(s%2))for(let r=0;r<3;r++)n.add(new Qe(.109,.016,5,12),Pu,[o,.57,i-t*(.075+.032*r)],[1,2.4,1])}}}n.box(ms,[11.92,1.66,0],[.145,.13,1.25]),n.add(new Qt(.095,.23,.29,18),mo,[11.92,1.405,0],[1,1,1]),n.beam(mo,[11.92,1.226,0],[11.92,1.28,0],.248),n.beam(ps,[11.92,1.53,0],[11.92,1.68,0],.056)}function J4(){const n=new $e;n.beam(ps,[0,0,0],[0,-.272,0],.018),n.oval(ps,[0,-.289,0],[.05,.055,.05]),n.beam(Pu,[0,-.303,0],[0,-.511,0],.024),n.oval(Pu,[0,-.51,0],[.039,.057,.039]);const t=n.build();return t.name="bell-clapper",t.position.set(11.92,1.48,0),t}function Q4(n){const t=ee.lower;for(const[e,i]of[[-15,0],[-9.27,0]]){n.box(q4,[e,t+.812,i],[.52,.015,.376],[0,.095,0]);for(let s=0;s<6;s++)n.box(6716275,[e-.18+s*.06,t+.824,i],[.004,.003,.32]);n.beam(mo,[e+.02,t+.83,i-.14],[e+.17,t+.83,i+.15],.013)}for(const e of[-1.86,1.86]){n.box(ms,[-14.96,t+.91,e],[.29,1.82,1.17]);for(let i=0;i<3;i++){n.box(Qo,[-14.86,t+.89+.31*i,e],[.29,.04,1.17]);for(let s=0;s<12;s++){const o=.154+s*37%9*.012;n.box([7682599,2637366,11700035,2634824][(s+i)%4],[-14.77,t+.91+.31*i+o/2,e-.474+s*.084],[.128,o,.076])}}}}function j4(n){const t=new $e,e=new $e,i=new $e;Y4(e,i);const s=Z4(t,e,i);K4(t),Q4(e),n.upper.add(t.build(),J4()),n.lower.add(e.build()),n.hold.add(i.build());for(const o of s)n.upper.add(o)}const mc=["SLOP ROOM","SAILS","SPIRITS","PROVISIONS","BREAD ROOM","STORES","SALT BEEF","PORK","BISCUIT","PRESERVED MEAT","WATER","1852"],Lu=112;function t8(n){const t=on(191);n.textAlign="center",n.lineWidth=4;for(const[e,i]of mc.entries()){const s=e===10,o=e<6,r=s?"#ead8b5":"#331d10";if(n.save(),n.translate(224,e*Lu+Lu/2),o){n.fillStyle="#d5b990",n.fillRect(-223,-55,446,110),n.strokeStyle="#6d4929",n.strokeRect(-214,-46,428,92);for(const a of[-1,1])n.beginPath(),n.arc(a*202,0,4.5,0,Math.PI*2),n.fillStyle="#634928",n.fill()}else n.strokeStyle=r,n.lineWidth=6,n.beginPath(),n.moveTo(0,-46),n.lineTo(0,-12),n.moveTo(-22,-16),n.lineTo(0,-46),n.lineTo(22,-16),n.stroke();n.fillStyle=r,n.font=`bold ${o?46:49}px Georgia,serif`,n.fillText(i,0,o?16:37,378),n.globalAlpha=.16;for(let a=0;a<290;a++)n.fillStyle=t()<.5?"#dbb278":"#764424",n.fillRect(t()*444-222,t()*108-54,t()*36,t()*2);n.restore()}}function Zo(n,t,e,i,s,o,r=!1){const a=new Fn(t,t*.25),l=a.getAttribute("uv"),c=mc.indexOf(n);for(let h=0;h<l.count;h++)l.setY(h,1-(c+1-l.getY(h))/mc.length);return r&&a.rotateX(-Math.PI/2),a.rotateY(o).translate(e,ee.hold+i,s),a}function e8(){const n=[];for(const i of[-1,1]){for(const[s,o,r]of[[-11.4,"SLOP ROOM","SAILS"],[-9,"SAILS","PROVISIONS"],[-5,"PROVISIONS",null],[6.67,null,"BREAD ROOM"],[11.94,"BREAD ROOM","STORES"]]){const a=i*1.81;o&&n.push(Zo(i<0&&o==="PROVISIONS"?"SPIRITS":o,.86,s-.049,1.24,a,-Math.PI/2)),r&&n.push(Zo(i<0&&r==="PROVISIONS"?"SPIRITS":r,.86,s+.049,1.24,a,Math.PI/2))}for(const s of[-8.7,-8.1,-7.5,-6.9,-6.3,-5.7])for(const o of[1.55,2.16,2.77])n.push(Zo(i<0?"1852":s<-7?"SALT BEEF":"PORK",.265,s,.768,o*i,i<0?0:Math.PI,!0));for(const s of[7.19,7.73,8.27,8.81,9.35,9.89,10.43,10.97])for(const o of[.3,.822])n.push(Zo("BISCUIT",.28,s,o,1.282*i,i>0?Math.PI:0));for(const s of[12.65,13.1,13.55])for(const o of[.26,.692])n.push(Zo("PRESERVED MEAT",.22,s,o,1.276*i,i>0?Math.PI:0));for(const s of[.5,1.5,2.5,3.5])n.push(Zo("WATER",.43,s,.56,i*.654,i<0?Math.PI:0))}const t=En(448,Lu*mc.length,t8),e=new ye(Ms(n,!1),new Gt({map:t,alphaTest:.55,roughness:.94}));return e.receiveShadow=!0,e}const Nf=["upper","lower","hold"],xn=new A,xi=new A,ao=new A,wh=33,n8=new St(1058871),i8=new St(465963),s8=1.14,Uf=[{label:"Mizzen",position:[-11.8,12,0],deck:"rig"},{label:"Mainmast",position:[-2.4,24,0],deck:"rig"},{label:"Foretop",position:[11,13,0],deck:"rig"},{label:"Crow’s nest",position:go,deck:"rig"},{label:"Jib boom",position:[27,3.2,0],deck:"rig"},{label:"Helm",position:[-16.2,1.2,0],deck:"upper"},{label:"Capstan",position:[-6.1,1,0],deck:"upper"},{label:"Sledge dogs",position:[-8.18,.55,3.11],deck:"upper"},{label:"Pumps",position:[-.92,1.2,-1.49],deck:"upper"},{label:"Main hatch",position:[-1,.22,0],deck:"upper"},{label:"Fore hatch",position:[8.25,.22,0],deck:"upper"},{label:"Windlass",position:[13.5,.9,0],deck:"upper"},{label:"Polar bear",position:[18.65,1.45,0],deck:"upper"},{label:"Captain’s cabin",position:[-14.84,-1.38,0],deck:"lower"},{label:"Wardroom",position:[-9.58,-1.38,0],deck:"lower"},{label:"Cabins",position:[-4.38,-1.26,-2.66],deck:"lower"},{label:"Mess & berths",position:[4,-1.14,-1.94],deck:"lower"},{label:"Galley",position:[10.35,-.96,0],deck:"lower"},{label:"Sick berth",position:[14.53,-1.27,0],deck:"lower"},{label:"After hold",position:[-11.87,-3.61,0],deck:"hold"},{label:"Sail room",position:[-10.1,-3.5,1.9],deck:"hold"},{label:"Heating stove",position:[-4.5,-3.52,0],deck:"hold"},{label:"Water tanks",position:[2,-3.6,-1.4],deck:"hold"},{label:"Coal",position:[3.12,-3.9,3.38],deck:"hold"},{label:"Bread room",position:[9.36,-3.57,-1.64],deck:"hold"},{label:"Forward stores",position:[13.2,-3.7,0],deck:"hold"}];function kf(n,t,e){const i={color:n,transparent:!0,opacity:t,depthWrite:!1,side:tn,blending:pa};return e?new Mr(i):new _r(i)}class o8{renderer=new Z5({antialias:!0,alpha:!1,powerPreference:"high-performance"});camera=new Mi(wh,1,.045,2800);controls=new J5(this.camera,this.renderer.domElement);scene=new Cp;ship=new se;arctic=new G_;bottle;hull;rudder;fittings;paths;dogs=new KM;air;wheel;windlass;bell;pump;hammocks;rig=$M();figures;tools;visibleCrew=[];finishes=[];plane=new Ci(new A(0,0,-1),1.1);cut=[this.plane];grid=new t7(240,120,3757929,2310482);position=new A;stride=0;pace=0;climb=null;hatch=null;labels=[];salute=new U4;look=new ai(0,0,0,"YXZ");keys=new Set;pointer;followed=null;elapsed=0;distanceWalked=0;side=1;lastShot=0;picking;visibleDogs=[];mode="exterior";level="all";walk=!1;aloft=!1;glass=!1;returnPoint=new A;showLabels=!1;stormy=!1;constructor(t,e,i,s,o){this.picking=i,this.fittings=s,this.hull=A_(s),this.rudder=this.hull.skin.getObjectByName("rudder"),this.air=new t4(s),this.paths=o,j4(s),s.hold.add(e8()),this.wheel=s.upper.getObjectByName("helm-wheel"),this.windlass=s.upper.getObjectByName("windlass-bars"),this.bell=s.upper.getObjectByName("bell-clapper"),this.pump=s.upper.getObjectByName("pump-port"),this.hammocks=Array.from({length:Vl},(h,u)=>s.lower.getObjectByName(`hammock-${u}`)),this.figures=N4(e),this.tools=new X4(e),this.ship.add(this.tools.root,this.hull.section,this.dogs.root,this.air.root);const r=this.renderer;r.setPixelRatio(Math.min(devicePixelRatio,1.65)),r.shadowMap.enabled=!0,r.shadowMap.type=sa,r.localClippingEnabled=!0,t.append(r.domElement),this.scene.add(this.arctic.root,this.arctic.sun,this.arctic.sun.target,this.arctic.fill,this.grid,this.ship),this.grid.position.y=-6.62;const a=this.grid.material;a.transparent=!0,a.opacity=.45,this.ship.add(this.hull.skin,this.hull.frames,this.rig.root,this.figures.root,this.salute.root),this.collect(this.hull.skin,4824759,.055),this.collect(this.hull.frames,7513008,.034);for(const{mesh:h}of this.hull.companionways)this.ship.add(h),this.collect(h,8433090,.042);this.collect(this.rig.root,8833754,.05);for(const h of Nf)this.ship.add(this.hull.floors[h],this.fittings[h]),this.collect(this.hull.floors[h],6673645,.105),this.collect(this.fittings[h],8433090,.042);this.controls.enableDamping=!0,this.controls.dampingFactor=.14,this.controls.rotateSpeed=.58,this.controls.panSpeed=.83,this.controls.addEventListener("start",()=>{this.followed=null});const l=r.domElement;l.addEventListener("pointerdown",h=>{this.pointer={x:h.clientX,y:h.clientY,startX:h.clientX,startY:h.clientY},this.walk&&l.setPointerCapture(h.pointerId)}),l.addEventListener("pointermove",h=>{if(!this.walk||!this.pointer)return;const u=.005/this.camera.zoom;this.look.y-=(h.clientX-this.pointer.x)*u,this.look.x=Xe.clamp(this.look.x-(h.clientY-this.pointer.y)*u,-1.48,1.48),this.pointer.x=h.clientX,this.pointer.y=h.clientY}),l.addEventListener("pointerup",h=>{this.pointer&&h.button===0&&Math.hypot(this.pointer.startX-h.clientX,this.pointer.startY-h.clientY)<5&&this.pick(h.clientX,h.clientY),this.pointer=void 0}),l.addEventListener("pointercancel",()=>{this.pointer=void 0});const c=document.getElementById("annotation");for(const h of Uf){const u=document.createElement("button");u.className="pin",u.textContent=h.label,u.hidden=!0,u.onclick=()=>{const f=h.deck==="rig"?10.5:h.label==="Sledge dogs"?6:8.6;this.focus(h.position,f)},this.labels.push(u),c.append(u)}window.addEventListener("resize",()=>this.resize()),this.resize(),this.display("exterior","all")}collect(t,e,i){const s=kf(e,i,!1),o=kf(e,.105,!0);t.traverse(r=>{(r instanceof ye||r instanceof wu)&&this.finishes.push({mesh:r,normal:r.material,ghost:r instanceof wu?o:s})})}resize(){this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.walk||this.reset()}display(t,e,i=!1){this.mode=t,this.level=e,this.walk=i&&e!=="all",this.followed=null,this.hatch=null,this.climb=null,this.pace=0,this.keys.clear();const s=t==="exterior"&&(e==="all"||this.walk),o=e==="all"||this.walk;this.arctic.root.visible=s,this.arctic.water.visible=!this.walk||e==="upper";const r=t==="bottle";r&&!this.bottle&&(this.bottle=new EM(this.renderer,this.arctic.water),this.scene.add(this.bottle.root)),this.bottle&&(this.bottle.root.visible=r),this.grid.visible=!s&&!r,this.scene.fog=s?this.arctic.fog:null,this.scene.background=t==="xray"?i8:n8,this.hull.skin.visible=o,this.hull.section.visible=t==="cutaway",this.hull.section.visible&&this.setSlice(this.plane.constant),this.hull.frames.visible=o;for(const{mesh:a,ladder:l}of this.hull.companionways)a.visible=o||l.bottom===e||l.top===e;this.rig.root.visible=s||r||t==="xray"&&e==="all",this.air.root.visible=t!=="xray",this.dogs.root.visible=o||e==="upper";for(const a of Nf)this.hull.floors[a].visible=o||a===e,this.fittings[a].visible=o||a===e;for(const{mesh:a,normal:l,ghost:c}of this.finishes){a.material=t==="xray"?c:l;const h=Array.isArray(l)?l:[l];for(const u of h)u.clippingPlanes=t==="cutaway"?this.cut:null,u.clipShadows=t==="cutaway";a.castShadow=t!=="xray"&&a instanceof ye}this.renderer.shadowMap.enabled=t!=="xray",this.controls.enabled=!this.walk,this.controls.enablePan=!r,this.controls.zoomToCursor=!r,this.controls.minDistance=r?59:1.15,this.controls.maxDistance=r?209:300,this.controls.minPolarAngle=r?.49:.012,this.controls.maxPolarAngle=r?1.54:s?Math.PI*.545:Math.PI*.71,this.controls.minAzimuthAngle=r?-1.34:-1/0,this.controls.maxAzimuthAngle=r?1.34:1/0,this.camera.near=r?1.4:.045,this.reset()}reset(){if(this.followed=null,this.aloft=!1,this.glass=!1,this.camera.zoom=1,this.hatch=null,this.mode==="bottle"){this.bottle.frame(this.camera,this.controls.target),this.controls.update();return}const t=this.camera.aspect<.92,e=this.level;if(this.camera.fov=this.walk?72:wh,this.camera.updateProjectionMatrix(),this.walk&&e!=="all"){this.climb=null,this.pace=0,this.position.set(...this.paths[e].landing(e==="upper"?-11.1:e==="lower"?-.12:-8.64,e==="upper"?1.65:e==="lower"?1.39:-.89)),this.position.y+=1.56,this.look.set(e==="upper"?-.13:-.21,-Math.PI/2+.17,0,"YXZ");return}const i=e==="all",s=i&&(this.mode==="exterior"||t&&this.mode==="xray"),o=s?t?46:56:t?42:i?47:44.5,r=(s?50:i?20:18)*Math.max(1,700/innerHeight),a=o/this.camera.aspect,l=Math.max(r,a)/(2*Math.tan(Xe.degToRad(wh/2)));s?(this.controls.target.set(t?5.5:6.35,13.38,0),xi.set(t?.93:.51,.122,1)):i?(this.controls.target.set(.65,-1.67,0),xi.set(.09,this.mode==="cutaway"?.176:.37,this.side)):(this.controls.target.set(0,ee[e]+.6,0),xi.set(t?.15:.025,2.28,this.side)),this.camera.position.copy(this.controls.target).addScaledVector(xi.normalize(),l),this.controls.update()}flip(){this.side*=-1,this.plane.normal.z=-this.side,this.setSlice(this.plane.constant),this.reset()}setSlice(t){this.plane.constant=t,this.hull.section.setPlane(t*this.side,this.level)}zoom(t){const e=this.controls.target;xi.subVectors(this.camera.position,e);const i=Xe.clamp(xi.length()*t,this.controls.minDistance,this.controls.maxDistance);this.camera.position.copy(e).addScaledVector(xi.normalize(),i),this.controls.update()}focus(t,e=6.8){this.followed=null,this.controls.target.set(...t),this.camera.position.copy(this.controls.target).add(xi.set(2,4.4,7.15*this.side).normalize().multiplyScalar(e)),this.controls.update()}follow(t){this.display("exterior",t.y>1.45?"all":t.deck),this.focus([t.x,t.y+1,t.z]),this.followed=t}placePins(){const t=[];for(const[e,{position:i,deck:s}]of Uf.entries()){const o=this.labels[e];if(!this.showLabels||this.mode==="bottle"||this.walk||this.level!=="all"&&s!==this.level||this.level==="all"&&this.mode==="exterior"&&s!=="upper"&&s!=="rig"||this.mode==="cutaway"&&(s==="rig"||this.plane.distanceToPoint(xn.set(...i))<0)){o.hidden=!0;continue}xn.set(...i).applyMatrix4(this.ship.matrixWorld).project(this.camera);const a=(xn.x+1)*innerWidth/2,l=(1-xn.y)*innerHeight/2-18;o.hidden=xn.z>1||xn.z<-1||a<52||a>innerWidth-52||l<110||l>innerHeight-115||t.some(c=>Math.abs(a-c.x)<106&&Math.abs(l-c.y)<38),!o.hidden&&(t.push({x:a,y:l}),o.style.left=`${a}px`,o.style.top=`${l}px`)}}showDog(t){this.display("exterior","upper"),this.focus([t.x,.38,t.z],4.2)}pick(t,e){let i,s=1/0;for(const o of this.visibleCrew){if((this.mode==="exterior"||this.mode==="bottle")&&this.level==="all"&&o.deck!=="upper"&&o.y<1.45||this.walk&&o.deck!==this.level)continue;xn.set(o.x,o.y+(o.pose==="sleep"?.12:s8),o.z).applyMatrix4(this.ship.matrixWorld);const r=xn.distanceTo(this.camera.position);if(xn.project(this.camera),xn.z>1||xn.z<-1)continue;const a=Math.hypot((xn.x+1)*innerWidth*.5-t,(1-xn.y)*innerHeight*.5-e);a<Math.min(s,Math.max(7,innerHeight*.61/r))&&(s=a,i=o)}if(this.dogs.root.visible&&(!this.walk||this.level==="upper"))for(const o of this.visibleDogs){if(this.mode==="cutaway"&&o.z*this.side>this.plane.constant)continue;xn.set(o.x,o.pose==="rest"?.2:.48,o.z).applyMatrix4(this.ship.matrixWorld);const r=xn.distanceTo(this.camera.position);if(xn.project(this.camera),xn.z>1||xn.z<-1)continue;const a=Math.hypot((xn.x+1)*innerWidth*.5-t,(1-xn.y)*innerHeight*.5-e);a<Math.min(s,Math.max(6,innerHeight*.34/r))&&(s=a,i=o)}i&&this.picking(i)}setGlass(t){this.glass=t&&this.aloft,this.camera.zoom=this.glass?4:1,this.camera.updateProjectionMatrix()}get sightLine(){return Xe.euclideanModulo(-this.look.y*180/Math.PI-90,360)}get seesConsort(){const t=this.arctic.offing.consort;return!this.glass||!t.visible||t.material.opacity<.36?!1:(ao.copy(t.position).project(this.camera),ao.z<1&&Math.hypot(ao.x*this.camera.aspect,ao.y)<.57*Math.min(1,this.camera.aspect))}lookout(){this.walk||this.display("exterior","upper",!0),this.aloft=!this.aloft,this.setGlass(!1),this.hatch=null,this.pace=0,this.keys.clear(),this.aloft?(this.returnPoint.copy(this.position),this.position.set(go[0]+.42,go[1]+1.16,.53),this.look.set(-.083,-Math.PI-.249,0,"YXZ")):(this.position.copy(this.returnPoint),this.look.set(-.13,-Math.PI/2+.17,0,"YXZ"))}get footfall(){return Math.floor(this.distanceWalked/.68)}get ladderDestination(){return!this.hatch||this.climb?null:this.nextDeck(this.hatch)}nextDeck(t){return this.level===t.top?t.bottom:t.top}takeLadder(){const t=this.hatch;if(!this.walk||this.level==="all"||!t||this.climb)return;const e=this.nextDeck(t),i=cr(t,this.level),s=cr(t,e),o=new A(...this.paths[e].landing(s[0],this.position.z>0?1.25:-1.25));o.y+=1.56;const r=new A(...i),a=new A(...s);r.y+=1.36,a.y+=1.36,this.climb={from:this.position.clone(),to:o,top:r,bottom:a,destination:e,elapsed:0},this.hatch=null,this.pace=0,this.arctic.water.visible=!1}climbLadder(t){const e=this.climb;e.elapsed+=t;const{from:i,to:s,top:o,bottom:r,destination:a}=e,l=e.elapsed/3.8;l<.22?this.position.lerpVectors(i,o,sn(l,0,.22)):l<.78?(this.position.lerpVectors(o,r,sn(l,.22,.78)),this.position.y+=.024*Math.sin(l*92)):this.position.lerpVectors(r,s,sn(l,.78,1)),l>.5&&(this.level=a),l>=1&&(this.climb=null,this.arctic.water.visible=a==="upper")}move(t){if(this.level!=="all"){if(this.climb)this.climbLadder(t);else if(!this.aloft)this.walkFloor(this.level,t);else{const e=t*1.19/this.camera.zoom;this.look.y+=(Number(this.keys.has("ArrowLeft"))-Number(this.keys.has("ArrowRight")))*e,this.look.x=Xe.clamp(this.look.x+(Number(this.keys.has("ArrowUp"))-Number(this.keys.has("ArrowDown")))*e,-1.48,1.48)}this.camera.position.copy(this.position),this.camera.position.y+=.022*this.pace*Math.sin(this.stride),this.camera.position.applyMatrix4(this.ship.matrixWorld),this.camera.quaternion.setFromEuler(this.look).premultiply(this.ship.quaternion)}}roomToPass(t,e,i){for(const s of this.visibleCrew){if(s.deck!==i||s.y>ee[i]+.31||s.pose==="sleep"||s.pose==="climb")continue;const o=t-s.x,r=e-s.z,a=o*o+r*r;if(a>=.34**2)continue;const l=this.position.x-s.x,c=this.position.z-s.z;if(a<l*l+c*c)return!1}return!0}walkFloor(t,e){const i=Number(this.keys.has("KeyD")||this.keys.has("ArrowRight"))-Number(this.keys.has("KeyA")||this.keys.has("ArrowLeft")),s=Number(this.keys.has("KeyS")||this.keys.has("ArrowDown"))-Number(this.keys.has("KeyW")||this.keys.has("ArrowUp")),o=this.position,r=this.fittings[t],a=o.x,l=o.z;xi.set(i,0,s).normalize().applyAxisAngle(xe.DEFAULT_UP,this.look.y);const c=t==="upper"?1.72:1.35;for(let f=e*c;f>0&&(s||i);f-=.075){const d=Math.min(f,.075),p=Xe.clamp(o.x+d*xi.x,t==="hold"?-13.4:-16.75,t==="hold"?14.4:16.4);r.clearAt(p,o.z)&&Math.abs(o.z)<fi(p,ee[t])-.43&&this.roomToPass(p,o.z,t)&&(o.x=p);const g=Math.max(.25,fi(o.x,ee[t])-.43),m=Xe.clamp(o.z+d*xi.z,-g,g);r.clearAt(o.x,m)&&this.roomToPass(o.x,m,t)&&(o.z=m)}const h=Math.hypot(o.x-a,o.z-l);this.distanceWalked+=h,this.stride+=h*9.25,this.pace+=(+(h>0)-this.pace)*(1-Math.exp(-e*11));let u=2.14;this.hatch=null;for(const f of Fu){if(f.top!==t&&f.bottom!==t)continue;const d=Math.hypot(o.x-f.x-(t===f.top?.52:-.52),o.z);d<u&&(u=d,this.hatch=f)}}render(t,e,i,s,o){const r=t.sea,a=s?0:i;this.elapsed+=a;const l=this.elapsed,c=this.arctic.root.visible;this.arctic.update(a*Math.min(4,Math.sqrt(o)),r);const h=this.arctic.water,u=this.mode==="bottle"?this.bottle.sea:null;if(u&&(u.update(a,this.stormy),this.bottle.weather.update(a),u.illuminate(this.arctic.sun,this.arctic.fill)),this.ship.rotation.x=c?h.roll+r.heel:u?.roll??0,this.ship.rotation.z=c?h.pitch:u?.pitch??0,this.ship.position.y=c?h.heave:u?.heave??0,this.ship.updateMatrix(),this.ship.updateWorldMatrix(!1,!1),h.worldToHull.copy(this.ship.matrixWorld).invert(),this.walk)this.move(i);else{if(this.followed){const g=this.followed,m=g.y>1.45?"all":g.deck;this.level!==m&&(this.display("exterior",m),this.focus([g.x,g.y+1,g.z]),this.followed=g),ao.set(g.x,g.y+(g.pose==="sleep"?.2:1),g.z).applyMatrix4(this.ship.matrixWorld),this.camera.position.add(xi.subVectors(ao,this.controls.target)),this.controls.target.copy(ao)}this.controls.update(),c&&(this.camera.position.y=Math.max(this.camera.position.y,h.position.y+1.07))}this.rig.root.visible&&this.rig.update(l,t.spread,t.brace,r.apparentWind,r.apparentAngle);const f=(c||this.mode==="bottle")&&!this.walk,d=f&&this.camera.position.lengthSq()>36**2&&this.camera.position.y<26;if(f&&(this.fittings.lower.visible=!d,this.fittings.hold.visible=!d,this.hull.frames.visible=!d),this.visibleCrew.length=0,!d)for(const g of this.hammocks)g.visible=!1;for(const g of t.people){if(d&&g.deck!=="upper"&&g.y<-1.8)continue;const m=g.station.hammock;if(m!==void 0){const x=this.hammocks[m];x.visible=!0;const v=c?-this.ship.rotation.x+.014*r.swell*Math.sin(l*2.17+m*.57):0,y=ee.lower+2.01,M=g.station.point[2],b=Math.cos(v),T=Math.sin(v);x.matrix.makeRotationX(v).setPosition(0,y*(1-b)+M*T,M*(1-b)-y*T),x.matrixWorldNeedsUpdate=!0}!this.walk&&this.level!=="all"&&g.deck!==this.level||!this.rig.root.visible&&g.y>1.45||this.mode==="cutaway"&&g.z*this.side>this.plane.constant||this.visibleCrew.push(g)}this.figures.update(this.visibleCrew,l,e,this.hammocks),this.tools.update(this.visibleCrew,l,this.figures.hands,c?t.observations.lineOut:0),this.hull.bower.update(t.cable),this.hull.weather.update(t),this.bell.rotation.x=this.visibleCrew.find(g=>g.station.activity==="bell"&&!g.path.length)?.bellSwing??0,this.windlass.rotation.z=this.visibleCrew.some(g=>!g.path.length&&g.station.activity==="windlass")?Hm(l):0,this.wheel.rotation.x=r.rudder*2.03,this.rudder.rotation.y=r.rudder*.47,this.pump.rotation.z=this.visibleCrew.some(g=>g.station.activity==="pump"&&!g.path.length)?Gm(l):0;const p=this.mode==="cutaway"?this.plane.constant:1/0;this.visibleDogs=t.dogs,this.dogs.root.visible&&this.dogs.update(t.dogs,l,this.side,p),this.air.root.visible&&this.air.update(this.camera,this.ship,this.visibleCrew,this.dogs.root.visible?t.dogs:[],r,l,this.level,this.walk,p,this.side,t.stores.firebox>0,t.stores.firebox>0&&t.people.some(g=>g.station.activity==="cook"&&!g.path.length)),this.lastShot!==t.salutes&&(this.lastShot=t.salutes,this.salute.start()),this.salute.update(s?0:i),this.mode==="bottle"?this.bottle.render(this.renderer,this.scene,this.camera):this.renderer.render(this.scene,this.camera),this.placePins()}}function da(n,t){return Math.max(.28,fi(n,ee[t])-.22)}function r8(){const e=new Uint8Array(131072),i=on(1850);for(let o=0;o<128;o++){const r=.75+i()*.235;for(let a=0;a<256;a++){const l=3*Math.sin(a*.044+o*.11)+6*Math.cos(a*.019+o*.024),c=Math.min(1,r+.074*Math.sin((o+l)*.73)+.047*i()),h=(o*256+a)*4;e[h]=255*c,e[h+1]=255*c**1.12,e[h+2]=255*c**1.33,e[h+3]=255}}const s=new ws(e,256,128);return s.magFilter=vn,s.minFilter=Li,s.generateMipmaps=!0,s.wrapS=s.wrapT=wo,s.anisotropy=4,s.needsUpdate=!0,s}const bh=r8(),I={oak:new Gt({map:bh,color:9790778,roughness:.82,metalness:.02}),deal:new Gt({map:bh,color:13744012,roughness:.86,metalness:.02}),walnut:new Gt({map:bh,color:5518624,roughness:.55,metalness:.05}),paintBuff:new Gt({color:14931886,roughness:.9}),paintGreen:new Gt({color:4020546,roughness:.85}),paintWhite:new Gt({color:15525071,roughness:.85}),ironDark:new Gt({color:3883333,roughness:.55,metalness:.29}),ironStove:new Gt({color:2630954,roughness:.4,metalness:.32}),brass:new Gt({color:13475662,roughness:.28,metalness:.35}),copper:new Gt({color:11759933,roughness:.32,metalness:.28}),canvas:new Gt({color:13944476,roughness:.95,side:tn}),rope:new Gt({color:11506274,roughness:.92}),mattress:new Gt({color:15130050,roughness:.9}),blanketRed:new Gt({color:8991536,roughness:.88}),blanketBlue:new Gt({color:2767712,roughness:.88}),coal:new Gt({color:1513242,roughness:1}),sack:new Gt({color:11834207,roughness:.95}),glass:new Gt({color:12572646,roughness:.12,metalness:.05,transparent:!0,opacity:.5}),lanternGlow:new Gt({color:16768918,emissive:16751150,emissiveIntensity:2.4,roughness:.4}),felt:new Gt({color:2902583,roughness:.95})},a8=Object.values(qe),ks=24,Hl=36*ks,Du=10*ks;function l8(n){const t=new ws(n,Hl,Du,Ia);return t.channel=1,t.magFilter=t.minFilter=vn,t.needsUpdate=!0,t}class Ra extends se{obstacles=[];lamps=[];pixels=new Uint8Array(Hl*Du).fill(255);shade=l8(this.pixels);shadeDeck({min:t,max:e},i){const s=Math.max(0,t.y-i);if(s>.82||e.y<i+.02)return;const o=.21+s*.39,r=.78/(1+s*4),a=this.pixels,l=Math.max(0,Math.floor((t.x-o+18)*ks)),c=Math.min(Hl,Math.ceil((e.x+o+18)*ks)),h=Math.max(0,Math.floor((t.z-o+5)*ks)),u=Math.min(Du,Math.ceil((e.z+o+5)*ks));for(let f=h;f<u;f++){const d=(f+.5)/ks-5,p=Math.max(t.z-d,0,d-e.z);for(let g=l;g<c;g++){const m=(g+.5)/ks-18,x=Math.max(t.x-m,0,m-e.x),v=Math.max(0,1-Math.sqrt(x*x+p*p)/o),y=f*Hl+g;a[y]=Math.min(a[y],255*(1-r*v*v))}}}deck;constructor(t){super(),this.deck=t}addObstacle(t,e=!0){t.computeBoundingBox();const i=t.boundingBox,s=ee[this.deck];e&&this.shadeDeck(i,s),!(i.max.y<s+.65||i.min.y>s+1.68)&&(i.max.y-i.min.y<.12&&i.max.x-i.min.x<.38&&i.max.z-i.min.z<.38||this.obstacles.push(i.expandByScalar(.12)))}markSeating(t){this.obstacles.push(...t)}clearAt(t,e){if(Math.abs(e)<.45&&a8.some(i=>Math.abs(t-i)<.45)||this.deck!=="hold"&&Math.abs(e)<.73&&_o.some(i=>Math.abs(t-i)<.84&&(this.deck==="upper"||i!==_o[0]))||Math.abs(t+.92)<.2&&Math.abs(Math.abs(e)-1.49)<.2)return!1;for(const{min:i,max:s}of this.obstacles)if(t>=i.x&&t<=s.x&&e>=i.z&&e<=s.z)return!1;return!0}}class Ca{chairs=[];lamps=[];bins=new Map;push(t,e){let i=this.bins.get(e);i||(i=[],this.bins.set(e,i)),i.push(t)}build(t){t instanceof Ra&&(t.lamps.push(...this.lamps),t.markSeating(this.chairs));for(const[e,i]of this.bins){if(t instanceof Ra)for(const r of i)t.addObstacle(r);const s=Ms(i,!1);if(!s)continue;const o=new ye(s,e);o.castShadow=!0,o.receiveShadow=!0,t.add(o);for(const r of i)r.dispose()}}}function Vm(n,t,e,i,s=0){return s&&n.rotateY(s),n.translate(t,e,i),n}function ct(n,t,e,i,s,o,r,a,l=0){n.push(Vm(new nn(e,i,s),o,r+i/2,a,l),t)}function Ut(n,t,e,i,s,o,r,a,l=14){n.push(Vm(new Qt(e,i,s,l),o,r+s/2,a),t)}function We(n,t,e,i,s,o,r,a,l=10){const c=new Qt(e,e,i,l);a==="x"?c.rotateZ(Math.PI/2):c.rotateX(Math.PI/2),c.translate(s,o,r),n.push(c,t)}function ki(n,t,e,i,s,o,r,a="y"){const l=new Qe(e,i,8,18);a==="x"?l.rotateY(Math.PI/2):l.rotateX(Math.PI/2),l.translate(s,o,r),n.push(l,t)}function Xs(n,t,e,i,s,o,r=1){const a=new Te(e,10,8);a.scale(1,r,1),a.translate(i,s,o),n.push(a,t)}function c8(n,t,e){const i=new Fn(1.8,.55,16,10),s=i.getAttribute("position");for(let o=0;o<s.count;o++){const r=s.getX(o),a=r/.9,l=s.getY(o)/.275,c=.307-.142*a**4,h=.145*a*a+(.279-.082*a*a)*Math.abs(l)**3+.006*Math.cos(a*28+l*4);s.setXYZ(o,n+r,t+h,e-l*c)}return i.computeVertexNormals(),i}function Sh(n,t,e,i,s,o,r,a){ct(n,I.deal,i,.3,s,t,o,e,r),ct(n,I.mattress,i-.08,.1,s-.08,t,o+.3,e,r);const l=r?0:-i/2+.18,c=r?-i/2+.18:0;ct(n,I.mattress,.26,.09,s-.14,t+l,o+.41,e+c,r),ct(n,a,i*.55,.09,s-.1,t-l*.6,o+.41,e-c*.6,r)}function h8(n,t,e,i){ct(n,I.walnut,.7,.75,.46,t,i,e),ct(n,I.oak,.8,.05,.52,t,i+.75,e),ct(n,I.brass,.12,.04,.03,t,i+.8,e+.2),Ut(n,I.oak,.18,.18,.05,t+.55,i+.42,e),Ut(n,I.walnut,.03,.03,.42,t+.55,i,e)}function Wm(n,t,e,i){const s=[I.oak,I.walnut,I.paintGreen,I.oak,I.deal][Math.floor(Math.abs(t*17+e*7))%5];ct(n,s,.6,.38,.38,t,i,e);for(const o of[-1,1]){We(n,I.rope,.013,.218,t+o*.314,i+.205,e,"z",6);for(const r of[-1,1])ct(n,I.brass,.047,.052,.046,t+o*.286,i+.012,e+r*.174)}ct(n,I.walnut,.64,.05,.4,t,i+.38,e);for(const o of[-1,1])ct(n,I.ironDark,.037,.012,.414,t+o*.19,i+.43,e),ct(n,I.ironDark,.037,.43,.011,t+o*.19,i,e-Math.sign(e)*.193),ct(n,I.rope,.022,.029,.19,t+o*.315,i+.23,e);ct(n,I.brass,.065,.1,.02,t,i+.28,e-Math.sign(e)*.2)}function ho(n,t,e,i,s,o,r,a=0){if(ct(n,I.deal,t,e,i,s,o,r),a>0){const l=e*.82/a;for(let c=0;c<a;c++){const h=o+e*.09+l*(c+.5);ct(n,I.walnut,t*.86,l*.82,.018,s,h,r+i/2),ct(n,I.brass,.1,.014,.016,s,h,r+i/2+.01)}}else ct(n,I.walnut,t*.9,e*.35,.02,s,o+e*.6,r+i/2),ct(n,I.brass,.04,.04,.02,s,o+e*.55,r+i/2+.01)}function u8(n,t,e,i){for(const o of[-1,1])for(const r of[-1,1])Ut(n,I.walnut,.018,.022,.43,t+o*.17,e,i+r*.17,8);Ut(n,I.oak,.22,.2,.04,t,e+.43,i,12),ct(n,I.canvas,.38,.03,.38,t,e+.45,i)}function d8(n,t,e,i,s=0){const o=Math.cos(s),r=Math.sin(s),a=(h,u)=>[t+h*o+u*r,e-h*r+u*o];for(const h of[-.17,.17])for(const u of[-.17,.17]){const[f,d]=a(h,u);Ut(n,I.walnut,.017,.021,.46,f,i,d,8)}ct(n,I.oak,.4,.035,.4,t,i+.46,e,s),ct(n,I.canvas,.36,.02,.36,t,i+.49,e,s);const[l,c]=a(0,.19);ct(n,I.walnut,.38,.42,.03,l,i+.46,c,s)}function f8(n,t,e,i){ho(n,1.2,.74,.3,t,e,i,3),ct(n,I.oak,1.24,.03,.34,t,e+.74,i);for(const s of[-.42,-.14,.14])Ut(n,I.glass,.035,.05,.14,t+s,e+.77,i-.06,10),Ut(n,I.walnut,.012,.012,.03,t+s,e+.91,i-.06,8);for(const s of[.3,.42])Ut(n,I.glass,.028,.032,.06,t+s,e+.77,i+.07,8)}function Ff(n,t,e,i,s=!1){ct(n,I.oak,.5,.46,.42,t,i,e),ki(n,I.walnut,.145,.032,t,i+.475,e);const o=.5;Ut(n,I.ironDark,.06,.07,o,t,i-o,e,10),ct(n,I.oak,.46,.035,.1,t,i+.46,e-.2),s&&(We(n,I.brass,.012,.7,t,i+1.5,e+.25,"x"),ct(n,I.canvas,.66,.9,.018,t,i+1.05,e+.25))}function Of(n,t,e,i){Ut(n,I.oak,.14,.095,.091,t,e,i,16),ki(n,I.deal,.137,.008,t,e+.09,i),Ut(n,I.walnut,.131,.13,.003,t,e+.091,i,16);for(let s=0;s<4;s++)Ut(n,I.ironDark,.075,.068,.012,t+.22,e+s*.012,i-.09,12);for(const s of[-.21,-.087])Ut(n,I.ironDark,.046,.046,.088,t+s,e,i+.157),ki(n,I.deal,.044,.003,t+s,e+.089,i+.157),ki(n,I.ironDark,.023,.005,t+s,e+.046,i+.21,"x")}function p8(n,t,e,i){for(let s=0;s<2;s++)for(let o=0;o<3;o++)Ut(n,I.ironDark,.07,.07,.11,t+(o-1)*.15,e+s*.11,i,10)}function Eh(n,t,e,i,s){ct(n,I.oak,e-t,.05,.1,(t+e)/2,s,i)}function m8(n,t,e,i){const s=(o,r,a,l)=>{for(const c of[-1,1]){const h=r+c*l*.5;ct(n,I.ironDark,a*.92,.012,.045,o,i,h),ct(n,I.oak,a*.92,.055,.04,o,i+.012,h)}for(let c=0;c<5;c++){const h=o-a*.4+a*.8*c/4;ct(n,I.deal,.035,.03,l+.05,h,i+.067,r)}};s(t,e-.32,2.2,.46),s(t-.1,e+.34,1.5,.4),We(n,I.canvas,.14,1.1,t+.6,i+.237,e,"z");for(const o of[-1,0,1]){const r=new Qe(.145,.013,6,16);r.translate(t+.6,i+.237,e+o*.3),n.push(r,I.rope)}for(let o=0;o<4;o++)ki(n,I.rope,.1-o*.015,.016,t-1,i+.02+o*.018,e,"y")}function g8(n,t){const s=new se;s.name="helm-wheel",s.position.set(n,t,0);const o=new Qe(.5,.045,8,18);o.rotateY(Math.PI/2);const r=[o];for(let h=0;h<8;h++){const u=h/8*Math.PI*2,f=(.1+.5)/2,d=new Qt(.022,.022,.5-.1,6);d.rotateX(u),d.translate(0,Math.cos(u)*f,Math.sin(u)*f),r.push(d)}for(let h=0;h<4;h++){const u=h/4*Math.PI*2+Math.PI/8,f=.5+.06,d=new Qt(.02,.02,.12,6);d.rotateX(u),d.translate(0,Math.cos(u)*f,Math.sin(u)*f),r.push(d)}const a=new ye(Ms(r,!1),I.walnut);a.castShadow=!0,a.receiveShadow=!0,s.add(a);for(const h of r)h.dispose();const l=new Qt(.1,.1,.16,10);l.rotateZ(Math.PI/2);const c=new ye(l,I.brass);return c.castShadow=!0,c.receiveShadow=!0,s.add(c),s}function Al(n,t,e,i,s=.26,o=.6){const r=s*.865;Ut(n,I.oak,s,r,o*.5,t,e,i,14),Ut(n,I.oak,r,s,o*.5,t,e+o*.5,i,14);for(const a of[.058,.26,.74,.942]){const l=s*(1.024-.274*Math.abs(a-.5));Ut(n,I.ironDark,l,l,o*.041,t,e+o*(a-.02),i,14)}Ut(n,I.deal,r*.9,r*.9,.006,t,e+o,i,14),Ut(n,I.walnut,s*.116,s*.116,.009,t+s*.43,e+o+.006,i,8);for(const a of[-1,1])ct(n,I.oak,s*1.32,.003,.008,t,e+o+.007,i+a*.312*s)}function Ko(n,t,e,i,s=.4){ct(n,I.sack,s,s,s,t,e,i);for(const o of[-1,1]){const r=t+o*s*.32;ct(n,I.walnut,.033,.012,s*1.02,r,e+s,i);for(const a of[-1,1])ct(n,I.walnut,.033,s,.014,r,e,i+a*s*.5)}}function Bf(n,t,e,i){Xs(n,I.sack,.3,t,e+.2,i,.75),Xs(n,I.sack,.26,t+.3,e+.17,i+.12,.7),Xs(n,I.sack,.24,t-.05,e+.18,i-.3,.68)}function us(n,t,e,i){n.lamps.push(new A(t,e+.145,i)),Ut(n,I.brass,.03,.05,.05,t,e,i,8);for(const s of[-1,1])for(const o of[-1,1])ct(n,I.ironDark,.012,.2,.012,t+s*.054,e+.05,i+o*.054);if(ct(n,I.lanternGlow,.1,.19,.1,t,e+.05,i),Ut(n,I.brass,.04,.03,.05,t,e+.25,i,8),ki(n,I.brass,.05,.012,t,e+.32,i),e<0){const s=e<ee.lower?ee.lower:0;Ut(n,I.ironDark,.009,.009,s-e-.318,t,e+.318,i,6)}}function Pa(n,t,e,i,s,o,r=I.paintBuff){const a=Math.abs(i-e);ct(n,r,.07,o,a,t,s,(e+i)/2),ct(n,I.walnut,.09,.06,a,t,s,(e+i)/2);const l=(e+i)/2,c=Math.max(1,Math.round(a/.55));for(let h=0;h<=c;h++){const u=l+(a-.044)*(h/c-.5);ct(n,r,.093,o,.042,t,s,u)}ct(n,r,.099,.063,a,t,s+.67,l),ct(n,I.walnut,.114,.066,a,t,s+o-.047,l)}function Rl(n,t,e,i,s,o,r=I.paintBuff){const a=da(t,e);a>o+.1&&(Pa(n,t,o,a,i,s,r),Pa(n,t,-a,-o,i,s,r)),ct(n,I.walnut,.1,.08,o*2,t,i+s,0)}function zf(n,t,e,i,s){ct(n,I.deal,e,.06,.78,t,i+.74,0),n.chairs.push(new Ks(new A(t-e/2-.05,i,-s-.19),new A(t+e/2+.05,i+.49,s+.19)));for(const o of[.3,-.3])Ut(n,I.walnut,.03,.03,.74,t-e/2+.15,i,o),Ut(n,I.walnut,.03,.03,.74,t+e/2-.15,i,o);for(const o of[1,-1]){const r=o*s;ct(n,I.oak,e,.05,.28,t,i+.44,r),Ut(n,I.walnut,.025,.025,.44,t-e/2+.2,i,r),Ut(n,I.walnut,.025,.025,.44,t+e/2-.2,i,r)}}function x8(n,t,e,i,s){const o=e+(t%2?.58:-.58),r=[I.blanketRed,I.felt,I.blanketBlue,I.canvas][t%4];if(t%3!==0){const a=new Te(1,10,7);a.scale(.205,.235,.151),a.translate(o,i+.214,s),n.push(a,t%2?I.canvas:I.sack),Ut(n,I.canvas,.099,.056,.086,o,i+.416,s,8),Ut(n,I.walnut,.076,.083,.024,o,i+.422,s,8)}else for(const a of[-1,1])ct(n,I.walnut,.23,.079,.1,o,i,s+a*.068),Ut(n,I.walnut,.065,.045,.182,o-.053,i+.047,s+a*.068,8);if(t%5===0)for(let a=0;a<2;a++)ct(n,r,.35,.063,.283,e,i+.443+.064*a,s,.04*a);else if(t%4===0){We(n,r,.096,.391,e,i+.536,s,"x");for(const a of[-1,1])We(n,I.rope,.1,.018,e+a*.12,i+.536,s,"x")}else t%4===1&&(ct(n,I.felt,.212,.039,.142,e,i+.434,s,.11),ct(n,I.mattress,.209,.03,.142,e+.005,i+.438,s,.11))}function v8(n,t,e){const[i,,s]=Qf(e),o=ee.lower,r=new Ca,a=o+1.435,l=o+2.01;r.push(c8(i,a,s),I.canvas);const c=(Math.round(i*10)+(s>0?1:0))%3?I.blanketBlue:I.blanketRed;ct(r,c,.85,.045,.244,i+.03,a+.084,s),ct(r,I.mattress,.25,.055,.216,i-.55,a+.127,s);for(const f of[-1,1]){const d=i+f*1.03;for(let p=-2;p<=2;p++){const g=.0825*p,m=a+.145+.197*(p/2)**2,x=new A(f*.13,l-m,-g),v=new Qt(.009,.009,x.length(),5);v.applyQuaternion(new wn().setFromUnitVectors(xe.DEFAULT_UP,x.normalize())),v.translate(d-f*.065,(m+l)/2,s+g/2),r.push(v,I.rope)}ct(t,I.ironDark,.051,.19,.051,d,l,s)}const h=new se;h.name=`hammock-${e}`,h.matrixAutoUpdate=!1,r.build(h),n.add(h),Wm(t,i,s,o),x8(t,e,i,o,s);const u=new nn(1.74,1.17,.43).translate(i,o+.585,s);n.addObstacle(u,!1),u.dispose()}function Hf(n,t,e,i,s){ct(n,I.paintWhite,i,.22,s,t,0,e),ct(n,I.glass,i-.14,.03,s-.14,t,.22,e);for(const o of[-i/2+.1,0,i/2-.1])ct(n,I.walnut,.03,.05,s-.1,t+o,.21,e)}function Gf(n,t,e,i,s,o){ct(n,I.paintWhite,i,o,s,t,0,e),ct(n,I.walnut,i-.06,o-.06,s-.06,t,.03,e),ct(n,I.glass,i-.1,o*.4,.02,t-i/2+.03,o*.45,e),ct(n,I.walnut,.24,.045,.18,t-i/2-.082,o*.7-.045,e),us(n,t-i/2-.1,o*.7,e)}function _8(){const n=new Ra("upper");n.name="fittings-upper";const t=new Ca,e=ee.upper,i=-16.2,s=e+1;ct(t,I.walnut,.18,1,.14,i+.14,e,0),ct(t,I.ironDark,.34,.12,.64,i+.14,e,0),n.add(g8(i,s));const o=new nn(.3,1,1.05);o.translate(i,s,0),n.addObstacle(o),o.dispose();const r=i+.9;Ut(t,I.walnut,.14,.16,.9,r,e,0,12),Ut(t,I.brass,.15,.15,.06,r,e+.9,0,12),Xs(t,I.glass,.1,r,e+1,0,.8),ki(t,I.brass,.132,.012,r,e+.97,0);for(const f of[-1,1])We(t,I.brass,.018,.246,r,.913,f*.141,"z"),Ut(t,I.walnut,.055,.079,.152,r,.84,f*.201),Ut(t,I.brass,.061,.062,.014,r,.99,f*.201);Gf(t,-14.6,0,1,.9,.55),Hf(t,-13,0,1.7,1.1),Hf(t,-10.3,0,1.3,.9),ct(t,I.paintWhite,.5,.05,.5,-9,e,.5),ct(t,I.brass,.1,.02,.02,-9,e+.05,.5);const a=-6.1,l=e+.85;Ut(t,I.ironDark,.3,.42,.25,a,e,0,14),Ut(t,I.oak,.3,.26,.6,a,e+.25,0,14),Ut(t,I.ironDark,.34,.3,.12,a,e+.85,0,14),Ut(t,I.brass,.1,.1,.08,a,e+.97,0,10),ki(t,I.ironDark,.448,.028,a,e+.03,0);for(let f=0;f<3;f++)ki(t,I.rope,.339,.031,a,e+.297+f*.058,0);for(let f=0;f<10;f++){const d=f*Math.PI/5,p=Math.cos(d),g=Math.sin(d);ct(t,I.walnut,.072,.56,.064,a+p*.292,e+.252,g*.292,-d),ct(t,I.ironDark,.104,.067,.075,a+p*.316,l,g*.316,-d),ct(t,I.walnut,.053,.055,.088,a+p*.326,l+.058,g*.326,-d),Ut(t,I.brass,.018,.018,.027,a+p*.254,e+.965,g*.254,8),ct(t,I.ironDark,.097,.033,.048,a+p*.431,e+.039,g*.431,-d)}Ut(t,I.copper,.09,.09,.4,-4.5,e,.5,12),Ut(t,I.copper,.13,.13,.04,-4.5,e+.4,.5,12);for(const f of[1,-1]){const d=f*1.8;ct(t,I.walnut,3.4,.18,.16,-4.5,e,d),ct(t,I.walnut,.16,.2,.16,-5.9,e,d),ct(t,I.walnut,.16,.2,.16,-3.1,e,d),We(t,I.oak,.09,3.6,-4.5,e+.2+.09,d,"x")}Gf(t,2.5,0,.9,.8,.5),m8(t,6,.6,e),ct(t,I.paintWhite,1.1,.3,1.1,10.35,e,0),Ut(t,I.ironDark,.09,.09,1,10.35,e+.3,0,10),Ut(t,I.ironDark,.11,.11,.05,10.35,e+1.3,0,10);for(const f of[-1,1])ct(t,I.ironDark,.102,.26,.065,10.35,1.28,f*.108);Ut(t,I.ironDark,.079,.181,.066,10.35,e+1.52,0,14);const c=13.5;for(const f of[-1,1])ct(t,I.ironDark,.3,.7,.19,c,e,f*1.04);We(t,I.oak,.22,2.6,c,e+.55,0,"z",14);const h=new Ca,u=new se;for(const f of[-1,1]){for(const p of[.23,.92,1.23])We(t,I.ironDark,.233,.047,c,e+.55,f*p,"z",16);We(t,I.rope,.246,.31,c,e+.55,f*.4,"z",16);const d=f*.63;Ut(h,I.oak,.039,.06,.67,0,0,d),Ut(h,I.ironDark,.065,.07,.119,0,.216,d),We(h,I.deal,.034,.419,0,.66,d,"z")}return h.build(u),u.name="windlass-bars",u.position.set(c,e+.55,0),n.add(u),ct(t,I.paintWhite,.9,1.1,.9,15.3,e,1),ct(t,I.oak,.5,.45,.04,15.3,e+.2,.56),Vf(t,5.4,5.12,4.98),Vf(t,-4.6,5.06,4.52),t.build(n),n}function Th(n,t,e,i){const s=new Ua(e);n.push(new wr(s,e.length,i,6),t)}function M8(n,t,e,i,s){for(const o of[-1,1]){for(const[r,a,l,c]of[[1.121,1,I.walnut,.038],[1.015,.923,I.paintGreen,.048],[.838,.788,I.deal,.018]]){const h=[];for(let u=0;u<=s;u++){const f=2*u/s-1,d=.66*Math.pow(1-f*f,.74);h.push(new A(t+f*i/2,r+f*f*.22,e+d*a*o))}Th(n,l,h,c)}for(const r of[-.55,-.21,.19,.54]){const a=t+r*i/2,l=.66*Math.pow(1-r*r,.74),c=1.12+r*r*.22;for(const h of[-1,1])Ut(n,I.walnut,.019,.021,.105,a+h*.052,c,e+l*o,8)}for(const r of[.104,.174]){const a=e+o*r;We(n,I.deal,.021,i*.568,t-.19*o,1.056,a,"x",8),We(n,I.walnut,.027,.229,t-.099*o,1.056,a,"x",8),ct(n,I.oak,i*.16,.08,.026,t+o*(i*.349-.19),1.021,a)}}for(const o of[-.112,0,.112])ct(n,I.deal,i*.59,.051,.105,t,.665,e+o);for(let o=2;o<s-1;o+=2){const r=2*o/s-1,a=t+r*i/2,l=.656*Math.pow(1-r*r,.74),c=r*r*.22,h=[[-1,1.119],[-.66,.696],[0,.538],[.66,.696],[1,1.119]].map(([u,f])=>new A(a,f+c,e+l*u));Th(n,I.oak,h,.022)}for(const o of[-1,1]){const r=t+o*i*.33;Xs(n,I.walnut,.071,r,1.29,e,1.27);for(const a of[-1,1])Ut(n,I.rope,.015,.015,.67,r+a*.044,1.269,e,6),Th(n,I.rope,[new A(r,1.24,e),new A(r,1.137,e+.14*a),new A(r,1.002,e+.303*a)],.018)}}function Vf(n,t,e,i){for(const s of[-1,1]){const o=s*e,r=18;M8(n,t,o,i,r);const a=[],l=[];for(let h=0;h<=r;h++){const u=2*h/r-1,f=t+u*i/2,d=.66*Math.pow(1-u*u,.74),p=u*u*.22;if(a.push(f,1.12+p,o-d,f,.69+p,o-d*.68,f,.52+p,o,f,.69+p,o+d*.68,f,1.12+p,o+d),h>0)for(let g=0;g<4;g++){const m=h*5+g;l.push(m-5,m,m+1,m-5,m+1,m-4)}h>1&&h<17&&h%3===0&&ct(n,I.oak,.18,.065,d*1.85,f,.96,o)}const c=new me;c.setAttribute("position",new Xt(a,3)),c.setAttribute("uv",new Xt(new Float32Array(a.length/3*2),2)),c.setIndex(l),c.computeVertexNormals(),I.paintWhite.side=tn,n.push(c,I.paintWhite),We(n,I.walnut,.052,i*.78,t,.58,o,"x");for(const h of[-1,1]){const u=t+i*.33*h,f=s*(fi(u,0)-.25);Ut(n,I.ironDark,.05,.07,2.08,u,0,f),We(n,I.ironDark,.057,Math.abs(o-f)+.12,u,2.04,(o+f)/2,"z"),We(n,I.ironDark,.043,.218,u,1.94,o,"x"),Xs(n,I.oak,.088,u,1.9,o,1.25)}}}const Us=1.35;function y8(){const n=new Ra("lower");n.name="fittings-lower";const t=new Ca,e=ee.lower,i=1.9;Rl(t,-15.3,"lower",e,i,.61),ho(t,.7,1,.4,-16.4,e,-.6,4),ct(t,I.felt,.9,.04,.6,-16.1,e+.78,0),Ff(t,-16.4,1.1,e,!0),Sh(t,-14.36,1,1.82,.82,e,0,I.blanketBlue),h8(t,-15,0,e),d8(t,-14.9,-.4,e,Math.PI),ho(t,1,1,.4,-13.1,e,-1,4),Ut(t,I.copper,.078,.092,.131,-13.23,e+1,-1),Ut(t,I.brass,.045,.083,.022,-13.23,e+1.131,-1),ki(t,I.ironDark,.082,.008,-13.23,e+1.126,-1,"x");for(const r of[-13.04,-12.86])Ut(t,I.paintWhite,.075,.064,.012,r,e+1,-1),Ut(t,I.paintWhite,.046,.031,.054,r,e+1.012,-1),Ut(t,I.walnut,.041,.04,.002,r,e+1.066,-1);us(t,-15,e+1,-.4),Rl(t,-11.8,"lower",e,i,Us),ho(t,.8,1,.5,-11.3,e,1.78),ho(t,.8,1,.5,-11.3,e,-1.78),zf(t,-9.9,2.6,e,.9),f8(t,-11,e,0),us(t,-9.9,e+1.6,0);const s=[{x0:-10.6,x1:-9.5},{x0:-9.4,x1:-8.3},{x0:-6.9,x1:-5.8},{x0:-5.7,x1:-4.6},{x0:-4.5,x1:-3.4},{x0:-3.3,x1:-2.2}];for(const r of s){const a=(r.x0+r.x1)/2;for(const l of[1,-1])Sh(t,a,l*(Us+.1+.9),1.8,.7,e,Math.PI/2,l===1?I.blanketRed:I.blanketBlue),Wm(t,a+(r.x1-r.x0)*.25,l*(Us+.1+1.95),e);for(const l of[r.x0,r.x1])for(const c of[1,-1]){const h=da(l,"lower");h>Us+.1&&Pa(t,l,c*Us,c*h,e,i,I.paintGreen)}}us(t,-4,e+1.7,0),Rl(t,-2.2,"lower",e,i,Us);for(let r=0;r<4;r++)zf(t,1.35+r*1.6,1.55,e,.9);Of(t,2.478,e+.8,-.027),Of(t,5.716,e+.8,-.027),us(t,1.8,e+1.7,0),us(t,5.5,e+1.7,0);for(let r=0;r<Vl;r++)v8(n,t,r);ct(t,I.ironStove,1.3,.85,1.3,10.35,e,0),ct(t,I.ironDark,.2,.1,1.3,10.35,e+.85,0),Ut(t,I.copper,.1,.11,.3,9.85,e+.95,-.4,12),Ut(t,I.copper,.13,.14,.22,9.85,e+.95,.3,12),Ut(t,I.copper,.08,.1,1.37,10.35,e+.85,0,10),ho(t,.6,1,.4,9.65,e,-.9),ct(t,I.oak,.6,.5,.5,10.95,e,.9),us(t,10.35,e+1.3,.9),Pa(t,11.2,-1.5,-.9,e,i),Ff(t,11.55,-1.3,e),Rl(t,12.5,"lower",e,i,Us,I.paintWhite);const o=[[12.8,1.6],[13.7,1.5],[14.5,1.2]];for(const[r,a]of o)for(const l of[1,-1])Sh(t,r,l*(Us+a/2),a,.55,e,Math.PI/2,I.blanketBlue);ho(t,.6,1.1,.35,12.8,e,0,5),ct(t,I.deal,.7,.72,.5,13.5,e,0),u8(t,13.2,e,.55),us(t,13.5,e+1.3,0);for(let r=0;r<5;r++){const a=-.18+r*.09,l=r%2?I.felt:I.walnut;Ut(t,l,.032,.037,.106,13.44,e+.72,a),Ut(t,l,.017,.017,.035,13.44,e+.826,a),Ut(t,I.sack,.018,.018,.016,13.44,e+.861,a)}for(let r=0;r<3;r++)We(t,I.mattress,.038,.17,13.71,e+.76,.115-r*.11,"x");return t.build(n),n}function w8(){const n=new Ra("hold");n.name="fittings-hold";const t=new Ca,e=ee.hold;for(const i of[1,-1])Bf(t,-13,e,i*.95);Ko(t,-13.9,e,.6),Ko(t,-13.9,e,-.6);for(let i=0;i<3;i++){const s=-1.75+i*1.75;We(t,I.canvas,.34,1.7,-10.1,e+.34,s,"x")}for(const i of[-1,1])for(const s of[-.46,.46])We(t,I.rope,.351,.038,-10.1+s,e+.34,i*1.75,"x",12);for(const i of[-.46,.46])We(t,I.rope,.351,.038,-10.1+i,e+.34,0,"x",12);for(const i of[-1,1]){for(const s of[1.55,2.16,2.77])Eh(t,-8.95,-5.45,i*s,e);for(const s of[-8.7,-8.1,-7.5,-6.9,-6.3,-5.7])for(const o of[1.55,2.16,2.77])Al(t,s,e+.05,i*o,.29,.71);for(const s of[-11.4,-9,-5,6.67,11.94])Pa(t,s,i*1.25,i*(da(s,"hold")-.1),e,1.62,I.oak);for(const s of[-12.5,-6.2,-2.4,4.5,8.4,12.7])us(t,s,e+1.85,i*1.4)}ct(t,I.walnut,.06,1.1,1.2,-6.9,e,0);for(const i of[-1,1])ct(t,I.oak,.097,1.19,.081,-6.9,e,i*.56);for(let i=0;i<4;i++){const s=-.39+i*.26,o=.59+.076*(i%3);Ut(t,I.deal,.029,.027,o,-6.828,e+.19,s,8),Ut(t,I.brass,.033,.033,.075,-6.828,e+.17+o,s,8),We(t,i%2?I.ironDark:I.walnut,i%2?.03:.062,.183,-6.828,e+.268+o,s,"z",8)}for(const i of[.255,.68])ct(t,I.oak,.104,.062,1.12,-6.808,e+i,0);for(const i of[-1,1]){for(const s of[.19,.52])ct(t,I.oak,3.62,.067,.056,-7.2,e+s,1.237*i);for(const s of[-8.93,-7.2,-5.48])ct(t,I.walnut,.055,.76,.062,s,e,i*1.215)}ct(t,I.ironStove,.9,.95,.9,-4.5,e,0),ct(t,I.ironDark,.3,.2,.3,-4.5,e+.95,0),Ut(t,I.ironDark,.14,.14,1.27,-4.5,e+1.15,0,12);for(const i of[1,-1])ct(t,I.ironDark,.5,.5,.18,-4.5,e+.2,i*.6);for(const i of[1,-1])Al(t,-3,e,i*1.52,.22,.45);for(const i of[.5,1.5,2.5,3.5]){ct(t,I.ironDark,.95,.85,1.3,i,e,0),Ut(t,I.copper,.21,.21,.064,i,e+.85,0),ki(t,I.ironDark,.18,.018,i,e+.915,0),ct(t,I.brass,.212,.026,.03,i,e+.933,0);for(const s of[-1,1]){for(const o of[.085,.765]){ct(t,I.ironDark,.947,.052,.03,i,e+o,.65*s);for(let r=0;r<6;r++)Xs(t,I.copper,.014,i+r*.168-.42,e+o+.026,.666*s)}We(t,I.brass,.029,.077,i,e+.225,.684*s,"z",8),Ut(t,I.brass,.023,.023,.147,i,e+.154,.715*s,8),We(t,I.brass,.013,.104,i,e+.296,.715*s,"x",8)}for(const s of[-.6,0,.6])for(const o of[-.42,.42])Xs(t,I.brass,.022,i+o,e+.85,s)}for(const i of[.3,1.7,3.1,4.5,5.9])for(const s of[1,-1]){const o=da(i,"hold");if(o<1.1)continue;const r=s*1.15,a=s*(o-.98);ct(t,I.ironDark,1.33,1.09,Math.abs(a-r),i,e,(r+a)/2),Ut(t,I.copper,.19,.21,.065,i,e+1.09,(r+a)/2),ct(t,I.oak,1.36,.95,.07,i,e,a),ct(t,I.coal,1.33,.74,.76,i,e,a+s*.44);for(let l=0;l<24;l++){const c=new i0(.156+.025*Math.sin(l*7));c.rotateY(l).translate(i-.54+l%6*.21,e+.746+.05*Math.cos(l*3),a+s*(.18+.176*Math.floor(l/6)));const h=new me().copy(c);h.setIndex(Array.from({length:c.attributes.position.count},(u,f)=>f)),t.push(h,I.coal)}}for(const i of[7.3,9.36,11.4])for(const s of[1,-1]){const o=da(i,"hold");o<1||(Bf(t,i,e,s*Math.min(o-.5,2.6)),Al(t,i+.35,e,s*Math.min(o-.9,2.2),.24,.5))}We(t,I.ironDark,.07,.3,7.2,e+.15,0,"z"),We(t,I.ironDark,.07,.3,9.3,e+.15,0,"z"),ct(t,I.deal,1.1,.8,.5,12,e,1),Al(t,11.8,e,1.5,.24,.5),Ko(t,13.8,e,-1,.36),Ko(t,14.4,e,-.7,.36),p8(t,12.3,e,-1.3);for(const i of[-1,1]){Eh(t,12.44,13.76,i*1.49,e),Eh(t,6.94,11.22,i*1.54,e);for(let s=0;s<2;s++){for(const o of[12.65,13.1,13.55])Ko(t,o,e+.05+s*.432,i*1.49,.42);for(const o of[7.19,7.73,8.27,8.81,9.35,9.89,10.43,10.97])Ko(t,o,e+.05+s*.522,i*1.54,.51)}We(t,I.rope,.012,1.5,13.1,e+.887,i*1.49,"x"),We(t,I.rope,.012,4.3,9.08,e+1.067,i*1.54,"x");for(const s of[-10.2,-9.6]){We(t,I.canvas,.2,1.37,s,e+.72,i*2.1,"z");for(const o of[-1,1])We(t,I.rope,.208,.035,s,e+.72,i*2.1+o*.36,"z");for(const o of[-1,1])ct(t,I.oak,.51,.5,.065,s,e,i*2.1+o*.42)}}return t.build(n),n}function b8(){return{upper:_8(),lower:y8(),hold:w8()}}const vr=8,Pn=36*vr+1,Xm=10*vr+1,Gi=Xm*Pn,S8=(Gi-1)/2,ea=[-1,1,-Pn,Pn,-Pn-1,Pn-1,-Pn+1,Pn+1],Wf=ea.slice(0,4),E8={upper:[-17,16.6],lower:[-16.8,16.4],hold:[-14,15.5]};function lo(n,t){return S8+Math.round(n*vr)+Pn*Math.round(t*vr)}function qr(n){return(n%Pn-(Pn-1)*.5)/vr}function Yr(n){return(Math.floor(n/Pn)-(Xm-1)*.5)/vr}class Ah{aisle=new Int16Array(Gi);queue=new Int16Array(Gi);routes=new Map;edges=new Uint8Array(Gi);height;constructor(t,e){this.height=ee[t];const[i,s]=E8[t],o=new Uint8Array(Gi);for(let u=0;u<Gi;u++){const f=qr(u),d=Yr(u);f<i||f>s||Math.abs(d)>fi(f,this.height)-.39||e.clearAt(f,d)&&(o[u]=1)}const r=new Int16Array(Gi);let a=0,l=0,c=0;for(let u=0;u<Gi;u++){if(!o[u]||r[u])continue;r[u]=++a,this.queue[0]=u;let f=1;for(let d=0;d<f;d++){const p=this.queue[d];for(const g of Wf){const m=p+g;!o[m]||r[m]||(this.queue[f++]=m,r[m]=a)}}f>c&&(c=f,l=a)}if(!c)throw new Error(`No open passage on ${t} deck`);let h=0;this.aisle.fill(-1);for(let u=0;u<Gi;u++)if(r[u]===l){this.aisle[u]=u,this.queue[h++]=u;for(let f=0;f<ea.length;f++){const d=ea[f];if(r[u+d]===l){if(f>=4){const p=d>0?Pn:-Pn;if(r[u+p]!==l||r[u+d-p]!==l)continue}this.edges[u]|=1<<f}}}for(let u=0;u<h;u++){const f=this.queue[u];for(const d of Wf){const p=f+d;this.aisle[p]===-1&&(this.aisle[p]=this.aisle[f],this.queue[h++]=p)}}}landing(t,e){const i=this.aisle[lo(t,e)];return[qr(i),this.height,Yr(i)]}toStation(t){const e=this.routes.get(t);if(e)return e;const i=new Int16Array(Gi);this.queue[0]=t,i[t]=t;let s=1;for(let o=0;o<s;o++){const r=this.queue[o],a=this.edges[r];for(let l=0;l<ea.length;l++){if(!(a&1<<l))continue;const c=r+ea[l];i[c]||(i[c]=r,this.queue[s++]=c)}}return this.routes.set(t,i),i}visible(t,e){const i=e%Pn-t%Pn,s=Math.floor(e/Pn)-Math.floor(t/Pn),o=Math.sign(i),r=Math.sign(s)*Pn,a=Math.abs(i),l=Math.abs(s);let c=t,h=0,u=0;for(;c!==e;){if(this.aisle[c+o]!==c+o||this.aisle[c+r]!==c+r||this.aisle[c+o+r]!==c+o+r)return!1;const f=(h+1)*l-(u+1)*a;f<=0&&(c+=o,h++),f>=0&&(c+=r,u++)}return!0}canPass(t,e,i){const s=lo(t,e),o=lo(i[0],i[2]);return this.aisle[s]===s&&this.visible(s,this.aisle[o])}passage(t,e,i){const s=this.aisle[lo(e[0],e[2])],o=this.aisle[lo(i[0],i[2])];if(s!==lo(e[0],e[2])&&t.push([qr(s),this.height,Yr(s)]),!this.visible(s,o)){const r=this.toStation(o);let a=s,l=s;for(;l!==o;){const c=r[l];this.visible(a,c)||(t.push([qr(l),this.height,Yr(l)]),a=l),l=c}}o!==lo(i[0],i[2])&&t.push([qr(o),this.height,Yr(o)]),t.push(i)}}function T8(n){return{upper:new Ah("upper",n.upper),lower:new Ah("lower",n.lower),hold:new Ah("hold",n.hold)}}const A8=`<div class="sail-dial">
<svg viewBox="0 0 126 110" aria-label="Plan view of the yards and apparent wind, bow up">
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
<div><small id="pointOfSail"></small><span id="relativeWind"></span><span id="windStrength"></span><span id="trim"></span></div></div>`;function qm(n,t,e){const i=t/Ve;document.getElementById("foreYard").setAttribute("transform",`rotate(${i} 0 -15)`),document.getElementById("mainYard").setAttribute("transform",`rotate(${i} 0 5)`),document.getElementById("windVector").setAttribute("transform",`rotate(${n.apparentAngle/Ve})`),document.getElementById("pointOfSail").textContent=n.pointOfSail,document.getElementById("relativeWind").textContent=`Heading ${Math.round(n.heading)}° ${ds(n.heading)}`,document.getElementById("windStrength").textContent=`Apparent wind ${n.apparentWind.toFixed(1)} kn`;const s=Math.round(n.bestBrace/Ve);document.getElementById("trim").textContent=e===0?"No drive under bare poles":n.pointOfSail==="In irons"?"Wind too far ahead":Math.abs(i-s)<4?"Yards drawing well":`Best trim near ${s>0?"+":""}${s}°`}const Xf=D_();function R8(n,t){const e=n.getContext("2d"),i=328,s=132;e.setTransform(2,0,0,2,0,0),e.clearRect(0,0,i,s);const o=60*Math.cos(t.latitude*Ve);let r=t.longitude,a=r,l=t.latitude,c=l;for(const y of t.fixes)r=Math.min(r,y.longitude),a=Math.max(a,y.longitude),c=Math.max(c,y.latitude),l=Math.min(l,y.latitude);const h=Math.max(68,(a-r)*o*s/(i-54),(c-l)*60+32),u=s/h,f=u*o,d=-60*u,p=i*.5-(r+a)*.5*f,g=s*.5-(c+l)*.5*d,m=p+t.longitude*f,x=g+t.latitude*d;e.save(),e.translate(p,g),e.scale(f,d),e.fillStyle="#435a59",e.fill(Xf,"evenodd"),e.strokeStyle="#adbb9c",e.lineWidth=.81/Math.abs(d),e.stroke(Xf),e.restore(),e.lineWidth=.6,e.strokeStyle="#cad3c335",e.beginPath();for(let y=p%f;y<i;y+=f)e.moveTo(y,0),e.lineTo(y,s);for(let y=g%(-d/2);y<s;y-=d/2)e.moveTo(0,y),e.lineTo(i,y);e.stroke(),e.font="10px Georgia",e.strokeStyle=e.fillStyle="#e6eee9",e.fillText("N",13,17),e.beginPath(),e.moveTo(17,36),e.lineTo(17,21),e.lineTo(13,27),e.moveTo(17,21),e.lineTo(21,27),e.stroke();const v=[50,20,10,5,2,1].find(y=>y*u<58)??1;e.fillText(`${v} nmi`,i-66,110),e.fillRect(i-66,115,u*v,1),e.lineWidth=.96,e.strokeStyle="#ecd7a195",e.setLineDash([4,4]),e.beginPath(),e.moveTo(m,x);for(let y=t.track.leg;y>=0&&y<Vi.length;y+=t.track.direction){const M=Vi[y];e.lineTo(p+M.longitude*f,g+M.latitude*d)}e.stroke(),e.setLineDash([]),e.beginPath();for(const y of t.fixes)e.lineTo(p+f*y.longitude,g+d*y.latitude);e.lineTo(m,x),e.strokeStyle="#89d8cd",e.lineWidth=1.6,e.stroke(),e.fillStyle="#f1cd8e";for(const y of t.fixes){const M=y===t.fixes[0]||y.time%14400===0?2.5:1.2;e.beginPath(),e.arc(p+f*y.longitude,g+d*y.latitude,M,0,Math.PI*2),e.fill()}e.save(),e.translate(m,x),e.rotate(t.heading*Ve),e.beginPath(),e.moveTo(0,-10),e.lineTo(-4.2,7),e.lineTo(0,4),e.lineTo(4.2,7),e.closePath(),e.fill(),e.restore()}const ie=n=>document.getElementById(n),$t=n=>ie(n),Ym=b8(),$m=T8(Ym),It=new X1($m),qi=new k4,bi=ie("panel"),Zm=ie("drawer");let ri=null,La=null,lr=1,Zi=!1,qf=0,Iu="",Fs="All",Yf=-1,$f=-1,Nu=performance.now(),Zf=0,Kf=Math.floor(It.time/1800),Vs=It.spread,qs=It.brace,Ct;function _0(n){const t=ie("message");t.hidden=!1,t.textContent=n,clearTimeout(qf),qf=window.setTimeout(()=>t.hidden=!0,2600)}function Wt(n,t){const e=ie(n);e.textContent!==t&&(e.textContent=t)}function Pi(n,t){n.setAttribute("aria-pressed",String(t))}function Qi(){ri&&ri!=="profile"&&ri!=="dogs"&&$t(ri).classList.remove("on"),ri=null,Zm.hidden=!0,La=null,bi.replaceChildren()}function Er(n,t,e){Qi(),ri=n,n!=="profile"&&n!=="dogs"&&$t(n).classList.add("on"),Wt("panelTitle",t),Wt("kicker",e),Zm.hidden=!1,bi.scrollTop=0,ie("rates").hidden=!0}function Yi(){for(const t of document.querySelectorAll("[data-mode]"))Pi(t,t.dataset.mode===Ct.mode);for(const t of document.querySelectorAll("[data-level]"))Pi(t,t.dataset.level===Ct.level);ie("sectionTools").hidden=Ct.mode!=="cutaway";const n=Ct.mode==="bottle";ie("boardTools").hidden=Ct.level==="all"&&!n,$t("board").hidden=n,$t("storm").hidden=!n,Pi($t("storm"),Ct.stormy),ie("boardTools").classList.toggle("below",Ct.mode==="cutaway"),ie("walkKeys").hidden=!Ct.walk||Ct.aloft,ie("aloft").hidden=Ct.level!=="upper",Wt("aloft",Ct.aloft?"Back on deck":"Crow’s nest"),Pi($t("aloft"),Ct.aloft),$t("glass").hidden=!Ct.aloft,Pi($t("glass"),Ct.glass),ie("optics").hidden=!Ct.glass,ie("sighting").hidden=!Ct.aloft,ie("board").querySelector("span").textContent=Ct.walk?"Leave deck":"Walk deck";for(const t of["zoomIn","zoomOut"])$t(t).disabled=Ct.walk;$t("labels").disabled=Ct.walk||Ct.mode==="bottle",Pi($t("labels"),Ct.showLabels&&Ct.mode!=="bottle")}function na(n,t,e=!1){Qi(),Ct.display(n,t,e),Yi()}function Uu(n){if(!It.issue(n,Vs,qs)){_0("Not enough fit hands for this order.");return}ie("message").hidden=!0;const t=n==="muster"?"upper":"all";!Ct.walk&&Ct.mode==="exterior"&&Ct.level!==t?na("exterior",t):Qi(),qi.pipe(),Da()}function Rh(){const n=Math.round(qs*180/Math.PI);Wt("angle",`${n>0?"+":""}${n}°`);const t=It.sea.track.moored&&Vs>0;$t("giveOrder").disabled=!!It.order||!t&&Vs===It.spread&&qs===It.brace,Wt("sailAction",t?"Weigh anchor and sail":"Give order"),qm(It.sea,qs,Vs);for(const e of bi.querySelectorAll("[data-spread]"))Pi(e,Number(e.dataset.spread)===Vs)}function C8(){Er("sails","Set sails","Sailing orders"),Vs=It.spread,qs=It.brace,bi.innerHTML=`${A8}
    ${kh.map(n=>`<button class="choice" data-spread="${n.spread}"><span>${n.name}<small>${n.description}</small></span><b>${Math.round(n.spread*100)}%</b></button>`).join("")}
    <div class="row"><label for="brace">Brace the yards</label><b id="angle"></b></div>
    <input id="brace" type="range" min="-34" max="34" step="1" value="${Math.round(qs*180/Math.PI)}">
    <div class="row"><small>Port</small><small>Square</small><small>Starboard</small></div>
    <button class="primary" id="giveOrder"><span id="sailAction">Give order</span> ${ys("next")}</button>`;for(const n of bi.querySelectorAll("[data-spread]"))n.onclick=()=>{Vs=Number(n.dataset.spread),Rh()};ie("brace").oninput=n=>{qs=Number(n.target.value)*Math.PI/180,Rh()},$t("giveOrder").onclick=()=>Uu("sail"),Rh()}function Km(n){if(n.waiting)return`Waiting at ladder · ${n.station.task}`;if(n.path.length)return`${n.pose==="climb"?"Climbing":"Moving"} · ${n.station.task}`;if(n.station.activity==="meal"){if(!ku(n))return"Waiting for a portion at mess";const t=xc(n.lastMeal);return`${t.name} · ${t.food}`}if(n.station.activity==="play"){const t=n.station.game;return!t||!t.moveCount?"Setting out the draughts board":t.winner?`${It.people[t.winner].name} won at draughts`:`Draughts · Move ${t.moveCount} · ${It.people[t.turn>0?t.port:t.starboard].name} to play`}return n.station.task}function Gl(){const n=ie("roster"),t=Iu.trim().toLowerCase();let e=0;for(const i of n.querySelectorAll("[data-id]")){const s=It.people[Number(i.dataset.id)],o=Km(s),r=Fs==="All"||s.division===Fs||s.deck===Fs||Fs==="Sick list"&&s.sick||Fs==="Aloft"&&s.y>1.45||Fs==="On orders"&&It.order?.party.includes(s);i.hidden=!r||!!t&&!`${s.name} ${s.role} ${s.station.task} ${o}`.toLowerCase().includes(t),!i.hidden&&(e++,Wt(`duty-${s.id}`,o))}Wt("showing",`${e} of ${It.people.length}`),ie("emptyRoster").hidden=e>0}function M0(){Er("crew","Ship’s company","Muster book"),bi.innerHTML=`<div class="row"><input id="search" type="search" placeholder="Name, role or task" aria-label="Search crew"><select id="filter" aria-label="Filter by watch or deck">${["All","Port","Starboard","Day duty","upper","lower","hold","Aloft","On orders","Sick list"].map(e=>`<option value="${e}">${e in Wl?Wl[e]:e}</option>`).join("")}</select></div>
  <div class="row"><small id="showing"></small><small id="division"></small></div><div id="roster"></div>`,ie("roster").innerHTML=It.people.map(e=>`<button class="person" data-id="${e.id}"><span>${e.name}<small>${e.role} · ${e.division}</small><em id="duty-${e.id}"></em></span>${ys("next")}</button>`).join("")+'<p id="emptyRoster" hidden>No matching crew.</p>',ie("roster").insertAdjacentHTML("beforebegin",'<button class="back" id="dogTeam">Expedition dogs · 6 ›</button>'),$t("dogTeam").onclick=()=>t1();const n=ie("search"),t=ie("filter");n.value=Iu,t.value=Fs,n.oninput=()=>{Iu=n.value,Gl()},t.onchange=()=>{Fs=t.value,Gl()},ie("roster").onclick=e=>{const i=e.target.closest("[data-id]");i&&y0(It.people[Number(i.dataset.id)])},Wt("division",`${It.watch.on} on watch`),Gl()}function Jm(n){return{Energy:n.energy,Satiety:n.satiety,Warmth:n.warmth,Hydration:100-n.thirst,Morale:n.morale,Health:n.health}}function P8(n){return`<div class="metrics">${Object.entries(n).map(([t,e])=>`<div><div class="row"><span>${t}</span><span id="value-${t}">${Math.round(e)}%</span></div><progress id="${t}" max="100" value="${e}" aria-label="${t}"></progress></div>`).join("")}</div>`}function Qm(n){Wt("assignment",Km(n)),Wt("where",`${n.y>2?"Aloft":Wl[n.deck]} · ${n.division}${n.sick?" · Sick list":""}`);const t=n.station.partner;$t("partner").hidden=t===void 0,t!==void 0&&Wt("partner",`With ${It.people[t].name} ›`),Wt("routine",`${xc(n.lastMeal).name} at ${xo(n.lastMeal)} · Last drink ${xo(n.lastDrink)}`),Wt("sleep",`${(n.workToday/Ke).toFixed(1)} h on duty · ${(n.sleepToday/Ke).toFixed(1)} h asleep`),Wt("clothes",n.wet>40?"Clothing wet":n.wet>8?"Clothing damp":"Clothing dry"),Wt("study",n.lessons>0?`${Math.floor(n.lessons/60)} min in class`:"");for(const[e,i]of Object.entries(Jm(n))){const s=ie(e);s.value=i,Wt(`value-${e}`,`${Math.round(i)}%`)}ie("history").innerHTML=n.history.map(e=>`<div class="entry"><time>${xo(e.at)}</time>${e.text}</div>`).join("")}function jm(){const n=It.people.find(t=>t.station.activity==="dogs");Wt("handler",n?(n.path.length?"Coming to feed the team: ":"Feeding the team: ")+n.name:"Feeding rounds at 08:00 and 18:30");for(const t of It.dogs){const e={rest:"Resting",alert:"Alert",trot:"Trotting",feed:"Eating"}[t.pose];Wt("dogState-"+t.id,e+" · Last fed "+xo(t.lastFed)+" · "+Math.round(100-t.hunger)+"% fed")}}function t1(n){Er("dogs","Expedition dogs","Upper deck"),bi.innerHTML=`<button class="back" id="back">${ys("back")} All crew</button>
    <p id="handler"></p>${It.dogs.map(t=>`<button class="person" data-dog="${t.id}">
    <span>${t.name}<small>${t.id===5?"Captain’s retriever":"Sledge dog"}</small><em id="dogState-${t.id}"></em></span>${ys("eye")}</button>`).join("")}`,$t("back").onclick=M0;for(const t of bi.querySelectorAll("[data-dog]")){const e=It.dogs[Number(t.dataset.dog)];Pi(t,e===n),t.onclick=()=>{if(Ct.showDog(e),Yi(),innerWidth<740)Qi();else for(const i of bi.querySelectorAll("[data-dog]"))Pi(i,i===t)}}jm()}function L8(n){"role"in n?y0(n):t1(n)}function y0(n){Er("profile",n.name,n.role),La=n,bi.innerHTML=`<button class="back" id="back">${ys("back")} All crew</button>
    <h3 id="assignment"></h3><p id="where"></p><button id="partner" hidden></button>
    <small>${n.mess?`Mess ${n.mess}`:"Wardroom"} · ${n.yearsAtSea===0?"First year":`${n.yearsAtSea} ${n.yearsAtSea===1?"year":"years"}`} at sea</small>
    <button class="primary" id="locate">${ys("eye")} Follow sailor</button>
    <div id="condition">${P8(Jm(n))}</div>
    <p><span id="routine"></span><br><span id="sleep"></span><br><span id="clothes"></span> <span id="study"></span></p>
    <small>Recent duties</small><div id="history"></div>`,$t("partner").onclick=()=>{n.station.partner!==void 0&&y0(It.people[n.station.partner])},$t("back").onclick=M0,$t("locate").onclick=()=>{Ct.follow(n),Yi(),innerWidth<740&&Qi()},Qm(n)}function e1(){const n=It.log[0],{sea:t,stores:e}=It;Wt("run",`${(t.distance/er).toFixed(2)} nmi`);const i=t.track.tack?t.track.tack>0?"Port tack":"Starboard tack":t.pointOfSail;Wt("course",`${Math.round(t.heading)%360}° ${ds(t.heading)} · ${i}`),Wt("nextMark",t.track.destination.name),Wt("rangeToMark",t.track.moored?"Made fast":`${ds(t.track.bearing)} · ${t.track.range.toFixed(1)} nmi`),Wt("position",t.position);const{lastLog:s,lastLatitude:o}=It.observations;Wt("chipLog",s?`${s.speed.toFixed(2)} kn · ${xo(s.time)}`:"Not yet cast"),Wt("latitudeBySun",o?`${o.latitude} · ${Fh(o.time)}`:"No sight yet"),Wt("weather",`${t.report} · ${t.temperature.toFixed(1)} °C`),Wt("pressure",`${(t.pressure/33.864).toFixed(2)} inHg`),Wt("elevation",`${Math.abs(t.elevation/Ve).toFixed(1)}° ${t.elevation>=0?"above":"below"} horizon`),Wt("ice",t.ice>.72?t.longitude<-91?"Fast ice nearby":"Loose sailing ice":t.ice>.05?"Opening leads":"Open water"),Wt("food",`${Math.floor(e.food/(3*It.people.length))} days`),Wt("water",`${Math.floor(e.freshWater).toLocaleString()} L`),Wt("heating",`${e.storesHeat.toFixed(1)} °C · ${(e.coal/1e3).toFixed(2)} t coal`),Wt("range",`${Math.floor(e.mealsReady)} portions ready`),Wt("pantry",`${Math.floor(e.pantry)} raw · ${Math.round(e.inTransit)} in transit`),Wt("served",`${e.mealsServed} meals`),Wt("firebox",`${e.firebox.toFixed(1)} kg alight`),Wt("bilge",`${e.hullWater.toFixed(1)} L`),Wt("conditionRig",`${Math.round(e.canvasCondition)}%`),Wt("planks",`${Math.round(e.planking)}%`),Wt("clean",`${Math.round(e.deckCleanliness)}%`),Wt("footing",e.snowDepth>=.1?`${e.snowDepth.toFixed(1)} mm snow`:e.wetDeck>.55?"Wet planking":e.wetDeck>.14?"Damp planking":"Dry planking"),R8(ie("plot"),t),!(n.time===$f&&ie("journal").dataset.last===n.text)&&($f=n.time,ie("journal").dataset.last=n.text,ie("journal").innerHTML=It.log.map(r=>`<div class="entry"><time>${xo(r.time)}<small>${Fh(r.time).slice(0,-5)}</small></time><span>${r.text}</span></div>`).join(""))}function Ch(n){return Object.entries(n).map(([t,e])=>`<div class="row"><span>${e}</span><strong id="${t}"></strong></div>`).join("")}function D8(){Er("log","Ship’s log","Western division · 1852"),bi.innerHTML=`<canvas id="plot" width="656" height="264" aria-label="Dead reckoning track"></canvas>
    <div class="logDetail">Half-hour fixes · last 24 h · dashed line ahead</div>
    ${Ch({position:"Reckoning",course:"Heading",nextMark:"Next mark",rangeToMark:"Bearing",run:"Distance sailed",weather:"Weather",pressure:"Barometer",elevation:"Sun",ice:"Sea ice"})}
    <details><summary>Watch observations</summary>${Ch({chipLog:"Last log cast",latitudeBySun:"Noon latitude"})}</details>
    <details><summary>Stores and ship’s condition</summary>${Ch({food:"Provisions",range:"Galley",pantry:"Pantry",served:"Issued",water:"Fresh water",heating:"Lower deck",firebox:"Heating stove",bilge:"Bilge water",conditionRig:"Sails",planks:"Planking",clean:"Deck cleanliness",footing:"Upper deck"})}</details>
    <h3>Watch entries</h3><div id="journal"></div>`,e1()}function I8(){Er("guide","Aboard Resolute","Arctic search · 1852"),bi.innerHTML=`<h3>Inspect the ship</h3>
    <p>Drag to orbit, scroll or pinch to zoom. Right-drag or use two fingers to pan. Choose a deck to lift it out of the hull. Select Walk deck, then drag to look and use WASD or the arrows to move.</p>
    <p>In Cutaway, drag the section slider or reverse the exposed side. X-ray shows the crew through the ship. Turn on labels and select one for a closer view.</p>
    <p>In Bottle, drag to turn the view and zoom to inspect the miniature. Stormy seas changes the water and weather inside the bottle only. The crew still follows your orders and the voyage weather. Choose a deck to leave the bottle.</p>
    <p>Approach a hatch on foot and press E or use the ladder button. On the lower deck, approach the forward end to descend to the hold or the after end to return above.</p>
    <p>Choose Upper → Crow’s nest. Drag or use the arrow keys to scan the horizon. Raise Glass ×4 to look for HMS North Star while she’s in company. The bearing is relative to true north.</p>
    <h3>Command the watch</h3>
    <p>Give one order at a time. The company moves through the hatches and climbs to the tops. Stand down releases a party. After muster, dismiss the hands to resume their watch.</p>
    <p>Ready guns and Fire are a fictional ceremonial salute, not a reconstruction of the ship’s armament. Select Crew to follow an individual through work, meals and rest.</p>
    <p>The helm beats to windward on alternating tacks when the wind is ahead. You still control the yards. Check the apparent wind after a turn, then use Set sails to brace for the new tack.</p>
    <h3>Time and controls</h3>
    <p>Change speed beside the clock to follow a full watch. Space pauses, R resets the camera, L toggles labels, H hides the instruments and Esc leaves a panel or deck walk.</p>
    <h3>Historical basis</h3>
    <p>On 2 August 1852, Resolute ran northwest through loose ice. Her master recorded a southeast breeze, a change of course for Cape Horsburgh, then swell, mist and snow. The opening passage follows his account. Positions, weather readings and later tracks are estimates, not a replay.</p>
    <p>The officer of the watch steers through Lancaster Sound towards Beechey Island. The crew takes in canvas near the rendezvous. Set sail again to retrace the route. The chart uses a modern <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-coastline/" target="_blank" rel="noopener">Natural Earth</a> coastline and simulated dead reckoning.</p>
    <p>The Admiralty plans guide the compartments. Furnishings, rig details and daily routines are interpretations. The human crew is fictional. Lion, Shakings, Oosky, Sophy and Jenny were the sledge dogs. Naps was the captain’s retriever.</p>
    <p>${[["Upper deck","2224"],["Lower deck","2225"],["Hold","2223"],["Profile","2226"]].map(([n,t])=>`<a href="https://commons.wikimedia.org/wiki/File:RESOLUTE_1850_RMG_J${t}.png" target="_blank" rel="noopener">${n}</a>`).join(" · ")}<br><a href="https://archive.org/details/eventfulvoyageof00mdou" target="_blank" rel="noopener">McDougall’s account of the voyage</a><br><a href="https://maritimearchaeologytrust.org/6829-viiyrz/" target="_blank" rel="noopener">Maritime Archaeology Trust</a></p>`}function Da(){const n=It.order;if($t("ready").disabled=!!n,$t("sails").disabled=!!n,$t("muster").disabled=!!n&&n.kind!=="muster",$t("fire").disabled=!It.ready,Wt("readiness",It.ready?"Ready":n?.kind==="salute"?"Assembling":"At rest"),Wt("rigState",It.sailName),Wt("musterState",n?.kind==="muster"?"Dismiss":"All hands"),ie("order").hidden=!n,!n)return;Wt("orderTitle",n.completed?It.ready?"Ready to fire":"Roll complete":n.name);const t=n.arrived<n.party.length?`${n.arrived} / ${n.party.length} at stations`:n.completed?`${n.arrived} standing by`:n.kind==="anchor"?"Clearing the cable":n.kind==="sail"?It.sea.track.moored&&n.targetSpread>0?"Heaving at the windlass":n.targetSpread===n.initialSpread?"Bracing the yards":"Handling canvas":n.kind==="muster"?"Calling the roll":"Salute party assembled";Wt("orderDetail",Zi&&!n.completed?`Paused · ${t}`:t),ie("progress").value=It.progress,Wt("dismiss",n.completed&&n.kind==="muster"?"Dismiss":"Stand down")}function Ph(){Zi=!Zi,$t("pause").innerHTML=ys(Zi?"play":"pause"),$t("pause").setAttribute("aria-label",Zi?"Resume":"Pause"),Pi($t("pause"),Zi),Da()}function Lh(){ie("hud").hidden=!ie("hud").hidden,ie("restore").hidden=!ie("hud").hidden,ie("hud").hidden&&Qi()}function N8(){for(const[n,t]of Object.entries({sails:C8,crew:M0,log:D8,guide:I8}))$t(n).onclick=()=>ri===n?Qi():t();for(const n of document.querySelectorAll("[data-mode]"))n.onclick=()=>na(n.dataset.mode,"all");for(const n of document.querySelectorAll("[data-level]"))n.onclick=()=>{const t=n.dataset.level;na(Ct.mode==="bottle"&&t!=="all"?"exterior":Ct.mode,t,Ct.walk)};for(const n of document.querySelectorAll("[data-rate]"))n.onclick=()=>{lr=Number(n.dataset.rate),Zi&&Ph(),Wt("rate",`${lr}×`),ie("rates").hidden=!0};$t("close").onclick=Qi,$t("pause").onclick=Ph,$t("rate").onclick=()=>{ie("rates").hidden=!ie("rates").hidden;for(const n of document.querySelectorAll("[data-rate]"))Pi(n,Number(n.dataset.rate)===lr)},document.addEventListener("pointerdown",n=>{n.target.closest("#timeControls")||(ie("rates").hidden=!0)}),$t("zoomIn").onclick=()=>Ct.zoom(.77),$t("zoomOut").onclick=()=>Ct.zoom(1.3),$t("reset").onclick=()=>{Ct.reset(),Yi()},$t("flip").onclick=()=>Ct.flip(),$t("labels").onclick=()=>{Ct.showLabels=!Ct.showLabels,Yi()},$t("storm").onclick=()=>{Ct.stormy=!Ct.stormy,Yi()},$t("board").onclick=()=>na("exterior",Ct.level,!Ct.walk),$t("ladder").onclick=()=>Ct.takeLadder(),$t("glass").onclick=()=>{Ct.setGlass(!Ct.glass),Yi()},$t("aloft").onclick=()=>{Qi(),Ct.lookout(),Yi()},ie("slice").oninput=n=>Ct.setSlice(Number(n.target.value)),$t("ready").onclick=()=>Uu("salute"),$t("fire").onclick=()=>{It.fire()&&(!Ct.walk&&Ct.mode==="exterior"&&Ct.level!=="all"&&na("exterior","all"),qi.salute(),_0("Salute fired. Party dismissed."),Da())},$t("dismiss").onclick=()=>{It.release(),Da()},$t("muster").onclick=()=>It.order?.kind==="muster"?$t("dismiss").click():Uu("muster"),$t("sound").onclick=async()=>{await qi.toggle();const n=$t("sound");n.innerHTML=ys(qi.enabled?"sound":"mute"),n.title=qi.enabled?"Mute sound":"Enable sound",n.setAttribute("aria-label",n.title),qi.enabled&&qi.bells(1)},$t("restore").onclick=$t("expand").onclick=Lh;for(const n of document.querySelectorAll("[data-move]"))n.onpointerdown=t=>{n.setPointerCapture(t.pointerId),Ct.keys.add(n.dataset.move)},n.onlostpointercapture=()=>Ct.keys.delete(n.dataset.move);window.addEventListener("keydown",n=>{if(n.code==="Escape"){ie("hud").hidden?Lh():ri?Qi():Ct.glass?$t("glass").click():Ct.walk?$t("board").click():ie("rates").hidden=!0;return}n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement||(Ct.keys.add(n.code),!n.repeat&&(n.code==="Space"&&(n.preventDefault(),Ph()),n.code==="KeyR"&&$t("reset").click(),n.code==="KeyE"&&!ri&&Ct.takeLadder(),n.code==="KeyL"&&$t("labels").click(),n.code==="KeyH"&&Lh(),n.key==="?"&&$t("guide").click()))}),window.addEventListener("keyup",n=>Ct.keys.delete(n.code)),window.addEventListener("blur",()=>Ct.keys.clear()),document.addEventListener("visibilitychange",()=>{Nu=performance.now()}),Wt("count",String(It.people.length)),Yi()}function U8(){Wt("date",Fh(It.time)),Wt("clock",xo(It.time,!0)),Wt("watchName",It.watch.name),Wt("region",It.sea.track.region==="Baffin Bay"&&It.sea.ice<.05?"North Water":It.sea.track.region),Wt("speed",It.sea.speed.toFixed(1)),Wt("wind",It.sea.wind.toFixed(1)),Wt("direction",ds(It.sea.windBearing)),ie("needle").style.transform=`rotate(${It.sea.windBearing}deg)`,ri==="sails"&&qm(It.sea,qs,Vs),Da(),ri==="profile"&&La&&Qm(La),ri==="crew"&&(Wt("division",`${It.watch.on} on watch`),Gl()),ri==="log"&&e1(),ri==="dogs"&&jm()}function n1(n){const t=Math.min(.5,Math.max(0,(n-Nu)/1e3));Nu=n;const e=It.order;Zi||It.advance(t*lr),e&&!It.order&&e.kind==="sail"&&_0(It.log[0].text),Kf!==Math.floor(It.time/1800)&&(Kf=Math.floor(It.time/1800),lr<600&&qi.bells(It.observations.bellsSounded)),Yf!==Math.floor(It.time)&&(Yf=Math.floor(It.time),U8());const i=Ct.level;if(Ct.render(It,La?.id??null,t,Zi,lr),Ct.aloft){const o=(Ct.sightLine+It.sea.heading)%360,r=Ct.seesConsort?" · HMS North Star":"";Wt("sighting",`${String(Math.round(o)%360).padStart(3,"0")}° true · ${ds(o)}${r}`)}const s=Ct.ladderDestination;if($t("ladder").hidden=!s,$t("aloft").hidden=Ct.level!=="upper"||!!s,s&&Wt("ladder",`Ladder · ${Wl[s]}`),qi.enabled){const o=Ct.level==="lower"&&It.people.some(r=>r.station.activity==="fiddle"&&!r.path.length);qi.ambience(It.sea,Ct.level,Zi,Ct.footfall!==Zf,o),Zf=Ct.footfall}i!==Ct.level&&Yi(),requestAnimationFrame(n1)}c1();try{Ct=new o8(ie("scene"),It.people.length,L8,Ym,$m),N8(),n1(performance.now()),ie("loader").hidden=!0}catch(n){throw ie("loader").textContent="The model could not start. Check WebGL 2 support in your browser.",n}
