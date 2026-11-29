// ---------- Colour switcher ----------
const abayaImage = document.getElementById("abayaImage");

const colorItems = document.querySelectorAll("#colorList li");

colorItems.forEach(function (item) {
  item.addEventListener("click", function () {
    if (abayaImage) {
      abayaImage.src = item.dataset.image;
      abayaImage.alt = item.dataset.color + " abaya";
    }
    colorItems.forEach(function (i) {
      i.classList.remove("active");
    });
    item.classList.add("active");
  });
});

// ---------- Cart ----------
const CART_KEY = "lunaFitCart";
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

const cartIcon = document.getElementById("cartIcon");
const panel = document.getElementById("cartPanel");
const overlay = document.getElementById("cartOverlay");
const list = document.getElementById("cartItems");

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function openCart() {
  panel.classList.add("open");
  overlay.classList.add("open");
}
function closeCart() {
  panel.classList.remove("open");
  overlay.classList.remove("open");
}

function addToCart(item) {
  let found = null;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === item.name && cart[i].color === item.color) {
      found = cart[i];
    }
  }
  if (found) {
    found.qty = found.qty + 1;   // same item again
  } else {
    item.qty = 1;
    cart.push(item);
  }
  saveCart();
  showCart();
}

function changeQty(index, change) {
  cart[index].qty = cart[index].qty + change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);       // remove when 0
  }
  saveCart();
  showCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  showCart();
}

function showCart() {
  let html = "";
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    html = '<p class="cart-empty">Your cart is empty</p>';
  }

  for (let i = 0; i < cart.length; i++) {
    const c = cart[i];
    total += c.price * c.qty;
    count += c.qty;

    html += `
      <div class="cart-item">
        <img src="${c.image}" alt="${c.name}">
        <div class="ci-info">
          <div class="ci-name">${c.name}</div>
          <div>Color: ${c.color}</div>
          <div>Rs.${c.price}</div>
          <div class="qty-box">
            <button onclick="changeQty(${i}, -1)">-</button>
            <span>${c.qty}</span>
            <button onclick="changeQty(${i}, 1)">+</button>
          </div>
          <button class="ci-remove" onclick="removeItem(${i})">Remove</button>
        </div>
      </div>`;
  }

  list.innerHTML = html;
  document.getElementById("cartTotal").textContent = "Rs." + total;
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = count;
}

// ---------- Buttons ----------
if (cartIcon) {
  cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    openCart();
  });
}
overlay.addEventListener("click", closeCart);
document.getElementById("cartClose").addEventListener("click", closeCart);

document.querySelectorAll(".add-to-cart").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const activeColor = document.querySelector("#colorList li.active");
    const productImg = document.getElementById("abayaImage");

    addToCart({
      name: btn.dataset.name,
      price: Number(btn.dataset.price),
      color: activeColor ? activeColor.dataset.color : (btn.dataset.color || ""),
      image: productImg ? productImg.src : (btn.dataset.image || "")
    });
    openCart();
  });
});
function placeOrder() {
  let today = new Date().toDateString();
  alert("Your order has been placed on " + today);
}

showCart();