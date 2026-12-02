/* =========================================================
   OPE.WATCH - main.js  (shared by every page)
   Sections:
   1.  Site settings  (change your details here ONCE)
   2.  Product list   (add, remove or edit watches here)
   3.  Small helpers
   4.  Header, hamburger menu, footer, popups
   5.  Cart (saved in the browser)
   6.  Home page: featured watches
   7.  Shop page: filters, search and sorting
   8.  Cart page: summary, checkout and payment options
   9.  Contact page: send message to email
   10. Start everything
   ========================================================= */

"use strict";


/* =========================================================
   1. SITE SETTINGS
   ========================================================= */
const SITE = {
  name: "OPE.WATCH",
  email: "opemipolayiojuola@gmail.com",
  phone: "+234 816 727 6886",
  whatsappNumber: "2348167276886",   // international format: no "+", no spaces
  address: "Nepa Road, Akure, Ondo State, Nigeria",
  hours: "Mon-Sat, 9am - 5pm",
  logo: "opelogo.jpg",
  currency: "$",
  vatRate: 0.08,                     // 8% VAT

  // Shown to customers who choose "Bank Transfer" - PUT YOUR REAL DETAILS HERE
  bank: {
    bankName: "GUARANTY TRUST BANK [GTB]",
    accountNumber: "0867782296",
    accountName: "OPEMIPO LAYI-JUOLA"
  }
};


/* =========================================================
   2. PRODUCT LIST
   One watch per line. "gender" must be: unisex, female or male.
   "img" is the file name of the picture in your folder.
   The filters in the shop are built automatically from
   category, brand and material, so new values appear by themselves.
   ========================================================= */
