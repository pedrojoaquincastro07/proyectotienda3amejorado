// ======= Base de datos de productos (puedes ampliar libremente) =======
/**
 * Estructura:
 * id, nombre, precio, categoria, img, desc, oferta (bool), tags[]
 * Categorías comunes: 'Lácteos', 'Menestras', 'Fiambres', 'Snacks', 'Alimentos en conserva', 'Abarrotes', 'Arroz'
 */
window.PRODUCTOS = [
  {id:'L001', nombre:'Leche Gloria entera 1L', precio:3.80, categoria:'Lácteos', img:'img/leche-1L.webp', desc:'Leche entera UHT 1L, fuente de calcio.', oferta:false, tags:['calcio','leche']},
  {id:'L002', nombre:'Yogurt Laive fresa 900g', precio:6.90, categoria:'Lácteos', img:'img/yogurt900gr.webp', desc:'Yogurt sabor fresa, cremoso y delicioso.', oferta:false, tags:['yogurt','fresa']},
  {id:'L003', nombre:'Queso fresco Gloria 250g', precio:7.50, categoria:'Lácteos', img:'img/quesofresco.webp', desc:'Queso fresco 250g enriquecido con calcio.', oferta:false, tags:['queso']},

  {id:'M001', nombre:'Lenteja 1kg', precio:5.40, categoria:'Menestras', img:'img/lentejas.webp', desc:'Lentejas Aro seleccionada 1kg.', oferta:false, tags:['menestras','lenteja']},
  {id:'M002', nombre:'Frejol canario 1kg', precio:8.90, categoria:'Menestras', img:'img/frejolcanario1kg.webp', desc:'Frejol canario 1kg, suave y cremoso.', oferta:false, tags:['frejol','menestras']},
  {id:'M003', nombre:'Garbanzos 1kg', precio:9.20, categoria:'Menestras', img:'img/garbanzo1kg.jpg', desc:'Garbanzos 1kg, ideal para hummus.', oferta:false, tags:['garbanzo']},

  {id:'F001', nombre:'Jamón inglés 200g', precio:9.90, categoria:'Fiambres', img:'img/jamoningles200g.webp', desc:'Jamón inglés en láminas.', oferta:false, tags:['jamon','fiambre']},
  {id:'F002', nombre:'Queso edam 200g', precio:11.50, categoria:'Fiambres', img:'img/braedt-queso-edam-200gr.webp', desc:'Queso edam en lonjas.', oferta:false, tags:['queso','edam']},
  {id:'F003', nombre:'Pavo horneado 200g', precio:14.90, categoria:'Fiambres', img:'img/jamondepavo200g.webp', desc:'Pavo horneado rebanado.', oferta:false, tags:['pavo']},

  {id:'S001', nombre:'Papitas onduladas 140g', precio:5.20, categoria:'Snacks', img:'img/papasonduladas140g.webp', desc:'Papas onduladas crujientes.', oferta:false, tags:['snacks','papas']},
  {id:'S002', nombre:'Maní salado 150g', precio:4.80, categoria:'Snacks', img:'img/manísalado.avif', desc:'Maní salado tostado.', oferta:false, tags:['mani']},
  {id:'S003', nombre:'Chocolate 90g', precio:3.90, categoria:'Snacks', img:'img/chocolatesoldecusco.webp', desc:'Chocolate de leche 90g.', oferta:false, tags:['chocolate']},

  {id:'C001', nombre:'Atún en aceite 170g', precio:6.30, categoria:'Alimentos en conserva', img:'img/atun.webp', desc:'Lata de atún en aceite.', oferta:false, tags:['atun','conserva']},
  {id:'C002', nombre:'Duraznos en almíbar 820g', precio:11.90, categoria:'Alimentos en conserva', img:'img/duraznoenmitades.webp', desc:'Duraznos en almíbar.', oferta:false, tags:['durazno','almibar']},
  {id:'C003', nombre:'Maíz en grano 425g', precio:4.10, categoria:'Alimentos en conserva', img:'img/maziengrano425g.webp', desc:'Maíz dulce en grano.', oferta:false, tags:['maiz','choclo']},

  // --- Abarrotes ---
  {id:'A001', nombre:'Azúcar rubia 1kg', precio:4.20, categoria:'Abarrotes', img:'img/azucarrubia1kg.webp', desc:'Azúcar rubia granulada 1kg.', oferta:false, tags:['azucar','abarrotes']},
  {id:'A002', nombre:'Aceite vegetal 1L', precio:10.90, categoria:'Abarrotes', img:'img/aceite1L.Webp', desc:'Aceite vegetal refinado 1L.', oferta:false, tags:['aceite','abarrotes']},
  {id:'A003', nombre:'Sal yodada 1kg', precio:2.00, categoria:'Abarrotes', img:'img/saldemesa.webp', desc:'Sal yodada fina 1kg.', oferta:false, tags:['sal','abarrotes']},

  // --- Arroz ---
  {id:'R001', nombre:'Arroz superior 5kg', precio:22.90, categoria:'Arroz', img:'img/arrrozsfaraonañejo.webp', desc:'Arroz corriente superior 5kg.', oferta:false, tags:['arroz']},
  {id:'R002', nombre:'Arroz extra 1kg', precio:5.20, categoria:'Arroz', img:'img/arrozfaraon750gr.webp', desc:'Arroz extra grano largo 1kg.', oferta:false, tags:['arroz']},
  {id:'R003', nombre:'Arroz integral 1kg', precio:7.50, categoria:'Arroz', img:'img/arrozintegral1kg.webp', desc:'Arroz integral saludable 1kg.', oferta:false, tags:['arroz','integral']},
  
];

// Funciones utilitarias compartidas
window.money = (n)=> 'S/ ' + (Math.round(n*100)/100).toFixed(2);
window.byId = (id)=> document.getElementById(id);

// Placeholder local en caso la imagen no exista
window.FALLBACK_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
  <svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#dbeafe" offset="0%"/><stop stop-color="#f8fafc" offset="100%"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins,Arial" font-size="24" fill="#64748b">Imagen no disponible</text>
  </svg>
`);
