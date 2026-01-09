/* =======================
   AUTH & LOGIN / SIGNUP
======================= */
const container = document.getElementById('container');
const signUpBtn = document.getElementById('signUp');
const signInBtn = document.getElementById('signIn');
const authRoot = document.getElementById('auth-root');
const appRoot = document.getElementById('app-root');

const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const logoutBtn = document.getElementById('logoutBtn');
const adminPanelBtn = document.getElementById('adminPanelBtn');

let currentUser = null;

/* =======================
   AUTH TOGGLE
======================= */
signUpBtn?.addEventListener('click', () => container?.classList.add('right-panel-active'));
signInBtn?.addEventListener('click', () => container?.classList.remove('right-panel-active'));

/* =======================
   SIGN UP
======================= */
signupForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name = signupForm['name'].value.trim();
  const email = signupForm['email'].value.trim().toLowerCase();
  const password = signupForm['password'].value;

  if (!name || !email || !password) return alert('Fill all fields');

  const users = JSON.parse(localStorage.getItem('megashop_users') || '{}');
  if (users[email]) return alert('Account exists');

  users[email] = { name, password, role: 'user' };
  localStorage.setItem('megashop_users', JSON.stringify(users));

  alert('Account created');
  signupForm.reset();
  container?.classList.remove('right-panel-active');
});

/* =======================
   LOGIN
======================= */
loginForm?.addEventListener('submit', e => {
  e.preventDefault();
  const email = loginForm['email'].value.trim().toLowerCase();
  const password = loginForm['password'].value;

  if (email === 'rydon@admin.com' && password === 'rydon@1234') {
    currentUser = { role: 'admin' };
    showApp();
    return;
  }

  const users = JSON.parse(localStorage.getItem('megashop_users') || '{}');
  if (users[email]?.password === password) {
    currentUser = users[email];
    showApp();
  } else {
    alert('Invalid login');
  }
});

/* =======================
   SHOW APP AFTER LOGIN
======================= */
function showApp() {
  authRoot?.classList.add('hidden');
  appRoot?.classList.remove('hidden');
  adminPanelBtn.style.display = currentUser?.role === 'admin' ? 'inline-block' : 'none';
}
  
/* =======================
   LOGOUT
======================= */
logoutBtn?.addEventListener('click', () => {
  currentUser = null;
  appRoot?.classList.add('hidden');
  authRoot?.classList.remove('hidden');
});