const PRODUCTS = [
  /* ----- UNISEX STORE ----- */
  { id: 1,  name: "Classic Monograph", price: 10000, img: "watch10.jpg", gender: "unisex", category: "Dress",       brand: "Ope Select", material: "Stainless Steel" },
  { id: 2,  name: "Diamond Jubilee",   price: 12000, img: "watch11.jpg", gender: "unisex", category: "Dress",       brand: "Ope Select", material: "Gold" },
  { id: 3,  name: "Carbon black",      price: 12500, img: "watch12.jpg", gender: "unisex", category: "Chronograph", brand: "Ope Select", material: "Carbon" },
  { id: 4,  name: "Women's Thin",      price: 10200, img: "watch13.jpg", gender: "unisex", category: "Dress",       brand: "Ope Select", material: "Stainless Steel" },
  { id: 5,  name: "Royal Navy",        price: 9000,  img: "watch15.jpg", gender: "unisex", category: "Diver",       brand: "Ope Select", material: "Stainless Steel" },
  { id: 6,  name: "Moonphase",         price: 13000, img: "watch9.jpg",  gender: "unisex", category: "Automatic",   brand: "Ope Select", material: "Leather" },
  { id: 7,  name: "Classic Monograph", price: 15000, img: "watch8.jpg",  gender: "unisex", category: "Automatic",   brand: "Ope Select", material: "Gold" },
  { id: 8,  name: "Diamond Jubilee",   price: 30000, img: "watch6.jpg",  gender: "unisex", category: "Skeleton",    brand: "Ope Select", material: "Gold" },
  { id: 9,  name: "Carbon black",      price: 10000, img: "watch7.jpg",  gender: "unisex", category: "Chronograph", brand: "Ope Select", material: "Carbon" },
  { id: 10, name: "Women's Thin",      price: 10700, img: "watch4.jpg",  gender: "unisex", category: "Dress",       brand: "Ope Select", material: "Stainless Steel" },
  { id: 11, name: "Royal Navy",        price: 10900, img: "watch5.jpg",  gender: "unisex", category: "Diver",       brand: "Ope Select", material: "Stainless Steel" },
  { id: 12, name: "Moonphase",         price: 11000, img: "watch3.jpg",  gender: "unisex", category: "Automatic",   brand: "Ope Select", material: "Leather" },

  /* ----- FEMALE WATCHES ----- */
  { id: 13, name: "Calcio Women's Vintage LA20WH",    price: 20,   img: "watch22.jpg", gender: "female", category: "Dress", brand: "Calcio",     material: "Leather" },
  { id: 14, name: "Anne Klein Ak/2159SVSV",           price: 35,   img: "watch25.jpg", gender: "female", category: "Dress", brand: "Anne Klein", material: "Stainless Steel" },
  { id: 15, name: "Nibosi Women's Gold Quartz Watch", price: 29,   img: "watch27.jpg", gender: "female", category: "Dress", brand: "Nibosi",     material: "Gold" },
  { id: 16, name: "FANMIS Gold Tone",                 price: 30,   img: "watch29.jpg", gender: "female", category: "Dress", brand: "Fanmis",     material: "Gold" },
  { id: 17, name: "Casio LRW-200H Sport Watch",       price: 28,   img: "watch31.jpg", gender: "female", category: "Sport", brand: "Casio",      material: "Silicone" },
  { id: 18, name: "Cartier Tank Must Watch (Luxury)", price: 3100, img: "watch20.jpg", gender: "female", category: "Dress", brand: "Cartier",    material: "Leather" },
  { id: 19, name: "Lady Gaga",                        price: 24,   img: "watch16.jpg", gender: "female", category: "Dress", brand: "Ope Select", material: "Stainless Steel" },
  { id: 20, name: "Ebony lady",                       price: 35,   img: "watch7.jpg",  gender: "female", category: "Dress", brand: "Ope Select", material: "Leather" },
  { id: 21, name: "Lux WOM",                          price: 24,   img: "watch13.jpg", gender: "female", category: "Dress", brand: "Ope Select", material: "Gold" },
  { id: 22, name: "Citizen's Women Eco-drive",        price: 43,   img: "watch35.jpg", gender: "female", category: "Dress", brand: "Citizen",    material: "Stainless Steel" },

  /* ----- MALE WATCHES ----- */
  { id: 23, name: "Casio Men's F91W Digital",         price: 20,    img: "watch23.jpg", gender: "male", category: "Sport",       brand: "Casio",      material: "Silicone" },
  { id: 24, name: "Timex Expedition Scout",           price: 48,    img: "watch26.jpg", gender: "male", category: "Sport",       brand: "Timex",      material: "Leather" },
  { id: 25, name: "Casio MDV106 Diver(Marlin)",       price: 55,    img: "watch28.jpg", gender: "male", category: "Diver",       brand: "Casio",      material: "Stainless Steel" },
  { id: 26, name: "OLEVS Diamond Business",          price: 37,    img: "watch30.jpg", gender: "male", category: "Dress",       brand: "Olevs",      material: "Stainless Steel" },
  { id: 27, name: "BENYAR Chronograph",               price: 35,    img: "watch32.jpg", gender: "male", category: "Chronograph", brand: "Benyar",     material: "Stainless Steel" },
  { id: 28, name: "OLEV Moon Phase",                  price: 40,    img: "watch34.jpg", gender: "male", category: "Automatic",   brand: "Olevs",      material: "Stainless Steel" },
  { id: 29, name: "Timex Ironman Triathlon Classic",  price: 43,    img: "watch36.jpg", gender: "male", category: "Sport",       brand: "Timex",      material: "Silicone" },
  { id: 30, name: "NAVIFORCE NF9068L Leather",        price: 31,    img: "watch21.jpg", gender: "male", category: "Chronograph", brand: "Naviforce",  material: "Leather" },
  { id: 31, name: "Ebony Style",                      price: 11000, img: "watch8.jpg",  gender: "male", category: "Automatic",   brand: "Ope Select", material: "Leather" },
  { id: 32, name: "G-Shock Style",                    price: 11000, img: "watch9.jpg",  gender: "male", category: "Sport",       brand: "Ope Select", material: "Silicone" }
];

// Watches shown on the home page (use the id numbers above)
const FEATURED_IDS = [1, 2, 6, 13, 18, 25, 27, 28];


/* =========================================================
   3. SMALL HELPERS
   ========================================================= */
function $(selector, root) {
  return (root || document).querySelector(selector);
}

function $$(selector, root) {
  return Array.from((root || document).querySelectorAll(selector));
}

// Makes text safe before it is placed inside HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 10000 -> $10,000
function money(amount) {
  return SITE.currency + amount.toLocaleString("en-US");
}

