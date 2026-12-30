const announcement = document.querySelector(".announcement");
document.querySelector(".announcement-close").addEventListener("click", () => {
  announcement.classList.add("hidden");
});

const menuButton = document.getElementById("menuButton");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const type = filter.dataset.filter;
    products.forEach((product) => {
      product.classList.toggle("hidden", type !== "all" && product.dataset.feel !== type);
    });
  });
});

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
let cart = [];

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function renderCart() {
  cartCount.textContent = String(cart.length);
  cartSubtotal.textContent = `$${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is currently empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="" />
      <div><h3>${item.name}</h3><p>Queen · $${item.price.toLocaleString()}</p></div>
      <button class="remove-item" data-index="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");

  document.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.index), 1);
      renderCart();
    });
  });
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventEvent?.();
    event.preventDefault();
    const card = button.closest(".product-card");
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: card.querySelector("img").src
    });
    renderCart();
    openCart();
  });
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchButton").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchPanel.querySelector("input").focus();
});
document.getElementById("closeSearch").addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});
document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  searchPanel.classList.remove("open");
  document.getElementById("shop").scrollIntoView();
});

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("formMessage").textContent = "Thank you — you’re on the list.";
  event.currentTarget.reset();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length) {
    document.querySelector(".cart-items").innerHTML = '<p class="empty-cart">Checkout is ready for payment integration.</p>';
  }
});
