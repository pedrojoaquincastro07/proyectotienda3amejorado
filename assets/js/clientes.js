// ======= Flujo de Clientes 3A (Registro / Login) =======
(function(){
  const stepIntro = document.getElementById('stepIntro');
  const stepRegistro = document.getElementById('stepRegistro');
  const stepLogin = document.getElementById('stepLogin');
  const btnContinuar = document.getElementById('btnContinuar');

  const formRegistro = document.getElementById('formRegistro');
  const formLogin = document.getElementById('formLogin');
  const msgRegistro = document.getElementById('msgRegistro');
  const msgLogin = document.getElementById('msgLogin');

  function show(el){ el.style.display = ''; }
  function hide(el){ el.style.display = 'none'; }

  btnContinuar?.addEventListener('click', ()=>{
    const val = (document.querySelector('input[name="nuevo"]:checked')||{}).value;
    hide(stepIntro);
    if(val === 'si'){ show(stepRegistro); hide(stepLogin); }
    else{ show(stepLogin); hide(stepRegistro); }
  });

  function loadUsers(){
    try{ return JSON.parse(localStorage.getItem('clientes3A')||'[]'); }
    catch{ return []; }
  }
  function saveUsers(arr){
    localStorage.setItem('clientes3A', JSON.stringify(arr));
  }

  formRegistro?.addEventListener('submit', (e)=>{
    e.preventDefault();
    msgRegistro.textContent = '';
    const data = Object.fromEntries(new FormData(formRegistro).entries());

    if(!data.usuario || !data.password || !data.email){
      msgRegistro.textContent = 'Completa todos los campos requeridos.';
      return;
    }
    const users = loadUsers();
    if(users.some(u=>u.usuario===data.usuario)){
      msgRegistro.textContent = 'El nombre de usuario ya existe. Prueba otro.';
      return;
    }
    users.push({
      usuario: data.usuario,
      password: data.password,
      email: data.email,
      nombres: data.nombres,
      apellidos: data.apellidos,
      fecha: data.fecha,
      genero: data.genero,
      lugar: data.lugar,
      creado: new Date().toISOString()
    });
    saveUsers(users);
    msgRegistro.textContent = 'Cuenta creada ✔ Ahora puedes ingresar con tu usuario.';
    formRegistro.reset();
    setTimeout(()=>{ hide(stepRegistro); show(stepLogin); }, 900);
  });

  formLogin?.addEventListener('submit', (e)=>{
    e.preventDefault();
    msgLogin.textContent = '';
    const data = Object.fromEntries(new FormData(formLogin).entries());
    const users = loadUsers();
    const found = users.find(u=>u.usuario===data.usuario && u.password===data.password);
    if(!found){
      msgLogin.textContent = 'Usuario o contraseña incorrectos.';
      return;
    }
    if(data.recordar === 'on'){ localStorage.setItem('rememberedUser3A', found.usuario); }
    else{ localStorage.removeItem('rememberedUser3A'); }
    msgLogin.textContent = 'Ingreso correcto. ¡Bienvenido, ' + (found.nombres || found.usuario) + '!';
  });
})();