// 4266 -> $4,266.00
function money2(amount) {
  return SITE.currency + amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

// Name of the page we are on, e.g. "shop.html"
function currentPage() {
  const name = window.location.pathname.split("/").pop();
  return name === "" ? "index.html" : name;
}

// Small message at the bottom of the screen
let toastTimer;

function showToast(message) {
  let toast = $("#toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

// Stops the page behind from scrolling while a popup or drawer is open
function updateScrollLock() {
  document.body.classList.toggle("no-scroll", !!$(".popup.show, .filters.open"));
}

// Broken pictures stay hidden instead of showing an ugly icon
document.addEventListener("error", function (event) {
  const img = event.target;
  if (img.tagName === "IMG") {
    img.classList.add("img-missing");
  }
}, true);


/* =========================================================
   4. HEADER, HAMBURGER MENU, FOOTER, POPUPS
   Every page has <header id="site-header"> and
   <footer id="site-footer">. They are filled in here,
   so you edit the menu or footer in ONE place only.
   ========================================================= */
function buildHeader() {
  const header = $("#site-header");
  if (!header) return;

  const page = currentPage();
  const links = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["shop.html", "Shop"],
    ["contact.html", "Contact"]
  ];

  const navHtml = links.map(function (link) {
    const active = link[0] === page ? ' class="active" aria-current="page"' : "";
    return '<a href="' + link[0] + '"' + active + ">" + link[1] + "</a>";
  }).join("");

  header.innerHTML =
    '<div class="header-inner">' +
      '<a class="brand" href="index.html">' +
        '<img src="' + SITE.logo + '" alt="">' +
        '<span>OPE.<span class="gold">WATCH</span></span>' +
      "</a>" +
      '<nav class="main-nav" id="main-nav" aria-label="Main menu">' + navHtml + "</nav>" +
      '<div class="header-actions">' +
        '<a class="cart-link" href="cart.html" aria-label="Open cart">' +
          '\uD83D\uDED2 <span class="cart-text">Cart</span> (<span id="cart-count">0</span>)' +
        "</a>" +
        '<button class="menu-toggle" id="menu-toggle" type="button" ' +
          'aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">' +
          '<span class="bar"></span><span class="bar"></span><span class="bar"></span>' +
        "</button>" +
      "</div>" +
    "</div>";
}

// Hamburger: opens and closes properly
function initMenu() {
  const button = $("#menu-toggle");
  const nav = $("#main-nav");
  if (!button || !nav) return;

  function setMenu(open) {
    nav.classList.toggle("open", open);
    button.classList.toggle("active", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  // Tap the button: open if closed, close if open
  button.addEventListener("click", function (event) {
    event.stopPropagation();
    setMenu(!nav.classList.contains("open"));
  });

  // Tap a menu link: close the menu
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  // Tap anywhere outside the header: close the menu
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".site-header")) setMenu(false);
  });

  // Press Escape: close the menu
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  // Rotate the phone or widen the window: reset the menu
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) setMenu(false);
  });
}

function buildFooter() {
  const footer = $("#site-footer");
  if (!footer) return;

  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="container footer-grid">' +
      "<div>" +
        '<p class="logo-text">Ope. <span>Watch</span></p><br>' +
        "<p>Time is Luxury. Wear it well. Premium Watches, crafted for men and women who value time. " +
        "Specially curated timepieces for you and yours.</p>" +
      "</div>" +
      "<div>" +
        "<h3>Quick Links</h3>" +
        '<ul class="footer-links">' +
          '<li><a href="shop.html">Luxury Collections</a></li>' +
          '<li><a href="contact.html">Contact Us</a></li>' +
          '<li><a href="faq.html">FAQ</a></li>' +
          '<li><a href="about.html">About Us</a></li>' +
        "</ul>" +
      "</div>" +
      "<div>" +
        "<h3>Contact Us</h3>" +
        '<ul class="footer-contact">' +
          "<li><b>Email:</b>" + SITE.email + "</li>" +
          "<li><b>Phone:</b>" + SITE.phone + "</li>" +
          "<li><b>Address:</b>" + SITE.address + "</li>" +
          "<li><b>Hours:</b>" + SITE.hours + "</li>" +
        "</ul>" +
      "</div>" +
    "</div>" +
    '<div class="footer-bottom">' +
      "<span>&copy; " + new Date().getFullYear() + " OPE.WATCH</span>" +
      '<a href="shop.html">Luxury Timepieces</a>' +
      '<a href="#" onclick="openPopup(\'privacyPopup\'); return false;">Privacy Policy</a>' +
      '<a href="#" onclick="openPopup(\'termsPopup\'); return false;">Terms of Service</a>' +
    "</div>";
}

