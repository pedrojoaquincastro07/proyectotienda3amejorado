// ======= Base de datos de productos (puedes ampliar libremente) =======
/**
 * Estructura:
 * id, nombre, precio, categoria, img, desc, oferta (bool), tags[]
 * Categorías comunes: 'Lácteos', 'Menestras', 'Fiambres', 'Snacks', 'Alimentos en conserva', 'Abarrotes', 'Arroz'
 */
window.PRODUCTOS = [
  {id:'L001', nombre:'Leche entera 1L', precio:3.80, categoria:'Lácteos', img:'img/lacteos_leche_entera.jpg', desc:'Leche entera UHT 1L, fuente de calcio.', oferta:true, tags:['calcio','leche']},
  {id:'L002', nombre:'Yogurt fresa 900g', precio:6.90, categoria:'Lácteos', img:'img/lacteos_yogurt_fresa.jpg', desc:'Yogurt sabor fresa, cremoso y delicioso.', oferta:false, tags:['yogurt','fresa']},
  {id:'L003', nombre:'Queso fresco 250g', precio:7.50, categoria:'Lácteos', img:'img/lacteos_queso_fresco.jpg', desc:'Queso fresco artesanal 250g.', oferta:true, tags:['queso']},

  {id:'M001', nombre:'Lenteja 1kg', precio:5.40, categoria:'Menestras', img:'img/menestras_lenteja.jpg', desc:'Lenteja seleccionada 1kg.', oferta:false, tags:['menestras','lenteja']},
  {id:'M002', nombre:'Frejol canario 1kg', precio:8.90, categoria:'Menestras', img:'img/menestras_frejol.jpg', desc:'Frejol canario 1kg, suave y cremoso.', oferta:true, tags:['frejol','menestras']},
  {id:'M003', nombre:'Garbanzos 1kg', precio:9.20, categoria:'Menestras', img:'img/menestras_garbanzos.jpg', desc:'Garbanzos 1kg, ideal para hummus.', oferta:false, tags:['garbanzo']},

  {id:'F001', nombre:'Jamón inglés 200g', precio:9.90, categoria:'Fiambres', img:'img/fiambres_jamon.jpg', desc:'Jamón inglés en láminas.', oferta:true, tags:['jamon','fiambre']},
  {id:'F002', nombre:'Queso edam 200g', precio:11.50, categoria:'Fiambres', img:'img/fiambres_edam.jpg', desc:'Queso edam en lonjas.', oferta:false, tags:['queso','edam']},
  {id:'F003', nombre:'Pavo horneado 200g', precio:14.90, categoria:'Fiambres', img:'img/fiambres_pavo.jpg', desc:'Pavo horneado rebanado.', oferta:false, tags:['pavo']},

  {id:'S001', nombre:'Papitas onduladas 140g', precio:5.20, categoria:'Snacks', img:'img/snacks_papas.jpg', desc:'Papas onduladas crujientes.', oferta:true, tags:['snacks','papas']},
  {id:'S002', nombre:'Maní salado 150g', precio:4.80, categoria:'Snacks', img:'img/snacks_mani.jpg', desc:'Maní salado tostado.', oferta:false, tags:['mani']},
  {id:'S003', nombre:'Chocolate 90g', precio:3.90, categoria:'Snacks', img:'img/snacks_chocolate.jpg', desc:'Chocolate de leche 90g.', oferta:false, tags:['chocolate']},

  {id:'C001', nombre:'Atún en aceite 170g', precio:6.30, categoria:'Alimentos en conserva', img:'img/conserva_atun.jpg', desc:'Lata de atún en aceite.', oferta:true, tags:['atun','conserva']},
  {id:'C002', nombre:'Duraznos en almíbar 820g', precio:11.90, categoria:'Alimentos en conserva', img:'img/conserva_durazno.jpg', desc:'Duraznos en almíbar.', oferta:false, tags:['durazno','almibar']},
  {id:'C003', nombre:'Maíz en grano 425g', precio:4.10, categoria:'Alimentos en conserva', img:'img/conserva_maiz.jpg', desc:'Maíz dulce en grano.', oferta:false, tags:['maiz','choclo']},

  // --- Abarrotes ---
  {id:'A001', nombre:'Azúcar rubia 1kg', precio:4.20, categoria:'Abarrotes', img:'img/abarrotes_azucar.jpg', desc:'Azúcar rubia granulada 1kg.', oferta:true, tags:['azucar','abarrotes']},
  {id:'A002', nombre:'Aceite vegetal 1L', precio:10.90, categoria:'Abarrotes', img:'img/abarrotes_aceite.jpg', desc:'Aceite vegetal refinado 1L.', oferta:false, tags:['aceite','abarrotes']},
  {id:'A003', nombre:'Sal yodada 1kg', precio:2.00, categoria:'Abarrotes', img:'img/abarrotes_sal.jpg', desc:'Sal yodada fina 1kg.', oferta:false, tags:['sal','abarrotes']},

  // --- Arroz ---
  {id:'R001', nombre:'Arroz superior 5kg', precio:22.90, categoria:'Arroz', img:'img/arroz_superior_5kg.jpg', desc:'Arroz corriente superior 5kg.', oferta:true, tags:['arroz']},
  {id:'R002', nombre:'Arroz extra 1kg', precio:5.20, categoria:'Arroz', img:'img/arroz_extra_1kg.jpg', desc:'Arroz extra grano largo 1kg.', oferta:false, tags:['arroz']},
  {id:'R003', nombre:'Arroz integral 1kg', precio:7.50, categoria:'Arroz', img:'img/arroz_integral_1kg.jpg', desc:'Arroz integral saludable 1kg.', oferta:false, tags:['arroz','integral']},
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
