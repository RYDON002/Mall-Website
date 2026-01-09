// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem('megamall_cart') || "[]");

const cartListEl = document.getElementById('checkout-cart-list');
const summaryItems = document.getElementById('summary-items');
const summarySubtotal = document.getElementById('summary-subtotal');
const summaryDelivery = document.getElementById('summary-delivery');
const summaryTotal = document.getElementById('summary-total');
const deliveryForm = document.getElementById('deliveryForm');
const placeOrderBtn = document.getElementById('place-order-btn');

function renderCheckoutCart() {
  let subtotal = 0;
  cartListEl.innerHTML = '';

  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'checkout-item';
    div.innerHTML = `
      <img src="${item.src}" alt="${item.name}">
      <div class="checkout-item-details">
        <strong>${item.name}</strong>
        <span>$${item.price.toFixed(2)}</span>
      </div>
      <div class="checkout-item-controls">
        <button class="decrease">-</button>
        <span>${item.quantity}</span>
        <button class="increase">+</button>
        <button class="delete">Delete</button>
      </div>
    `;

    const decreaseBtn = div.querySelector('.decrease');
    const increaseBtn = div.querySelector('.increase');
    const deleteBtn = div.querySelector('.delete');

    decreaseBtn.onclick = () => {
      if (item.quantity > 1) item.quantity--;
      saveCart();
      renderCheckoutCart();
    };

    increaseBtn.onclick = () => {
      item.quantity++;
      saveCart();
      renderCheckoutCart();
    };

    deleteBtn.onclick = () => {
      cart.splice(index, 1);
      saveCart();
      renderCheckoutCart();
    };

    subtotal += item.price * item.quantity;
    cartListEl.appendChild(div);
  });

  summaryItems.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  summarySubtotal.textContent = subtotal.toFixed(2);

  updateTotal();
}

function saveCart() {
  localStorage.setItem('megamall_cart', JSON.stringify(cart));
}

function updateTotal() {
  const deliveryMethod = deliveryForm.querySelector('input[name="delivery"]:checked').value;
  let deliveryCost = 0;
  if (deliveryMethod === 'standard') deliveryCost = 5;
  else if (deliveryMethod === 'express') deliveryCost = 15;
  else deliveryCost = 0;

  summaryDelivery.textContent = deliveryCost.toFixed(2);
  const subtotal = parseFloat(summarySubtotal.textContent);
  summaryTotal.textContent = (subtotal + deliveryCost).toFixed(2);
}

// Update total when delivery method changes
deliveryForm?.addEventListener('change', updateTotal);

// Place order button
placeOrderBtn?.addEventListener('click', () => {
  alert('Order placed! (Demo only — backend coming soon)');
  cart = [];
  saveCart();
  renderCheckoutCart();
});

renderCheckoutCart();