// Privacy Policy and Terms of Service popups
function buildPopups() {
  const holder = document.createElement("div");

  holder.innerHTML =
    '<div id="privacyPopup" class="popup" role="dialog" aria-modal="true" aria-label="Privacy Policy">' +
      '<div class="popup-box">' +
        '<button class="close" type="button" aria-label="Close" onclick="closePopup(\'privacyPopup\')">&times;</button>' +
        "<h2>Privacy Policy</h2>" +
        "<p><strong>Last updated:</strong> November 2026</p>" +
        "<p>At <strong>Ope.Watch</strong>, we respect your privacy.</p>" +
        "<p><strong>1. What we collect:</strong> Your name, phone number, email, and delivery address when you order.</p>" +
        "<p><strong>2. Why we collect it:</strong> To process your order, deliver your watch, and contact you about your order.</p>" +
        "<p><strong>3. We do NOT share:</strong> We will never sell your details to anybody. We only share with delivery riders to deliver your order.</p>" +
        "<p><strong>4. Payment:</strong> We do not store your card details or bank PIN.</p>" +
        "<p><strong>Contact us:</strong> " + SITE.email + " | " + SITE.phone + "</p>" +
        '<button class="close-btn" type="button" onclick="closePopup(\'privacyPopup\')">Close</button>' +
      "</div>" +
    "</div>" +

    '<div id="termsPopup" class="popup" role="dialog" aria-modal="true" aria-label="Terms of Service">' +
      '<div class="popup-box">' +
        '<button class="close" type="button" aria-label="Close" onclick="closePopup(\'termsPopup\')">&times;</button>' +
        "<h2>Terms of Service</h2>" +
        "<p><strong>Last updated:</strong> November 2026</p>" +
        "<p>Welcome to <strong>Ope.Watch</strong>. By buying from us, you agree to these terms.</p>" +
        "<p><strong>1. Products:</strong> All watches are 100% original as described. Pictures may differ slightly in colour due to lighting.</p>" +
        "<p><strong>2. Payment:</strong> Full payment before delivery, except for Pay on Delivery in Akure.</p>" +
        "<p><strong>3. Delivery:</strong> Akure: Same day / next day. Outside Akure: 2-4 working days.</p>" +
        "<p><strong>4. Returns:</strong> You can return within 7 days if watch has no scratch and is in original box.</p>" +
        "<p><strong>5. Warranty:</strong> 1 year warranty on manufacturing faults only.</p>" +
        "<p><strong>Address:</strong> " + SITE.address + "</p>" +
        '<button class="close-btn" type="button" onclick="closePopup(\'termsPopup\')">Close</button>' +
      "</div>" +
    "</div>";

  while (holder.firstChild) {
    document.body.appendChild(holder.firstChild);
  }
}

// These two are also used by onclick="" in the footer links
function openPopup(id) {
  const popup = document.getElementById(id);
  if (!popup) return;
  popup.classList.add("show");
  updateScrollLock();
}

function closePopup(id) {
  const popup = document.getElementById(id);
  if (!popup) return;
  popup.classList.remove("show");
  updateScrollLock();
}

function initPopupClosing() {
  // Tap the dark area outside a popup to close it
  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("popup")) {
      closePopup(event.target.id);
    }
  });

  // Press Escape to close popups and the filter drawer
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    $$(".popup.show").forEach(function (popup) { closePopup(popup.id); });
    closeFilters();
  });
}


/* =========================================================
   5. CART  (saved in the browser with localStorage)
   ========================================================= */
const CART_KEY = "opeWatchCart";
let memoryCart = [];   // backup if the browser blocks localStorage

function getCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return memoryCart;
  }
}

function saveCart(cart) {
  memoryCart = cart;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    /* private mode - the memory copy is used instead */
  }
  updateCartCount();
}

function updateCartCount() {
  const counter = $("#cart-count");
  if (!counter) return;
  counter.textContent = getCart().reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(function (item) { return item.id === id; });

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  saveCart(cart);

  const product = findProduct(id);
  showToast((product ? product.name : "Watch") + " added to cart");
}

// Any "Add to Cart" button on any page works through this one listener
document.addEventListener("click", function (event) {
  const button = event.target.closest(".add-btn");
  if (button) addToCart(Number(button.dataset.id));
});

