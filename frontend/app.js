// Simple frontend that calls backend auth endpoints.
// If your backend runs elsewhere, set window.API_BASE before this script loads,
// e.g., <script>window.API_BASE='https://your-backend.example.com/api'</script>
const API_BASE = window.API_BASE || 'http://localhost:3000/api';

function show(msg) {
  document.getElementById('output').textContent = JSON.stringify(msg, null, 2);
}

async function post(path, body) {
  try {
    const res = await fetch(API_BASE + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({ error: 'Invalid JSON response' }));
    if (!res.ok) return { status: res.status, ...data };
    return data;
  } catch (err) {
    return { error: err.message || 'Network error' };
  }
}

document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('reg_name').value;
  const email = document.getElementById('reg_email').value;
  const password = document.getElementById('reg_password').value;
  const data = await post('/auth/register', { name, email, password });
  show(data);
});

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login_email').value;
  const password = document.getElementById('login_password').value;
  const data = await post('/auth/login', { email, password });
  show(data);
});
