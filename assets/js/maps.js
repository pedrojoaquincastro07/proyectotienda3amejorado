// ======= Google Maps para Tienda 3A =======
const STORE_COORDS = { lat: -12.046374, lng: -77.042793 }; // Lima (placeholder)
window.initMap = function(){
  try{
    const mapEl = document.getElementById('map');
    const map = new google.maps.Map(mapEl, {
      center: STORE_COORDS,
      zoom: 14,
      disableDefaultUI: false
    });
    const marker = new google.maps.Marker({ position: STORE_COORDS, map, title: 'Tienda 3A' });
    const info = new google.maps.InfoWindow({ content: '<strong>Tienda 3A</strong><br/>Estamos aquí.' });
    marker.addListener('click', ()=> info.open({anchor: marker, map}));
  }catch(e){
    console.error('Error Google Maps', e);
    const el = document.getElementById('map');
    if(el){ el.innerHTML = '<div style="padding:20px">No se pudo cargar Google Maps. Verifica tu API key.</div>'; }
  }
};