// One product card (used on the home page and the shop page)
function productCard(p) {
  return (
    '<article class="product-card">' +
      '<div class="thumb">' +
        '<img src="' + p.img + '" alt="' + escapeHtml(p.name) + '" width="346" height="260" loading="lazy">' +
      "</div>" +
      '<div class="card-body">' +
        '<h3 class="card-name">' + escapeHtml(p.name) + "</h3>" +
        '<p class="card-meta">' + escapeHtml(p.brand) + " &bull; " + escapeHtml(p.category) + "</p>" +
        '<div class="card-bottom">' +
          '<span class="price">' + money(p.price) + "</span>" +
          '<button type="button" class="add-btn" data-id="' + p.id + '">Add to Cart</button>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}


/* =========================================================
   6. HOME PAGE: FEATURED WATCHES
   ========================================================= */
function initHome() {
  const box = $("#featured-products");
  if (!box) return;

  box.innerHTML = FEATURED_IDS
    .map(findProduct)
    .filter(Boolean)
    .map(productCard)
    .join("");
}


/* =========================================================
   7. SHOP PAGE: FILTERS, SEARCH AND SORTING
   ========================================================= */
const SHOP_GROUPS = [
  { key: "category", title: "Categories" },
  { key: "brand",    title: "Brand" },
  { key: "material", title: "Material" }
];

const PRICE_RANGES = [
  { id: "p1", label: "Under " + SITE.currency + "50",                   min: 0,     max: 50 },
  { id: "p2", label: SITE.currency + "50 - " + SITE.currency + "999",    min: 50,    max: 1000 },
  { id: "p3", label: SITE.currency + "1,000 - " + SITE.currency + "9,999", min: 1000,  max: 10000 },
  { id: "p4", label: SITE.currency + "10,000 and above",               min: 10000, max: Infinity }
];

const STORES = [
  { gender: "unisex", title: "UNISEX STORE" },
  { gender: "female", title: "FEMALE WATCHES" },
  { gender: "male",   title: "MALE WATCHES" }
];

// What the customer has chosen so far
const shopState = {
  search: "",
  sort: "featured",
  category: new Set(),
  brand: new Set(),
  material: new Set(),
  price: new Set()
};

function filterGroupHtml(title, key, options) {
  const rows = options.map(function (option) {
    return (
      '<label class="filter-option">' +
        '<input type="checkbox" data-group="' + key + '" value="' + escapeHtml(option.value) + '"> ' +
        escapeHtml(option.label) +
      "</label>"
    );
  }).join("");

  return '<div class="filter-group"><h3>' + title + "</h3>" + rows + "</div>";
}

// Builds the checkbox lists from the product list
function buildFilterOptions() {
  let html = "";

  SHOP_GROUPS.forEach(function (group) {
    const values = Array.from(new Set(PRODUCTS.map(function (p) { return p[group.key]; }))).sort();
    html += filterGroupHtml(group.title, group.key, values.map(function (v) {
      return { value: v, label: v };
    }));
  });

  html += filterGroupHtml("Price", "price", PRICE_RANGES.map(function (r) {
    return { value: r.id, label: r.label };
  }));

  $("#filter-groups").innerHTML = html;
}

function productMatches(p) {
  // Search box
  if (shopState.search) {
    const text = (p.name + " " + p.brand + " " + p.category + " " + p.material).toLowerCase();
    if (text.indexOf(shopState.search) === -1) return false;
  }

  // Category / brand / material checkboxes
  const keys = ["category", "brand", "material"];
  for (let i = 0; i < keys.length; i++) {
    const chosen = shopState[keys[i]];
    if (chosen.size > 0 && !chosen.has(p[keys[i]])) return false;
  }

  // Price checkboxes
  if (shopState.price.size > 0) {
    const inRange = PRICE_RANGES.some(function (range) {
      return shopState.price.has(range.id) && p.price >= range.min && p.price < range.max;
    });
    if (!inRange) return false;
  }

  return true;
}

function sortProducts(list) {
  const sorted = list.slice();

  if (shopState.sort === "price-asc") {
    sorted.sort(function (a, b) { return a.price - b.price; });
  } else if (shopState.sort === "price-desc") {
    sorted.sort(function (a, b) { return b.price - a.price; });
  } else if (shopState.sort === "name") {
    sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });
  } else if (shopState.sort === "newest") {
    sorted.sort(function (a, b) { return b.id - a.id; });
  }
  // "featured" keeps the order of the product list

  return sorted;
}

