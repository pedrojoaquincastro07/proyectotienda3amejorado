// ======= Página de detalle de producto (similares hasta 10) =======
(function(){
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const prod = window.PRODUCTOS.find(p=>p.id===id) || window.PRODUCTOS[0];

  const cont = byId('prodView');
  cont.innerHTML = `
    <article class="prod-card prod-gallery">
      <img src="${prod.img}" alt="${prod.nombre}" onerror="this.src=FALLBACK_SVG"/>
      ${prod.oferta ? '<div class="badge">Oferta</div>' : ''}
    </article>
    <article class="prod-card prod-body">
      <h1>${prod.nombre}</h1>
      <div class="kv"><div class="k">Categoría</div><div>${prod.categoria}</div></div>
      <div class="kv"><div class="k">Precio</div><div class="price">${money(prod.precio)}</div></div>
      <p class="muted">${prod.desc||''}</p>

      <div class="qty-wrap">
        <label for="qty">Cantidad:</label>
        <input id="qty" type="number" min="1" value="1">
        <button id="btnCalc" class="btn primary">Calcular total</button>
      </div>

      <div class="totals" id="totalsBox" aria-live="polite">
        <div><strong>Subtotal:</strong> <span id="subT">${money(prod.precio)}</span></div>
        <div><strong>IGV (18%):</strong> <span id="igvT">${money(prod.precio*0.18)}</span></div>
        <div><strong>Total a pagar:</strong> <span id="totT">${money(prod.precio*1.18)}</span></div>
      </div>

      <div class="row" style="margin-top:12px">
        <a class="btn" href="index.html">← Seguir comprando</a>
        <a class="btn primary" href="#" onclick="alert('Simulación de compra: gracias por elegir 3A 🤝');return false;">Comprar ahora</a>
      </div>
    </article>
  `;

  const qty = byId('qty'), subT = byId('subT'), igvT = byId('igvT'), totT = byId('totT'), btn = byId('btnCalc');
  const IGV = window.__IGV ?? 0.18;
  function recalc(){
    const q = Math.max(1, parseInt(qty.value||'1',10));
    const sub = prod.precio * q;
    const igv = sub * IGV;
    const tot = sub + igv;
    subT.textContent = money(sub);
    igvT.textContent = money(igv);
    totT.textContent = money(tot);
  }
  qty?.addEventListener('input', recalc);
  btn?.addEventListener('click', recalc);
  recalc();

  // ===== Similares: hasta 10. Priorizamos misma categoría; si faltan, rellenamos con OFERTAS y luego con otros productos.
  function uniqueById(list){
    const seen = new Set(); const out = [];
    for(const x of list){
      if(!x || !x.id || x.id===prod.id) continue;
      if(seen.has(x.id)) continue;
      seen.add(x.id); out.push(x);
    }
    return out;
  }

  const mismaCat = window.PRODUCTOS.filter(p=>p.categoria===prod.categoria && p.id!==prod.id);
  const ofertas = window.PRODUCTOS.filter(p=>p.oferta && p.categoria!==prod.categoria);
  const otros = window.PRODUCTOS.filter(p=>p.id!==prod.id && p.categoria!==prod.categoria && !p.oferta);

  // Orden: mismaCat -> ofertas -> otros; garantizamos hasta 10 elementos
  let candidatos = uniqueById([...mismaCat, ...ofertas, ...otros]).slice(0, 10);

  const track = byId('simTrack');
  track.innerHTML = '';
  candidatos.forEach(s=>{
    const el = document.createElement('a');
    el.className = 'sim-item';
    el.href = 'producto.html?id=' + encodeURIComponent(s.id);
    el.innerHTML = `
      <img src="${s.img}" alt="${s.nombre}" onerror="this.src=FALLBACK_SVG"/>
      <div class="body">
        <div class="title">${s.nombre}</div>
        <div class="sim-price">${money(s.precio)}</div>
      </div>
    `;
    track.appendChild(el);
  });

  // Controles de desplazamiento horizontal
  let scrollX = 0;
  const step = 240;
  byId('simPrev').addEventListener('click', ()=> { scrollX = Math.max(0, scrollX - step); track.scrollTo({left:scrollX, behavior:'smooth'}); });
  byId('simNext').addEventListener('click', ()=> { scrollX = Math.min(track.scrollWidth, scrollX + step); track.scrollTo({left:scrollX, behavior:'smooth'}); });
})();
