// ======= Landing / Catálogo =======
(function(){
  const categoriasSolicitadas = ['Todos','Lácteos','Fiambres','Alimentos en conserva','Snaks','Abarrotes','Menestras','Arroz'];
  const alias = { 'Snaks': 'Snacks' }; // el usuario pidió "snaks"; mapeamos a la categoría real "Snacks"
  const chipC = byId('chipContainer');
  const grid = byId('productosGrid');
  const noRes = byId('noResults');
  const search = byId('searchInput');
  const titulo = byId('tituloListado');
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // Chips de categorías
  categoriasSolicitadas.forEach((c,i)=>{
    const el = document.createElement('button');
    el.className = 'chip' + (i===0 ? ' active' : '');
    el.textContent = c;
    el.dataset.cat = c;
    el.addEventListener('click', ()=>{
      document.querySelectorAll('.chip').forEach(ch=>ch.classList.remove('active'));
      el.classList.add('active');
      render();
    });
    chipC.appendChild(el);
  });

  // Vista grid/lista
  const viewGrid = byId('viewGrid');
  const viewRows = byId('viewRows');
  viewGrid?.addEventListener('click',()=>{ grid.classList.remove('row-list'); viewGrid.classList.add('is-active'); viewRows.classList.remove('is-active'); });
  viewRows?.addEventListener('click',()=>{ grid.classList.add('row-list'); viewRows.classList.add('is-active'); viewGrid.classList.remove('is-active'); });

  // Búsqueda en tiempo real
  search?.addEventListener('input', ()=> render());

  function currentCat(){
    const active = document.querySelector('.chip.active');
    return active ? active.dataset.cat : 'Todos';
  }

  function matches(p, term){
    if(!term) return true;
    const t = term.toLowerCase();
    return p.nombre.toLowerCase().includes(t) || p.categoria.toLowerCase().includes(t) || (p.tags||[]).some(x=>x.toLowerCase().includes(t));
  }

  function filterByCategory(p, cat){
    if(cat==='Todos') return true;
    const real = alias[cat] || cat;
    return p.categoria === real;
  }

  function render(){
    const cat = currentCat();
    const term = (search?.value || '').trim();
    titulo.textContent = cat==='Todos' ? 'Todos los productos' : `Categoría: ${cat}`;
    grid.innerHTML = '';
    let data = window.PRODUCTOS.slice();
    if(cat !== 'Todos') data = data.filter(p=>filterByCategory(p, cat));
    if(term) data = data.filter(p=>matches(p, term));

    noRes.style.display = data.length ? 'none' : 'block';

    data.forEach(p=>{
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="thumb"><img src="${p.img}" alt="${p.nombre}" onerror="this.src=FALLBACK_SVG"/></div>
        <div class="body">
          <h3 class="title">${p.nombre}</h3>
          <div class="row between center">
            <span class="price">${money(p.precio)}</span>
            <a class="btn primary" href="producto.html?id=${encodeURIComponent(p.id)}">Ver detalle</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // Inicial
  render();

})();
// ====== CARRUSEL AUTOMÁTICO - 6 OFERTAS .JPG (SIN TEXTO) ======
const slides = byId('ofertasSlides');
const dots = byId('ofertasDots');
const prev = byId('prevOf');
const next = byId('nextOf');
let idx = 0;
let timer = null;

// Crear 6 puntos
function buildDots() {
  dots.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const d = document.createElement('button');
    d.className = i === 0 ? 'active' : '';
    d.addEventListener('click', () => goTo(i));
    dots.appendChild(d);
  }
}

function goTo(i) {
  idx = (i + 6) % 6;
  slides.style.transform = `translateX(-${idx * 100}%)`;
  [...dots.children].forEach((d, j) => d.classList.toggle('active', j === idx));
  resetAuto();
}

function nextSlide() { goTo(idx + 1); }
function prevSlide() { goTo(idx - 1); }
function startAuto() { timer = setInterval(nextSlide, 4000); }
function resetAuto() { clearInterval(timer); startAuto(); }

// Eventos
prev?.addEventListener('click', prevSlide);
next?.addEventListener('click', nextSlide);

// Pausar con hover
const carousel = document.getElementById('carousel');
carousel?.addEventListener('mouseenter', () => clearInterval(timer));
carousel?.addEventListener('mouseleave', startAuto);

// Iniciar
buildDots();
goTo(0); 