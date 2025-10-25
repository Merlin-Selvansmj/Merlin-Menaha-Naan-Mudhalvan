let cart = [];
let cartCount = 0;

const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");

// Add to cart for each product
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.parentElement;
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);
    const img = card.dataset.img;
    const quantity = parseInt(card.querySelector(".quantity").value);

    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ name, price, quantity, img });
    }
    updateCart();
  });
});

function updateCart() {
  cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCountEl.textContent = cartCount;
  cartTotalEl.textContent = total.toFixed(2);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty 🛒</p>";
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" width="40" height="40" style="border-radius:6px; vertical-align:middle;"> 
      <span>${item.name} × ${item.quantity}</span><br>
      <small>$${(item.price * item.quantity).toFixed(2)}</small>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cart-dropdown").classList.toggle("hidden");
}

clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});
