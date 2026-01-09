/* =======================
   STORAGE HELPERS
======================= */
let products = {
  houses: [],
  room: [],
  parlor: [],
  kitchen: [],
  clothes: [],
  devices: []
};

const STORAGE_KEY = 'megamall_products';

function loadProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    products = JSON.parse(saved);
  } else {
    saveProducts();
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Initialize storage immediately
loadProducts();
