import { supabase } from './supabase.js';

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  // 1. Verificar si ya hay una sesión activa
  supabase.auth.getSession().then(({ data: { session } }) => { 
    if (session) {
      window.location.href = 'admin.html'; 
    }
  });

  // 2. Manejar el envío del formulario
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btn = document.getElementById('loginBtn');
    const errorMsg = document.getElementById('errorMsg');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Resetear estado visual
    btn.innerText = 'Verificando...';
    btn.disabled = true;
    errorMsg.classList.add('hidden');

    try {
      // Intentar iniciar sesión
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      
      if (error) {
        // Si hay error, mostrar mensaje y DETENER el flujo (no redirigir)
        errorMsg.innerText = error.message === 'Invalid login credentials' 
          ? 'Correo o contraseña incorrectos.' 
          : error.message;
        errorMsg.classList.remove('hidden');
        btn.innerText = 'Iniciar Sesión';
        btn.disabled = false;
      } else if (data.session) {
        // Solo si todo sale bien, redirigir al admin
        window.location.href = 'admin.html';
      }
    } catch (err) {
      console.error(err);
      errorMsg.innerText = 'Error de conexión. Intenta de nuevo.';
      errorMsg.classList.remove('hidden');
      btn.innerText = 'Iniciar Sesión';
      btn.disabled = false;
    }
  });
}