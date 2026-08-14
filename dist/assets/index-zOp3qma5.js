(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=function(e){return e.AVAILABLE=`AVAILABLE`,e.RESERVED=`RESERVED`,e.SOLD_OUT=`SOLD_OUT`,e}({});function t(e,t){return`
    <div class="movie-card ${t?`selected-movie`:``}" data-id="${e.id}">
      <h3>${e.title}</h3>
      <p class="movie-meta"><strong>Género:</strong> ${e.genre} | <strong>Duración:</strong> ${e.duration}</p>
      <p class="movie-price"><strong>Precio:</strong> $${e.price.toLocaleString(`es-CL`)}</p>
      <button type="button" class="btn-select-movie" data-id="${e.id}">
        ${t?`✓ Seleccionada`:`Seleccionar Película`}
      </button>
    </div>
  `}function n(t,n){let r=[`A`,`B`,`C`,`D`,`E`,`F`,`G`,`H`,`I`,`J`,`K`,`L`,`M`],i=Array.from({length:10},(e,t)=>t+1),a=`
    <div class="screen-indicator">
      <div class="screen-bar"></div>
      <small>PANTALLA</small>
    </div>
    <div class="seat-grid">
  `;return r.forEach(r=>{a+=`<div class="seat-row"><span class="row-label">${r}</span>`,i.forEach(i=>{let o=`${r}-${i}`,s=t.find(e=>e.seatId===o),c=s?s.status:e.AVAILABLE,l=n.includes(o),u=c===e.AVAILABLE,d=l?`selected`:c.toLowerCase();a+=`
        <button
          type="button"
          class="seat-btn ${d}"
          data-seat="${o}"
          ${!u&&!l?`disabled`:``}
          title="Asiento ${o} (${c})"
        >
          ${i}
        </button>
      `}),a+=`</div>`}),a+=`</div>`,a}var r=[{id:`M1`,title:`Spiderman: Un Nuevo Día`,genre:`Acción`,price:6e3,duration:`2h 15m`},{id:`M2`,title:`La Odisea`,genre:`Aventura`,price:6e3,duration:`2h 40m`},{id:`M3`,title:`Paw Patrol: La Película`,genre:`Animación`,price:4e3,duration:`1h 30m`},{id:`M4`,title:`Moana 2`,genre:`Fantasía`,price:5e3,duration:`1h 45m`}],i=[];[`A`,`B`,`C`,`D`,`E`,`F`,`G`,`H`,`I`,`J`,`K`,`L`,`M`].forEach(t=>{for(let n=1;n<=10;n++){let r=`${t}-${n}`,a=t===`B`&&n===4||t===`E`&&n===5||t===`M`&&n===10;i.push({seatId:r,status:a?e.RESERVED:e.AVAILABLE})}});var a=null,o=[];async function s(){let e=document.getElementById(`contenedor-peliculas`);if(e){e.innerHTML=`<p class='loading'>Cargando cartelera de películas...</p>`;try{await new Promise(e=>setTimeout(e,400)),e.innerHTML=``,r.forEach(n=>{let r=a?.id===n.id;e.innerHTML+=t(n,r)}),c()}catch(t){e.innerHTML=`<div class="alerta-error"><p>${t instanceof Error?t.message:`Error al cargar cartelera`}</p></div>`}}}function c(){let e=document.querySelectorAll(`.btn-select-movie`),t=document.getElementById(`txt-pelicula`),n=document.getElementById(`sala-instruccion`);e.forEach(e=>{e.addEventListener(`click`,e=>{let i=e.currentTarget;if(!i||!t)return;let c=i.getAttribute(`data-id`),u=r.find(e=>e.id===c);if(u){a=u,t.value=`${u.title} ($${u.price.toLocaleString(`es-CL`)})`,n&&(n.style.display=`none`),o=[];let e=document.getElementById(`txt-asiento`);e&&(e.value=``),s(),l(),d()}})})}function l(){let e=document.getElementById(`contenedor-sala`);if(e){if(!a){e.innerHTML=``;return}e.innerHTML=n(i,o),u()}}function u(){let e=document.querySelectorAll(`.seat-btn:not(:disabled)`),t=document.getElementById(`txt-asiento`),n=document.getElementById(`txt-cantidad`),r=document.getElementById(`bloque-error`);!t||!n||e.forEach(e=>{e.addEventListener(`click`,e=>{let i=e.currentTarget;if(!i)return;let a=i.getAttribute(`data-seat`);if(!a)return;let s=parseInt(n.value,10)||1;if(o.includes(a))o=o.filter(e=>e!==a);else{if(o.length>=s){r&&(r.textContent=`Solo puedes seleccionar hasta ${s} asiento(s).`);return}o.push(a)}r&&(r.textContent=``),t.value=o.join(`, `),l(),d()})})}function d(){let e=document.getElementById(`lbl-total`),t=document.getElementById(`txt-cantidad`);if(!e||!t)return;if(!a){e.textContent=`$0`;return}let n=parseInt(t.value,10)||0;e.textContent=`$${(a.price*n).toLocaleString(`es-CL`)}`}function f(){let t=document.getElementById(`form-reserva`),n=document.getElementById(`txt-cantidad`),r=document.getElementById(`txt-asiento`),c=document.getElementById(`txt-pelicula`);!t||!n||!r||!c||(n.addEventListener(`input`,()=>{o=[],r.value=``,l(),d()}),t.addEventListener(`submit`,r=>{r.preventDefault();let c=document.getElementById(`txt-nombre`),u=document.getElementById(`bloque-error`),f=document.getElementById(`bloque-exito`);if(!c||!u||!f)return;if(u.textContent=``,f.textContent=``,!a){u.textContent=`Error: Por favor selecciona una película de la cartelera.`;return}let p=c.value.trim(),m=parseInt(n.value,10);if(p.length<3){u.textContent=`Error: El nombre debe tener al menos 3 caracteres.`;return}if(o.length!==m){u.textContent=`Error: Has indicado ${m} entrada(s), pero seleccionaste ${o.length} asiento(s) en el mapa.`;return}o.forEach(t=>{let n=i.find(e=>e.seatId===t);n&&(n.status=e.RESERVED)});let h=a.price*m;f.innerHTML=`
      <strong>¡Reserva Exitosa!</strong><br>
      • Película: ${a.title}<br>
      • Cliente: ${p}<br>
      • Asientos: [${o.join(`, `)}]<br>
      • Total Pagado: $${h.toLocaleString(`es-CL`)}
    `,o=[],a=null,t.reset(),l(),s(),d()}))}document.addEventListener(`DOMContentLoaded`,()=>{s(),f()});