function renderShop() {
  const box = $("#shop-products");
  const matched = PRODUCTS.filter(productMatches);
  let html = "";

  STORES.forEach(function (store) {
    const items = sortProducts(matched.filter(function (p) {
      return p.gender === store.gender;
    }));

    if (items.length === 0) return;

    html +=
      '<section class="store-block">' +
        "<h2>" + store.title + "</h2>" +
        '<div class="product-grid">' + items.map(productCard).join("") + "</div>" +
      "</section>";
  });

  if (matched.length === 0) {
    html =
      '<div class="empty-box">' +
        "<p>No watches match your filters.</p>" +
        '<button type="button" class="btn-gold js-clear">Clear filters</button>' +
      "</div>";
  }

  box.innerHTML = html;
  $("#shop-count").textContent = "Showing " + matched.length + " of " + PRODUCTS.length + " watches";
}

function clearFilters() {
  shopState.search = "";
  shopState.category.clear();
  shopState.brand.clear();
  shopState.material.clear();
  shopState.price.clear();

  $$("#filter-groups input").forEach(function (box) { box.checked = false; });
  $("#shop-search").value = "";
  renderShop();
}

// Filter drawer on phones
function openFilters() {
  $("#filters").classList.add("open");
  $("#filter-overlay").classList.add("show");
  updateScrollLock();
}

function closeFilters() {
  const panel = $("#filters");
  const overlay = $("#filter-overlay");
  if (panel) panel.classList.remove("open");
  if (overlay) overlay.classList.remove("show");
  updateScrollLock();
}

function initShop() {
  if (!$("#shop-products")) return;

  buildFilterOptions();

  // Ticking or unticking a checkbox
  $("#filter-groups").addEventListener("change", function (event) {
    const input = event.target;
    if (!input.dataset.group) return;

    const chosen = shopState[input.dataset.group];
    if (input.checked) {
      chosen.add(input.value);
    } else {
      chosen.delete(input.value);
    }
    renderShop();
  });

  // Typing in the search box
  $("#shop-search").addEventListener("input", function (event) {
    shopState.search = event.target.value.trim().toLowerCase();
    renderShop();
  });

  // Sort drop-down
  $("#shop-sort").addEventListener("change", function (event) {
    shopState.sort = event.target.value;
    renderShop();
  });

  // Clear buttons
  $("#clear-filters").addEventListener("click", clearFilters);
  $("#shop-products").addEventListener("click", function (event) {
    if (event.target.closest(".js-clear")) clearFilters();
  });

  // Phone filter drawer
  $("#filter-toggle").addEventListener("click", openFilters);
  $("#filter-close").addEventListener("click", closeFilters);
  $("#filter-apply").addEventListener("click", closeFilters);
  $("#filter-overlay").addEventListener("click", closeFilters);

  // Drawer is not needed on a wide screen
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) closeFilters();
  });

  renderShop();
}


/* =========================================================
   8. CART PAGE: SUMMARY, CHECKOUT AND PAYMENT OPTIONS
   ========================================================= */
const ADDRESS_KEY = "opeWatchAddress";

// Cart items joined with their product details
function cartLines() {
  return getCart().map(function (item) {
    const product = findProduct(item.id);
    return product ? { product: product, qty: item.qty } : null;
  }).filter(Boolean);
}

function cartTotals() {
  const lines = cartLines();
  const subtotal = lines.reduce(function (sum, line) {
    return sum + line.product.price * line.qty;
  }, 0);
  const vat = Math.round(subtotal * SITE.vatRate * 100) / 100;

  return { lines: lines, subtotal: subtotal, vat: vat, total: subtotal + vat };
}

