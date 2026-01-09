/* =======================
   NAVIGATION, PAGES & GRID
======================= */
const topnavBtns = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');

const buyModal = document.getElementById('buyModal');
const closeBuyModal = document.getElementById('closeBuyModal');
const orderItemEl = document.getElementById('order-item');
const orderTitle = document.getElementById('orderTitle');

/* =======================
   CART LOGIC
======================= */
let cart = JSON.parse(localStorage.getItem('megamall_cart') || "[]");

// Add product to cart
function addToCart(product) {
  const exists = cart.find(item => item.id === product.id);
  if (exists) exists.quantity++;
  else cart.push({ ...product, quantity: 1 });

  localStorage.setItem('megamall_cart', JSON.stringify(cart));
  updateCartCount();
}

// Update cart item count in UI
function updateCartCount() {
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;
  }
}

updateCartCount();

/* =======================
   PRODUCT GRID
======================= */
function renderGrid(cat) {
  const el = document.getElementById(`grid-${cat}`);
  if (!el) return;

  el.innerHTML = '';
  products[cat].forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = p.src || '../assets/placeholder.png';
    img.alt = p.name;
    img.onerror = () => img.src = '../assets/placeholder.png';

    const info = document.createElement('div');
    info.className = 'info';

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = p.name;

    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = '$' + p.price;

    const buy = document.createElement('button');
    buy.className = 'buy';
    buy.textContent = 'Add to cart';
    buy.onclick = () => {
      addToCart(p); // Add item to cart
      alert(`${p.name} added to cart!`);
    };

    info.append(name, price, buy);
    card.append(img, info);
    el.appendChild(card);
  });
}

function renderAllGrids() {
  Object.keys(products).forEach(renderGrid);
}

/* =======================
   NAVIGATION
======================= */
topnavBtns.forEach(btn => {
  btn.onclick = () => {
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${btn.dataset.page}`)?.classList.add('active');
    topnavBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  };
});

/* =======================
   SIDEBAR
======================= */
hamburger?.addEventListener('click', () => sidebar?.classList.remove('hidden'));
closeSidebar?.addEventListener('click', () => sidebar?.classList.add('hidden'));

document.querySelectorAll('.side-link').forEach(link => {
  link.onclick = e => {
    e.preventDefault();
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${link.dataset.sidebar}`)?.classList.add('active');
    sidebar?.classList.add('hidden');
  };
});

/* =======================
   BUY MODAL
======================= */
function openBuyModal(p) {
  buyModal?.classList.remove('hidden');
  orderTitle.textContent = `Buy: ${p.name}`;
  orderItemEl.textContent = `${p.name} — $${p.price}`;
}

closeBuyModal?.addEventListener('click', () => buyModal?.classList.add('hidden'));

/* =======================
   CART NAVIGATION
======================= */
document.getElementById('cart-icon')?.addEventListener('click', () => {
  // Open checkout page
  window.location.href = "checkout.html";
});

/* =======================
   CHECKOUT MINI-CONTAINER (OPTIONAL RIGHT-SIDE)
======================= */
const miniCartEl = document.getElementById('mini-cart');
function renderMiniCart() {
  if (!miniCartEl) return;
  miniCartEl.innerHTML = '';

  if (cart.length === 0) {
    miniCartEl.innerHTML = '<p>Cart is empty</p>';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'mini-cart-item';
    div.innerHTML = `<span>${item.name} x ${item.quantity}</span><span>$${(item.price*item.quantity).toFixed(2)}</span>`;
    miniCartEl.appendChild(div);
  });

  const checkoutBtn = document.createElement('button');
  checkoutBtn.textContent = 'Checkout';
  checkoutBtn.className = 'btn primary';
  checkoutBtn.onclick = () => window.location.href = "checkout.html";
  miniCartEl.appendChild(checkoutBtn);
}
renderMiniCart();

/* =======================
   INITIAL RENDER
======================= */
renderAllGrids();
updateCartCount();
renderMiniCart();
