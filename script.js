// ======== PRODUCT DATA (WITH REAL IMAGE URLS) =========
const signInForm = document.getElementById("signInForm");
const learnMoreBtn = document.getElementById("learnMoreBtn");

const products = [
  {
    id: 1,
    name: "Chicken & Rice Adult Dog",
    price: 16.99,
    weight: "2 kg",
    pet: "dog",
    description: "Complete dry food for adult dogs with balanced protein.",
    image: "https://images.pexels.com/photos/733416/pexels-photo-733416.jpeg"
  },
  {
    id: 2,
    name: "Salmon Sensitive Dog",
    price: 21.5,
    weight: "2.5 kg",
    pet: "dog",
    description: "Grain-free recipe for dogs with sensitive stomach.",
    image: "https://images.pexels.com/photos/2607544/pexels-photo-2607544.jpeg"
  },
  {
    id: 3,
    name: "Puppy Starter Mini",
    price: 14.49,
    weight: "1.5 kg",
    pet: "dog",
    description: "High-energy kibble for growing puppies.",
    image: "https://images.pexels.com/photos/59523/pexels-photo-59523.jpeg"
  },
  {
    id: 4,
    name: "Indoor Cat Chicken",
    price: 13.99,
    weight: "1.8 kg",
    pet: "cat",
    description: "Helps control hairballs and maintain ideal weight.",
    image: "https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg"
  },
  {
    id: 5,
    name: "Kitten Bites Turkey",
    price: 12.5,
    weight: "1.2 kg",
    pet: "cat",
    description: "Rich in protein and DHA for growing kittens.",
    image: "https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg"
  },
  {
    id: 6,
    name: "Senior Cat Joint Care",
    price: 17.25,
    weight: "1.5 kg",
    pet: "cat",
    description: "Supports mobility and kidney function in older cats.",
    image: "https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg"
  },
  {
    id: 7,
    name: "Rabbit Crunchy Mix",
    price: 8.9,
    weight: "1 kg",
    pet: "other",
    description: "High-fiber mix with vegetables for rabbits.",
    image: "https://images.pexels.com/photos/104373/pexels-photo-104373.jpeg"
  },
  {
    id: 8,
    name: "Hamster Energy Pellets",
    price: 5.99,
    weight: "0.8 kg",
    pet: "other",
    description: "Balanced pellets for hamsters and small rodents.",
    image: "https://images.pexels.com/photos/10884424/pexels-photo-10884424.jpeg"
  }
];

// ======== SIGN IN FORM (DEMO) =========
if (signInForm) {
  signInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("emailInput").value;
    // const password = document.getElementById("passwordInput").value; // not used now

    alert(`Welcome, ${email}! (Demo sign in – no real backend yet.)`);

    // Close modal after sign in
    const modalEl = document.getElementById("signInModal");
    const modal = bootstrap.Modal.getInstance(modalEl);
    if (modal) modal.hide();

    signInForm.reset();
  });
}


// ======== DOM ELEMENTS =========
const productsGrid = document.getElementById("productsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const cartCloseBtn = document.getElementById("cartCloseBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartItemsCountEl = document.getElementById("cartItemsCount");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const shopNowBtn = document.getElementById("shopNowBtn");

// ======== STATE =========
let currentFilter = "all";
let cart = [];

// ======== RENDER PRODUCTS =========
function renderProducts() {
  productsGrid.innerHTML = "";
  const filtered = products.filter((p) => {
    if (currentFilter === "all") return true;
    return p.pet === currentFilter;
  });

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-top">
        <div class="product-thumb-wrapper">
          <img src="${product.image}" alt="${product.name}" class="product-thumb" />
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <span>${
            product.pet === "dog"
              ? "Dog food"
              : product.pet === "cat"
              ? "Cat food"
              : "Small pet food"
          }</span>
        </div>
      </div>
      <p class="product-description">
        ${product.description}
      </p>
      <div class="product-bottom">
        <div>
          <div class="product-price">€${product.price.toFixed(2)}</div>
          <div class="product-weight">${product.weight}</div>
        </div>
        <button class="btn-add" data-id="${product.id}">
          + Add
        </button>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  // Attach add-to-cart listeners
  productsGrid.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

// ======== FILTER HANDLING =========
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderProducts();
  });
});

// ======== CART FUNCTIONS =========
function addToCart(productId) {
  const itemInCart = cart.find((it) => it.id === productId);
  if (itemInCart) {
    itemInCart.qty += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function updateCartUI() {
  // Update count and total
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  cartCountEl.textContent = itemCount;
  cartItemsCountEl.textContent = itemCount;
  cartTotalEl.textContent = `€${total.toFixed(2)}`;

  // Render items
  cartItemsEl.innerHTML = "";
  if (cart.length === 0) {
    cartItemsEl.innerHTML =
      '<div class="cart-empty">Your cart is empty. Add some yummy food! 🐾</div>';
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">${item.weight} • €${item.price.toFixed(2)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" data-action="decrease" data-id="${item.id}">−</button>
        <span>x${item.qty}</span>
        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  // Attach qty button events
  cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      const action = btn.getAttribute("data-action");
      updateQuantity(id, action);
    });
  });
}

function updateQuantity(productId, action) {
  const item = cart.find((it) => it.id === productId);
  if (!item) return;

  if (action === "increase") {
    item.qty += 1;
  } else if (action === "decrease") {
    item.qty -= 1;
    if (item.qty <= 0) {
      cart = cart.filter((it) => it.id !== productId);
    }
  }
  updateCartUI();
}

function clearCart() {
  cart = [];
  updateCartUI();
}

// ======== CART MODAL OPEN/CLOSE =========
function openCart() {
  cartOverlay.classList.add("open");
  cartOverlay.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartOverlay.classList.remove("open");
  cartOverlay.setAttribute("aria-hidden", "true");
}

cartBtn.addEventListener("click", openCart);
cartCloseBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) {
    closeCart();
  }
});

clearCartBtn.addEventListener("click", () => {
  clearCart();
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
  } else {
    alert("This is a demo – here you would redirect to checkout.");
  }
});

// ======== HERO "SHOP NOW" BUTTON =========
shopNowBtn.addEventListener("click", () => {
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});

// ======== HERO "LEARN MORE" BUTTON =========
if (learnMoreBtn) {
  learnMoreBtn.addEventListener("click", () => {
    document.querySelector("#about").scrollIntoView({ behavior: "smooth" });
  });
}


// ======== INITIAL RENDER =========
renderProducts();
updateCartUI();