function renderCart() {
  const list = $("#cart-items");
  if (!list) return;

  const totals = cartTotals();

  if (totals.lines.length === 0) {
    list.innerHTML =
      '<div class="empty-box">' +
        "<p>Your cart is empty.</p>" +
        '<a class="btn-gold" href="shop.html">Browse watches</a>' +
      "</div>";
  } else {
    list.innerHTML = totals.lines.map(function (line) {
      const p = line.product;
      return (
        '<article class="cart-item">' +
          '<img src="' + p.img + '" alt="' + escapeHtml(p.name) + '">' +
          "<div>" +
            "<h3>" + escapeHtml(p.name) + "</h3>" +
            '<p class="unit">' + money(p.price) + "</p>" +
            '<div class="qty-box">' +
              '<button type="button" class="qty-btn" data-action="dec" data-id="' + p.id + '" aria-label="Decrease quantity">&minus;</button>' +
              '<span class="qty-num">' + line.qty + "</span>" +
              '<button type="button" class="qty-btn" data-action="inc" data-id="' + p.id + '" aria-label="Increase quantity">+</button>' +
            "</div>" +
          "</div>" +
          '<div class="cart-right">' +
            '<p class="line-total">' + money(p.price * line.qty) + "</p>" +
            '<button type="button" class="remove-btn" data-action="remove" data-id="' + p.id + '">Remove</button>' +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  $("#sum-subtotal").textContent = money2(totals.subtotal);
  $("#sum-vat").textContent = money2(totals.vat);
  $("#sum-total").textContent = money2(totals.total);
  $("#checkout-btn").disabled = totals.lines.length === 0;
}

// Plus, minus and remove buttons inside the cart
function changeCart(action, id) {
  let cart = getCart();
  const item = cart.find(function (i) { return i.id === id; });
  if (!item) return;

  if (action === "inc") item.qty += 1;
  if (action === "dec") item.qty -= 1;
  if (action === "remove") item.qty = 0;

  cart = cart.filter(function (i) { return i.qty > 0; });
  saveCart(cart);
  renderCart();
}

// Remember the delivery address for next time
function loadSavedAddress() {
  const form = $("#delivery-form");
  try {
    const saved = JSON.parse(localStorage.getItem(ADDRESS_KEY));
    if (!saved) return;
    Object.keys(saved).forEach(function (name) {
      if (form.elements[name] && name !== "save") form.elements[name].value = saved[name];
    });
  } catch (error) {
    /* nothing saved yet */
  }
}

function saveAddress() {
  const f = $("#delivery-form").elements;
  try {
    localStorage.setItem(ADDRESS_KEY, JSON.stringify({
      fullname: f.fullname.value,
      phone: f.phone.value,
      address: f.address.value,
      city: f.city.value,
      postal: f.postal.value,
      country: f.country.value
    }));
  } catch (error) {
    /* private mode - skip */
  }
}

function selectedPayment() {
  const checked = $('input[name="payment"]:checked');
  return checked ? checked.value : "bank";
}

// Show the details that belong to the chosen payment option
function updatePaymentPanels() {
  const chosen = selectedPayment();

  $$(".pay-option").forEach(function (label) {
    const radio = $("input", label);
    label.classList.toggle("selected", radio.checked);
  });

  ["bank", "pod", "card"].forEach(function (name) {
    $("#panel-" + name).hidden = name !== chosen;
  });
}

function openPayment() {
  const totals = cartTotals();
  const city = $("#delivery-form").elements.city.value.toLowerCase();
  const isAkure = city.indexOf("akure") !== -1;

  // Fill in the bank details
  $("#bank-name").textContent = SITE.bank.bankName;
  $("#bank-number").textContent = SITE.bank.accountNumber;
  $("#bank-account").textContent = SITE.bank.accountName;
  $("#pay-total").textContent = "Total to pay: " + money2(totals.total);

  // Pay on Delivery only works inside Akure
  const podRadio = $("#pay-pod");
  podRadio.disabled = !isAkure;
  $("#pod-option").classList.toggle("disabled", !isAkure);
  $("#pod-note").textContent = isAkure ? "Pay cash or transfer when your watch arrives." : "Only available for delivery in Akure.";

  $("#pay-bank").checked = true;
  updatePaymentPanels();

  $("#pay-form-view").hidden = false;
  $("#pay-success-view").hidden = true;
  openPopup("payment-popup");
}

function buildOrderMessage(orderId, methodLabel, totals) {
  const f = $("#delivery-form").elements;

  const items = totals.lines.map(function (line) {
    return "- " + line.qty + " x " + line.product.name + " (" + money(line.product.price) + ")";
  }).join("\n");

  return [
    "New order " + orderId,
    "",
    "Items:",
    items,
    "",
    "Subtotal: " + money2(totals.subtotal),
    "VAT (" + (SITE.vatRate * 100) + "%): " + money2(totals.vat),
    "Total: " + money2(totals.total),
    "Payment: " + methodLabel,
    "",
    "Name: " + f.fullname.value,
    "Phone: " + f.phone.value,
    "Address: " + f.address.value + ", " + f.city.value + " " + f.postal.value + ", " + f.country.value
  ].join("\n");
}

function confirmOrder() {
  const totals = cartTotals();
  if (totals.lines.length === 0) return;

  const method = selectedPayment();
  const methodLabels = {
    bank: "Bank Transfer",
    pod: "Pay on Delivery (Akure)",
    card: "Card payment (payment link)"
  };
  const methodText = {
    bank: "Transfer " + money2(totals.total) + " to " + SITE.bank.bankName + ", account " +
          SITE.bank.accountNumber + " (" + SITE.bank.accountName + "). Use your order number as the reference, " +
          "then send your proof of payment on WhatsApp.",
    pod: "Pay " + money2(totals.total) + " when your watch is delivered in Akure. " +
         "Confirm your order on WhatsApp so we can plan delivery.",
    card: "Tap the button below to message us on WhatsApp. We will send you a secure payment link for " +
          money2(totals.total) + "."
  };

  const orderId = "OPE-" + String(Date.now()).slice(-8);
  const message = buildOrderMessage(orderId, methodLabels[method], totals);
  const f = $("#delivery-form").elements;

  // Quietly email the order to the shop (works after the one-time activation of FormSubmit)
  fetch("https://formsubmit.co/ajax/" + SITE.email, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      _subject: "New order " + orderId,
      _captcha: "false",
      "Order number": orderId,
      "Customer": f.fullname.value,
      "Phone": f.phone.value,
      "Payment": methodLabels[method],
      "Order details": message
    })
  }).catch(function () { /* the WhatsApp button below is the backup */ });

  // Success screen
  $("#success-order").textContent = "Order number: " + orderId;
  $("#success-text").textContent = methodText[method];
  $("#whatsapp-link").href = "https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(message);
  $("#email-link").href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Order " + orderId) +
                          "&body=" + encodeURIComponent(message);

  $("#pay-form-view").hidden = true;
  $("#pay-success-view").hidden = false;

  // Empty the cart now that the order is placed
  saveCart([]);
  renderCart();
}

function copyAccountNumber() {
  const number = SITE.bank.accountNumber;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(number).then(function () {
      showToast("Account number copied");
    }).catch(function () {
      showToast("Account number: " + number);
    });
  } else {
    showToast("Account number: " + number);
  }
}

