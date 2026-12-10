// =========================================================
// 1. DATA MENU LENGKAP DITANAHADATAR (TANPA HARGA)
// =========================================================
const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WA toko (format 62...)

const menuData = [
  // MANUAL BREW
  { name: "Kopi Tubruk", category: "Manual Brew", note: "Seduhan klasik kopi hitam pilihan" },
  { name: "Kopi Tubruk Susu", category: "Manual Brew", note: "Kopi tubruk dengan sentuhan susu creamy" },
  { name: "Pour Over", category: "Manual Brew", note: "Seduhan V60 dengan pilihan single origin" },
  { name: "Vietnam Drip", category: "Manual Brew", note: "Kopi tetes pekat berpadu susu kental manis" },
  { name: "Japanese Ice Coffee", category: "Manual Brew", note: "Seduhan manual dingin yang segar dan clean" },

  // COFFEE BASED
  { name: "Americano", category: "Coffee Based", note: "Espresso dengan air mineral (Hot / Ice)" },
  { name: "Espana Coffee", category: "Coffee Based", note: "Racikan espresso manis khas ala Spanyol" },
  { name: "Cappuccino", category: "Coffee Based", note: "Espresso, steamed milk & foam lembut" },
  { name: "Moccaccino", category: "Coffee Based", note: "Perpaduan espresso, cokelat & susu" },
  { name: "Cafe Latte", category: "Coffee Based", note: "Espresso lembut dengan dominasi susu segar" },
  { name: "Caramel Macchiato", category: "Coffee Based", note: "Susu vanila, espresso & saus karamel" },
  { name: "Affogato", category: "Coffee Based", note: "Satu scoop es krim vanila disiram espresso hangat" },

  // MOCKTAIL
  { name: "Coffee Mocktail", category: "Mocktail", note: "Kreasi kopi dingin dengan sensasi buah segar" },
  { name: "Kiwi Hawai", category: "Mocktail", note: "Kesegaran kiwi tropis berpadu soda dingin" },
  { name: "Manggo Pablo", category: "Mocktail", note: "Rasa mangga manis-asam yang menyegarkan" },
  { name: "Peach Beach", category: "Mocktail", note: "Aroma buah persik ringan dan menyegarkan" },

  // COFFEE MILK
  { name: "Es Kopi Susu", category: "Coffee Milk", note: "Kopi susu klasik andalan setiap hari" },
  { name: "Kopi Susu Gula Aren", category: "Coffee Milk", note: "Best seller dengan gula aren asli" },
  { name: "Avocado Coffee", category: "Coffee Milk", note: "Paduan alpukat lembut dan espresso" },
  { name: "Irish Coffee Creme", category: "Coffee Milk", note: "Aroma krim Irish yang lembut (Non-alkohol)" },
  { name: "Butter Scotch Coffee", category: "Coffee Milk", note: "Kopi susu dengan manis gurih butterscotch" },

  // MILK BASED
  { name: "Choco", category: "Milk Based", note: "Cokelat pekat creamy (Hot / Ice)" },
  { name: "Matcha", category: "Milk Based", note: "Teh hijau Jepang autentik dengan susu" },
  { name: "Taro", category: "Milk Based", note: "Rasa talas manis lembut yang menenangkan" },
  { name: "Red Velvet", category: "Milk Based", note: "Sajian manis lembut khas red velvet" },
  { name: "Vanilla", category: "Milk Based", note: "Susu segar dengan aroma vanila klasik" },

  // SIGNATURE
  { name: "Choco Macchiato", category: "Signature", note: "Cokelat spesial dengan lapisan krim lembut" },
  { name: "Oreo Cream Milk", category: "Signature", note: "Susu creamy dengan remahan biskuit Oreo" },
  { name: "Kiwi Yoghurt", category: "Signature", note: "Perpaduan segar buah kiwi dan yoghurt" },
  { name: "Manggo Yoghurt", category: "Signature", note: "Manis mangga berpadu asam segar yoghurt" },

  // TEA BASED
  { name: "Tea", category: "Tea Based", note: "Teh pilihan klasik (Hot / Ice)" },
  { name: "Lemon Tea", category: "Tea Based", note: "Teh segar dengan perasan lemon" },
  { name: "Thai Tea", category: "Tea Based", note: "Teh autentik Thailand dengan susu" },
  { name: "Telang Biru", category: "Tea Based", note: "Seduhan bunga telang alami yang menenangkan" },
  { name: "Rosella", category: "Tea Based", note: "Seduhan kelopak rosella segar kaya antioksidan" },

  // JUS
  { name: "Alpukat", category: "Jus", note: "Jus buah alpukat segar pilihan" },
  { name: "Mangga", category: "Jus", note: "Jus buah mangga manis segar" },

  // ICE CREAM
  { name: "Oreo Crumb", category: "Ice Cream", note: "Es krim lembut dengan taburan remah Oreo" },
  { name: "Vanilla Choco Sauce", category: "Ice Cream", note: "Es krim vanila dengan siraman saus cokelat" }
];

