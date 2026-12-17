(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&l(n)}).observe(document,{childList:!0,subtree:!0});function c(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function l(e){if(e.ep)return;e.ep=!0;const r=c(e);fetch(e.href,r)}})();const u=[{id:"victory",name:"HMS Victory",voyage:"Trafalgar",year:1805,page:"./victory.html",portrait:new URL(""+new URL("victory-CGamJaws.webp",import.meta.url).href,import.meta.url)},{id:"resolute",name:"HMS Resolute",voyage:"Arctic expedition",year:1852,page:"./resolute.html",portrait:new URL(""+new URL("resolute-D0eZIwVO.webp",import.meta.url).href,import.meta.url)},{id:"warrior",name:"HMS Warrior",voyage:"Ironclad",year:1861,page:"./warrior.html",portrait:new URL(""+new URL("warrior-BjPodkvk.webp",import.meta.url).href,import.meta.url)}],o=document.querySelector(".fleet"),a=document.querySelector("main.cabinet")??document.createElement("dialog"),s=o?"h2":"h1";a.innerHTML=`
  <div class="collection">
    ${o?'<button class="close-cabinet" aria-label="Close collection">×</button>':""}
    <${s} id="fleet-title">The ship collection</${s}>
    <nav aria-label="Choose a ship">
      ${u.map(t=>`
        <a class="bottle" href="${t.page}" ${o?.dataset.ship===t.id?'aria-current="page"':""}>
          <span class="glass"><img loading="${o?"lazy":"eager"}" alt="" src="${t.portrait}"></span>
          <span class="ledge"></span>
          <span class="engraving">${t.name}<span>${t.voyage} · ${t.year}</span></span>
        </a>`).join("")}
    </nav>
  </div>`;o&&a instanceof HTMLDialogElement&&(a.className="cabinet",a.setAttribute("aria-labelledby","fleet-title"),document.body.append(a),o.onclick=()=>a.showModal(),a.addEventListener("click",t=>{(t.target===a||t.target instanceof Element&&t.target.closest(".close-cabinet, [aria-current]"))&&(t.preventDefault(),a.close())}));