function initCartPage() {
  if (!$("#cart-items")) return;

  renderCart();
  loadSavedAddress();

  // Plus / minus / remove
  $("#cart-items").addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (button) changeCart(button.dataset.action, Number(button.dataset.id));
  });

  // CHECKOUT button: check the address first, then show payment options
  $("#checkout-btn").addEventListener("click", function () {
    const form = $("#delivery-form");

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (form.elements.save.checked) saveAddress();
    openPayment();
  });

  // Payment popup
  $$('input[name="payment"]').forEach(function (radio) {
    radio.addEventListener("change", updatePaymentPanels);
  });
  $("#confirm-order").addEventListener("click", confirmOrder);
  $("#copy-number").addEventListener("click", copyAccountNumber);
}


/* =========================================================
   9. CONTACT PAGE: SEND MESSAGE TO EMAIL
   The form is sent to your Gmail through FormSubmit.
   If that fails, the visitor's own email app opens instead.
   ========================================================= */
function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  const status = $("#form-status");
  const button = $("button[type='submit']", form);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = form.elements.fullname.value;
    const email = form.elements.email.value;
    const message = form.elements.message.value;

    button.disabled = true;
    button.textContent = "Sending...";
    status.className = "form-status";

    fetch("https://formsubmit.co/ajax/" + SITE.email, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        _subject: "New message from Ope.Watch website",
        _captcha: "false",
        _template: "table",
        "Full Name": name,
        "email": email,
        "Message": message
      })
    })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data.success !== true && data.success !== "true") throw new Error("not sent");

        status.textContent = "Thank you! Your message has been sent. We will reply soon.";
        status.className = "form-status ok";
        form.reset();
      })
      .catch(function () {
        status.textContent = "We could not send it automatically, so your email app is opening. Tap Send there.";
        status.className = "form-status fail";

        window.location.href = "mailto:" + SITE.email +
          "?subject=" + encodeURIComponent("Message from " + name) +
          "&body=" + encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
      })
      .then(function () {
        button.disabled = false;
        button.textContent = "Send Message";
      });
  });
}


/* =========================================================
   10. START EVERYTHING
   ========================================================= */
buildHeader();
buildFooter();
buildPopups();
initMenu();
initPopupClosing();
updateCartCount();
initHome();
initShop();
initCartPage();
initContactForm();