const testimonials = [
  {
    quote: "Kopi Susu Gula Aren dan Espana Coffee-nya juara banget. Suasananya tenang, cocok buat nugas atau ngobrol sore bareng teman.",
    name: "Raka Pratama",
    initial: "R"
  },
  {
    quote: "Pilihan non-kopinya lengkap banget! Matcha sama Manggo Yoghurt-nya selalu jadi penyelamat kalau lagi pengen yang segar.",
    name: "Nadia Putri",
    initial: "N"
  },
  {
    quote: "Manual brew-nya konsisten, baristanya ramah diajak diskusi soal beans. Tempat paling nyaman buat singgah di Tanah Datar.",
    name: "Dimas Saputra",
    initial: "D"
  }
];

// =========================================================
// 2. STATE & ELEMEN DOM
// =========================================================
let activeCategory = "Semua";
let searchQuery = "";
let cart = JSON.parse(localStorage.getItem("ditanahdatar_cart")) || [];
let appliedPromo = localStorage.getItem("ditanahdatar_promo") || "";

const categoryTabsEl = document.getElementById("categoryTabs");
const fullMenuGridEl = document.getElementById("fullMenuGrid");
const menuSearchInput = document.getElementById("menuSearchInput");
const cartBadgeEl = document.getElementById("cartBadge");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const totalItemsCountEl = document.getElementById("totalItemsCount");
const promoInput = document.getElementById("promoInput");
const promoStatus = document.getElementById("promoStatus");
const toastEl = document.getElementById("toastNotification");

// =========================================================
// 3. INISIALISASI KATALOG & FILTER
// =========================================================
function initCategories() {
  const categories = ["Semua", ...new Set(menuData.map((item) => item.category))];
  categoryTabsEl.innerHTML = categories
    .map(
      (cat) => `
      <button
        class="tab-btn ${cat === activeCategory ? "active" : ""}"
        onclick="filterByCategory('${cat}')"
      >
        ${cat}
      </button>
    `
    )
    .join("");
}

function renderMenuGrid() {
  const filtered = menuData.filter((item) => {
    const matchCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    fullMenuGridEl.innerHTML = `
      <div class="empty-state">
        <p>Menu "<strong>${searchQuery}</strong>" tidak ditemukan. Coba kata kunci lain.</p>
      </div>
    `;
    return;
  }

  fullMenuGridEl.innerHTML = filtered
    .map(
      (item) => `
      <div class="menu-card-item">
        <div>
          <span class="menu-item-cat">${item.category}</span>
          <h4 class="menu-item-title">${item.name}</h4>
          <p class="menu-item-note">${item.note}</p>
        </div>
        <button class="btn-add-menu" onclick="addToCart('${item.name}', '${item.category}')">
          <i data-lucide="plus"></i> Tambah
        </button>
      </div>
    `
    )
    .join("");

  if (window.lucide) lucide.createIcons();
}

function filterByCategory(category) {
  activeCategory = category;
  initCategories();
  renderMenuGrid();
}

menuSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderMenuGrid();
});

