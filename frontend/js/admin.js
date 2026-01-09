/* =======================
   ADMIN DASHBOARD
======================= */
const adminLoginForm = document.getElementById('adminLoginForm');
const adminAddForm = document.getElementById('adminAddForm');
const adminProdList = document.getElementById('adminProdList');
const pageAdminLogin = document.getElementById('page-admin-login');
const adminPanelBtn = document.getElementById('adminPanelBtn');

adminPanelBtn?.addEventListener('click', () => {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  pageAdminLogin?.classList.add('active');
});

/* =======================
   ADMIN LOGIN
======================= */
adminLoginForm?.addEventListener('submit', e => {
  e.preventDefault();
  const email = adminLoginForm['email'].value;
  const pass = adminLoginForm['password'].value;

  if (email === 'rydon@admin.com' && pass === 'rydon@1234') {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-admin-dashboard')?.classList.add('active');
  } else alert('Invalid admin');
});

/* =======================
   ADD / DELETE PRODUCTS
======================= */
adminAddForm?.addEventListener('submit', e => {
  e.preventDefault();

  const name = adminAddForm['name'].value.trim();
  const price = Number(adminAddForm['price'].value);
  const image = adminAddForm['image'].value.trim();
  const cat = document.getElementById('prod-category').value;

  if (!name || !price) return alert('Missing fields');

  products[cat].unshift({
    id: Date.now().toString(),
    name,
    price,
    src: image || '../assets/placeholder.png'
  });

  saveProducts();
  refreshAdminList();
  adminAddForm.reset();
});

/* =======================
   REFRESH ADMIN LIST
======================= */
function refreshAdminList() {
  if (!adminProdList) return;
  adminProdList.innerHTML = '';

  Object.entries(products).forEach(([cat, list]) => {
    list.forEach(p => {
      const row = document.createElement('div');
      row.className = 'admin-row';
      row.innerHTML = `<strong>${p.name}</strong> — $${p.price}`;

      const del = document.createElement('button');
      del.textContent = 'Delete';
      del.onclick = () => {
        products[cat] = products[cat].filter(x => x.id !== p.id);
        saveProducts();
        refreshAdminList();
      };

      row.appendChild(del);
      adminProdList.appendChild(row);
    });
  });
}

/* =======================
   INITIAL ADMIN RENDER
======================= */
refreshAdminList();
