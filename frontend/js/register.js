const API_REGISTER_URL = 'http://localhost:3001/api/auth/register';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('register-form');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombreCompleto = document.getElementById('nombreCompleto').value.trim();
    const email = document.getElementById('email').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    try {
      const res = await fetch(API_REGISTER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombreCompleto, email, username, password })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Error al registrarse');
        return;
      }

      alert('Registro exitoso. Ahora puedes iniciar sesión.');
      window.location.href = './login.html';
    } catch (error) {
      console.error('Error en registro:', error);
      alert('Error al conectar con el servidor');
    }
  });
});