// =========================================================
// 4. KERANJANG PESANAN (LOCALSTORAGE + WHATSAPP)
// =========================================================
function saveCart() {
  localStorage.setItem("ditanahdatar_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(name, category) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, category, qty: 1 });
  }
  saveCart();
  showToast(`"${name}" ditambahkan ke daftar pesanan`);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadgeEl.textContent = totalQty;
  totalItemsCountEl.textContent = `${totalQty} item`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <p>Belum ada menu yang dipilih.<br/>Silakan pilih sajian dari katalog menu.</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>${item.category}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${idx}, -1)" aria-label="Kurangi">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" onclick="changeQty(${idx}, 1)" aria-label="Tambah">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("heroOrderBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

// Promo Code Handler
function applyPromoCode(code) {
  const cleanCode = code.trim().toUpperCase();
  if (cleanCode === "TANAHDATAR20") {
    appliedPromo = cleanCode;
    localStorage.setItem("ditanahdatar_promo", cleanCode);
    promoInput.value = cleanCode;
    promoStatus.textContent = "✓ Kode promo TANAHDATAR20 aktif (Diskon 20% pesanan pertama)";
    showToast("Kode promo TANAHDATAR20 berhasil diterapkan!");
  } else if (cleanCode === "") {
    appliedPromo = "";
    localStorage.removeItem("ditanahdatar_promo");
    promoStatus.textContent = "";
  } else {
    promoStatus.textContent = "Kode promo tidak dikenali.";
  }
}

document.getElementById("applyPromoFieldBtn").addEventListener("click", () => {
  applyPromoCode(promoInput.value);
});

document.getElementById("copyPromoBtn").addEventListener("click", () => {
  navigator.clipboard?.writeText("TANAHDATAR20");
  showToast("Kode TANAHDATAR20 disalin!");
});

function applyPromoAndOpenCart() {
  applyPromoCode("TANAHDATAR20");
  openCart();
}

// Checkout ke WhatsApp
document.getElementById("checkoutWaBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Pilih minimal 1 menu terlebih dahulu.");
    return;
  }

  const name = document.getElementById("customerName").value.trim() || "Pelanggan";
  const notes = document.getElementById("orderNotes").value.trim();

  let message = `Halo *ditanahdatar*, saya ingin memesan:\n\n`;
  message += `*Nama:* ${name}\n`;
  message += `*Daftar Pesanan:*\n`;

  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} (${item.category}) — *${item.qty}x*\n`;
  });

  if (appliedPromo) {
    message += `\n*Kode Promo:* ${appliedPromo}`;
  }
  if (notes) {
    message += `\n*Catatan:* ${notes}`;
  }

  message += `\n\nMohon konfirmasi ketersediaannya. Terima kasih!`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
});

// =========================================================
// 5. INTERAKSI UI TAMBAHAN (NAVBAR, CAROUSEL, TOAST)
// =========================================================
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

document.getElementById("quickSearchBtn").addEventListener("click", () => {
  document.getElementById("katalog-menu").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => menuSearchInput.focus(), 400);
});

function setTestimonial(index) {
  const item = testimonials[index];
  document.getElementById("testimonialQuote").textContent = `"${item.quote}"`;
  document.getElementById("reviewerName").textContent = item.name;
  document.getElementById("reviewerInitial").textContent = item.initial;

  document.querySelectorAll("#testimonialDots .dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

// =========================================================
// 6. JALANKAN SAAT HALAMAN DIMUAT
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initCategories();
  renderMenuGrid();
  updateCartUI();
  if (appliedPromo) {
    applyPromoCode(appliedPromo);
  }
  if (window.lucide) {
    lucide.createIcons();
  }
});