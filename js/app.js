
const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Headphones", price: 50 },
  { id: 3, name: "Keyboard", price: 70 },
  { id: 4, name: "Mouse", price: 40 },
  { id: 5, name: "Monitor", price: 200 },
  { id: 6, name: "Charger", price: 30 },
  { id: 7, name: "USB Cable", price: 10 },
  { id: 8, name: "Webcam", price: 90 }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsDiv = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

const cartBtn = document.getElementById("cart-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const closeCartBtn = document.getElementById("close-cart");
const checkoutBtn = document.getElementById("checkout-btn");

function renderProducts() {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>€${p.price}</p>
      <button onclick="addToCart(${p.id})">Προσθήκη</button>
    `;
    productsDiv.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();

  cartSidebar.classList.add("highlight");
  setTimeout(() => cartSidebar.classList.remove("highlight"), 300);
}

// Update Cart
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - €${item.price}
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartItems.appendChild(li);
  });

  totalEl.textContent = `Σύνολο: €${total}`;
  cartCount.textContent = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}


cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("show");
});

closeCartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});

cartOverlay.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});


checkoutBtn.addEventListener("click", () => {
  if(cart.length === 0){
    alert("Το καλάθι είναι άδειο!");
  } else {
    alert("Ευχαριστούμε για την αγορά!");
    cart = [];
    updateCart();
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("show");
  }
});


renderProducts();
updateCart();
