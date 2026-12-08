/**
 * Bazaar Fresh — Online Grocery Storefront Logic
 * Pure vanilla ES module: catalog rendering, search/category filtering,
 * slide-out cart drawer, PKR bill calculation, and checkout modal.
 */

const FREE_DELIVERY_THRESHOLD = 3000;
const STANDARD_DELIVERY_FEE = 200;
const CART_STORAGE_KEY = "bazaar_fresh_cart_v1";

/**
 * Custom inline SVG illustrations for secondary catalog items so every
 * card has crisp, domain-authentic artwork on the neutral stone backdrop.
 */
const ILLUSTRATIONS = {
  spinachMint: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="44" ry="8" fill="#D9D6CA" />
      <path d="M88 104C86 80 76 58 58 42C76 38 94 49 95 72C96 86 92 98 88 104Z" fill="#2D6A4F" />
      <path d="M91 104C94 74 108 50 128 36C110 30 92 44 89 68C87 82 88 96 91 104Z" fill="#1B4332" />
      <path d="M89 104C89 72 87 42 93 24C106 32 108 56 98 80C94 90 91 98 89 104Z" fill="#40916C" />
      <path d="M74 96C84 99 96 99 106 96" stroke="#B68D40" stroke-width="5" stroke-linecap="round" />
    </svg>
  `,
  wholeMilk: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="116" rx="34" ry="7" fill="#D9D6CA" />
      <rect x="74" y="20" width="32" height="10" rx="3" fill="#B68D40" />
      <path d="M77 30H103L110 52V108C110 112.4 106.4 116 102 116H78C73.6 116 70 112.4 70 108V52L77 30Z" fill="#FFFFFF" stroke="#CFCBC0" stroke-width="2" />
      <path d="M72 58H108V107C108 110.3 105.3 113 102 113H78C74.7 113 72 110.3 72 107V58Z" fill="#F8F7F2" />
      <rect x="74" y="66" width="32" height="24" rx="2" fill="#1B4332" />
      <path d="M82 78H98M85 83H95" stroke="#FAF9F5" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,
  desiButter: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="52" ry="9" fill="#D9D6CA" />
      <path d="M46 92H134L126 108H54L46 92Z" fill="#E5E1D6" stroke="#C8C3B5" stroke-width="1.8" />
      <rect x="58" y="64" width="64" height="28" rx="4" fill="#F6E7B4" stroke="#DEC984" stroke-width="1.8" />
      <path d="M68 64L74 92M106 64L112 92" stroke="#E5D394" stroke-width="1.5" />
      <path d="M62 58C62 49 74 44 90 44C106 44 118 49 118 58H62Z" fill="#FFFFFF" stroke="#CFCBC0" stroke-width="1.8" />
      <circle cx="90" cy="41" r="5" fill="#FFFFFF" stroke="#CFCBC0" stroke-width="1.8" />
    </svg>
  `,
  greenTea: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="114" rx="42" ry="8" fill="#D9D6CA" />
      <rect x="64" y="34" width="52" height="76" rx="5" fill="#1B4332" />
      <rect x="62" y="28" width="56" height="10" rx="3" fill="#2D6A4F" />
      <rect x="72" y="52" width="36" height="40" rx="3" fill="#FAF9F5" />
      <path d="M90 61C84 66 82 74 88 80C94 75 96 67 90 61Z" fill="#40916C" />
      <path d="M84 85H96" stroke="#18181B" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,
  coldBrew: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="115" rx="34" ry="7" fill="#D9D6CA" />
      <rect x="81" y="22" width="18" height="9" rx="2" fill="#27272A" />
      <path d="M83 31H97L108 52V106C108 110.4 104.4 114 100 114H80C75.6 114 72 110.4 72 106V52L83 31Z" fill="#5C3A21" stroke="#3E2514" stroke-width="1.8" />
      <rect x="74" y="64" width="32" height="32" rx="2" fill="#F4F1EA" />
      <circle cx="90" cy="76" r="6" fill="#5C3A21" />
      <path d="M81 88H99" stroke="#18181B" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,
  surfaceCleaner: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="115" rx="36" ry="7" fill="#D9D6CA" />
      <path d="M74 28H105L110 36H88V44H78V36H70L74 28Z" fill="#27272A" />
      <path d="M105 32L114 38" stroke="#27272A" stroke-width="3" stroke-linecap="round" />
      <path d="M75 44H95L108 66V106C108 110.4 104.4 114 100 114H72C67.6 114 64 110.4 64 106V66L75 44Z" fill="#D8E2DC" stroke="#A3B18A" stroke-width="1.8" />
      <rect x="71" y="68" width="30" height="32" rx="3" fill="#FFFFFF" />
      <path d="M86 75C81 80 80 86 85 90C90 86 91 80 86 75Z" fill="#2D6A4F" />
    </svg>
  `,
  bambooTowels: `
    <svg viewBox="0 0 180 135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="114" rx="48" ry="8" fill="#D9D6CA" />
      <rect x="52" y="42" width="38" height="68" rx="4" fill="#EFE8D8" stroke="#D5CAB4" stroke-width="1.8" />
      <ellipse cx="71" cy="42" rx="19" ry="6" fill="#FAF6ED" stroke="#D5CAB4" stroke-width="1.8" />
      <ellipse cx="71" cy="42" rx="6" ry="2.2" fill="#B8AA92" />
      <rect x="90" y="34" width="38" height="76" rx="4" fill="#E9E0CD" stroke="#D5CAB4" stroke-width="1.8" />
      <ellipse cx="109" cy="34" rx="19" ry="6" fill="#FAF6ED" stroke="#D5CAB4" stroke-width="1.8" />
      <ellipse cx="109" cy="34" rx="6" ry="2.2" fill="#B8AA92" />
      <rect x="52" y="68" width="76" height="22" fill="#1B4332" />
      <path d="M68 79H112" stroke="#FAF9F5" stroke-width="2" stroke-linecap="round" />
    </svg>
  `
};

const PRODUCTS = [
  {
    id: "sindhri-mangoes",
    name: "Sindhri Mangoes",
    category: "Fruits & Vegetables",
    unit: "1 kg",
    price: 680,
    tag: "In Season",
    description: "Sun-ripened Mirpurkhas Sindhri mangoes, hand-picked and naturally sweet.",
    image: "./src/assets/images/product_sindhri_mangoes_1796740582678.jpg"
  },
  {
    id: "hunza-apples",
    name: "Hunza Organic Red Apples",
    category: "Fruits & Vegetables",
    unit: "1 kg",
    price: 520,
    tag: "Orchard Pick",
    description: "Crisp high-altitude red apples with balanced sweetness and zero wax coating.",
    image: "./src/assets/images/product_hunza_apples_1796740584442.jpg"
  },
  {
    id: "spinach-mint-bundle",
    name: "Fresh Baby Spinach & Mint",
    category: "Fruits & Vegetables",
    unit: "500 g",
    price: 160,
    tag: "Harvested Daily",
    description: "Washed tender baby spinach leaves paired with fragrant garden mint.",
    illustration: ILLUSTRATIONS.spinachMint
  },
  {
    id: "country-sourdough",
    name: "Artisan Country Sourdough",
    category: "Dairy & Bakery",
    unit: "600 g loaf",
    price: 650,
    tag: "Baked 6 AM",
    description: "Slow-fermented 24-hour stone-milled wheat sourdough with a blistered crust.",
    image: "./src/assets/images/product_sourdough_loaf_1796740583238.jpg"
  },
  {
    id: "farm-whole-milk",
    name: "Farm-Fresh Whole Milk",
    category: "Dairy & Bakery",
    unit: "1 Litre",
    price: 340,
    tag: "Glass Bottle",
    description: "Single-herd pasteurized whole milk, non-homogenized and chilled within 2 hours.",
    illustration: ILLUSTRATIONS.wholeMilk
  },
  {
    id: "desi-white-butter",
    name: "Cultured Desi White Butter",
    category: "Dairy & Bakery",
    unit: "250 g",
    price: 890,
    tag: "Small Batch",
    description: "Rich churned unsalted makhan made from cultured pasture-raised cream.",
    illustration: ILLUSTRATIONS.desiButter
  },
  {
    id: "kinnow-juice",
    name: "Cold-Pressed Kinnow Juice",
    category: "Beverages",
    unit: "500 ml",
    price: 420,
    tag: "No Added Sugar",
    description: "Fresh Sargodha kinnow citrus pressed cold daily for bright vitamin-rich flavor.",
    image: "./src/assets/images/product_kinnow_juice_1796740584142.jpg"
  },
  {
    id: "swat-green-tea",
    name: "Swat Valley Green Tea",
    category: "Beverages",
    unit: "150 g tin",
    price: 590,
    tag: "Loose Leaf",
    description: "Aromatic whole-leaf mountain green tea suited for traditional kahwa or iced infusions.",
    illustration: ILLUSTRATIONS.greenTea
  },
  {
    id: "arabica-cold-brew",
    name: "Roasted Arabica Cold Brew",
    category: "Beverages",
    unit: "330 ml",
    price: 480,
    tag: "Chilled",
    description: "18-hour steeped medium-roast Arabica coffee with smooth cocoa and almond notes.",
    illustration: ILLUSTRATIONS.coldBrew
  },
  {
    id: "botanical-dishsoap",
    name: "Botanical Dishwashing Liquid",
    category: "Household Essentials",
    unit: "350 ml",
    price: 540,
    tag: "Plant-Based",
    description: "Biodegradable rosemary and bergamot grease-cutting formula in a refillable pump.",
    image: "./src/assets/images/product_botanical_dishsoap_1796740584035.jpg"
  },
  {
    id: "eucalyptus-cleaner",
    name: "Eucalyptus Surface Cleaner",
    category: "Household Essentials",
    unit: "1 Litre",
    price: 620,
    tag: "Antibacterial",
    description: "Streak-free botanical countertop and tile spray infused with pure eucalyptus oil.",
    illustration: ILLUSTRATIONS.surfaceCleaner
  },
  {
    id: "bamboo-towels",
    name: "Unbleached Bamboo Towels",
    category: "Household Essentials",
    unit: "4 Rolls",
    price: 780,
    tag: "Plastic-Free",
    description: "Strong 2-ply absorbent kitchen paper rolls spun from sustainably harvested bamboo.",
    illustration: ILLUSTRATIONS.bambooTowels
  }
];

/* ==========================================================================
   Application State
   ========================================================================== */

const state = {
  category: "All",
  search: "",
  sort: "featured",
  cart: loadCart()
};

let toastTimer = null;

/* ==========================================================================
   DOM References
   ========================================================================== */

const els = {
  productGrid: document.getElementById("product-grid"),
  emptyCatalog: document.getElementById("empty-catalog"),
  resultsSummary: document.getElementById("results-summary"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  emptyResetBtn: document.getElementById("empty-reset-btn"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  sortSelect: document.getElementById("sort-select"),
  filterTabs: Array.from(document.querySelectorAll(".filter-tab")),
  navCategoryLinks: Array.from(document.querySelectorAll("[data-nav-category]")),

  headerCartCount: document.getElementById("header-cart-count"),
  openCartBtn: document.getElementById("open-cart-btn"),
  closeCartBtn: document.getElementById("close-cart-btn"),
  continueShoppingBtn: document.getElementById("continue-shopping-btn"),
  cartBackdrop: document.getElementById("cart-backdrop"),
  cartDrawer: document.getElementById("cart-drawer"),
  cartDrawerSubtitle: document.getElementById("cart-drawer-subtitle"),
  deliveryProgressText: document.getElementById("delivery-progress-text"),
  deliveryProgressFill: document.getElementById("delivery-progress-fill"),
  cartItemsContainer: document.getElementById("cart-items-container"),
  cartEmptyState: document.getElementById("cart-empty-state"),
  cartFooter: document.getElementById("cart-footer"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartDelivery: document.getElementById("cart-delivery"),
  cartTotal: document.getElementById("cart-total"),
  clearCartBtn: document.getElementById("clear-cart-btn"),
  openCheckoutBtn: document.getElementById("open-checkout-btn"),

  checkoutBackdrop: document.getElementById("checkout-backdrop"),
  checkoutModal: document.getElementById("checkout-modal"),
  closeCheckoutBtn: document.getElementById("close-checkout-btn"),
  cancelCheckoutBtn: document.getElementById("cancel-checkout-btn"),
  checkoutForm: document.getElementById("checkout-form"),
  checkoutItemsSummary: document.getElementById("checkout-items-summary"),
  checkoutTotalDisplay: document.getElementById("checkout-total-display"),
  orderConfirmation: document.getElementById("order-confirmation"),
  confirmedOrderId: document.getElementById("confirmed-order-id"),
  confirmedSummaryCopy: document.getElementById("confirmed-summary-copy"),
  confirmedDetails: document.getElementById("confirmed-details"),
  doneOrderBtn: document.getElementById("done-order-btn"),

  toast: document.getElementById("toast-notification")
};

/* ==========================================================================
   Helpers & Formatting
   ========================================================================== */

function formatPKR(amount) {
  return `PKR ${Number(amount).toLocaleString("en-PK")}`;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function getCartEntries() {
  return Object.entries(state.cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((item) => item.id === id);
      if (!product || qty <= 0) return null;
      return { product, qty };
    })
    .filter(Boolean);
}

function calculateTotals() {
  const entries = getCartEntries();
  const itemCount = entries.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
  const deliveryFee =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  return { entries, itemCount, subtotal, deliveryFee, total };
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

/* ==========================================================================
   Catalog Filtering & Rendering
   ========================================================================== */

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((product) => {
    const matchesCategory = state.category === "All" || product.category === state.category;
    if (!matchesCategory) return false;

    if (!query) return true;
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.tag.toLowerCase().includes(query)
    );
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  const hasFilters = state.category !== "All" || state.search.trim() !== "";

  els.clearSearchBtn.hidden = state.search.length === 0;
  els.resetFiltersBtn.hidden = !hasFilters;

  const categoryLabel = state.category === "All" ? "all categories" : state.category;
  els.resultsSummary.textContent = `Showing ${filtered.length} ${
    filtered.length === 1 ? "item" : "items"
  } in ${categoryLabel}`;

  if (filtered.length === 0) {
    els.productGrid.innerHTML = "";
    els.emptyCatalog.hidden = false;
    return;
  }

  els.emptyCatalog.hidden = true;
  els.productGrid.innerHTML = filtered
    .map((product) => {
      const qtyInCart = state.cart[product.id] || 0;

      const mediaMarkup = product.image
        ? `
          <img
            src="${product.image}"
            alt="${product.name} (${product.unit})"
            class="product-img"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <div class="product-fallback">
            <span>${product.category}</span>
            <strong>${product.name}</strong>
          </div>
        `
        : `<div class="product-illustration">${product.illustration}</div>`;

      const actionMarkup =
        qtyInCart > 0
          ? `
            <div class="card-qty-stepper" aria-label="Quantity for ${product.name}">
              <button
                type="button"
                class="stepper-btn"
                data-action="decrement"
                data-id="${product.id}"
                aria-label="Decrease quantity of ${product.name}"
              >&minus;</button>
              <span class="stepper-value tabular-nums">${qtyInCart}</span>
              <button
                type="button"
                class="stepper-btn"
                data-action="increment"
                data-id="${product.id}"
                aria-label="Increase quantity of ${product.name}"
              >+</button>
            </div>
          `
          : `
            <button
              type="button"
              class="add-to-cart-btn"
              data-action="add"
              data-id="${product.id}"
            >
              Add to Cart
            </button>
          `;

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media">
            ${mediaMarkup}
          </div>
          <div class="product-body">
            <p class="product-meta">
              <span>${product.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${product.tag}</span>
            </p>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-footer">
              <div class="product-price-group">
                <span class="product-price tabular-nums">${formatPKR(product.price)}</span>
                <span class="product-unit">per ${product.unit}</span>
              </div>
              ${actionMarkup}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Attach resilient image fallback handlers
  els.productGrid.querySelectorAll(".product-img").forEach((img) => {
    img.addEventListener("error", () => {
      const container = img.closest(".product-media");
      if (container) container.classList.add("has-fallback");
    });
  });
}

/* ==========================================================================
   Cart Mutations & Drawer Rendering
   ========================================================================== */

function updateCartQuantity(productId, delta) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const current = state.cart[productId] || 0;
  const next = Math.max(0, current + delta);

  if (next === 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = next;
  }

  saveCart();
  renderCatalog();
  renderCart();

  if (current === 0 && next === 1) {
    showToast(`Added ${product.name} to cart`);
  }
}

function removeFromCart(productId) {
  if (!state.cart[productId]) return;
  delete state.cart[productId];
  saveCart();
  renderCatalog();
  renderCart();
}

function clearCart() {
  state.cart = {};
  saveCart();
  renderCatalog();
  renderCart();
}

function renderCart() {
  const { entries, itemCount, subtotal, deliveryFee, total } = calculateTotals();

  els.headerCartCount.textContent = String(itemCount);
  els.cartDrawerSubtitle.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  // Free delivery progress bar
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  els.deliveryProgressFill.style.width = `${progressPct}%`;

  if (subtotal === 0) {
    els.deliveryProgressText.textContent = `Free delivery on orders of ${formatPKR(FREE_DELIVERY_THRESHOLD)} or more.`;
  } else if (remaining > 0) {
    els.deliveryProgressText.textContent = `Add ${formatPKR(remaining)} more to unlock free delivery.`;
  } else {
    els.deliveryProgressText.textContent = "Free delivery unlocked for this order.";
  }

  if (entries.length === 0) {
    els.cartItemsContainer.innerHTML = "";
    els.cartEmptyState.hidden = false;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartEmptyState.hidden = true;
  els.cartFooter.hidden = false;

  els.cartItemsContainer.innerHTML = entries
    .map(({ product, qty }) => {
      const thumbMarkup = product.image
        ? `<img src="${product.image}" alt="${product.name}" referrerpolicy="no-referrer" />`
        : product.illustration;

      return `
        <div class="cart-item" data-cart-id="${product.id}">
          <div class="cart-item-thumb">${thumbMarkup}</div>
          <div class="cart-item-details">
            <div class="cart-item-top">
              <div>
                <h3 class="cart-item-name">${product.name}</h3>
                <p class="cart-item-meta tabular-nums">${formatPKR(product.price)} &middot; ${product.unit}</p>
              </div>
              <button
                type="button"
                class="cart-remove-btn"
                data-cart-action="remove"
                data-id="${product.id}"
              >
                Remove
              </button>
            </div>
            <div class="cart-item-bottom">
              <div class="card-qty-stepper" aria-label="Adjust quantity of ${product.name}">
                <button
                  type="button"
                  class="stepper-btn"
                  data-cart-action="decrement"
                  data-id="${product.id}"
                  aria-label="Decrease quantity of ${product.name}"
                >&minus;</button>
                <span class="stepper-value tabular-nums">${qty}</span>
                <button
                  type="button"
                  class="stepper-btn"
                  data-cart-action="increment"
                  data-id="${product.id}"
                  aria-label="Increase quantity of ${product.name}"
                >+</button>
              </div>
              <span class="cart-item-line-price tabular-nums">${formatPKR(product.price * qty)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  els.cartSubtotal.textContent = formatPKR(subtotal);
  els.cartDelivery.textContent = deliveryFee === 0 ? "Free" : formatPKR(deliveryFee);
  els.cartTotal.textContent = formatPKR(total);
}

/* ==========================================================================
   Drawer & Modal Controls
   ========================================================================== */

function openCartDrawer() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.setAttribute("aria-hidden", "false");
  els.openCartBtn.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll");

  requestAnimationFrame(() => {
    els.cartBackdrop.classList.add("is-open");
    els.cartDrawer.classList.add("is-open");
    els.closeCartBtn.focus();
  });
}

function closeCartDrawer() {
  els.cartBackdrop.classList.remove("is-open");
  els.cartDrawer.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.openCartBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");

  setTimeout(() => {
    if (!els.cartDrawer.classList.contains("is-open")) {
      els.cartBackdrop.hidden = true;
    }
  }, 220);
}

function openCheckoutModal() {
  const { itemCount, total } = calculateTotals();
  if (itemCount === 0) return;

  closeCartDrawer();
  clearFormErrors();

  els.checkoutForm.hidden = false;
  els.orderConfirmation.hidden = true;
  els.checkoutItemsSummary.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  els.checkoutTotalDisplay.textContent = formatPKR(total);

  els.checkoutBackdrop.hidden = false;
  document.body.classList.add("no-scroll");
  document.getElementById("customer-name").focus();
}

function closeCheckoutModal() {
  els.checkoutBackdrop.hidden = true;
  document.body.classList.remove("no-scroll");
}

/* ==========================================================================
   Checkout Validation & Submission
   ========================================================================== */

function clearFormErrors() {
  ["name", "phone", "address"].forEach((field) => {
    const input = document.getElementById(`customer-${field}`);
    const err = document.getElementById(`error-${field}`);
    if (input) input.classList.remove("is-invalid");
    if (err) err.textContent = "";
  });
}

function setFieldError(field, message) {
  const input = document.getElementById(`customer-${field}`);
  const err = document.getElementById(`error-${field}`);
  if (input) input.classList.add("is-invalid");
  if (err) err.textContent = message;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  clearFormErrors();

  const formData = new FormData(els.checkoutForm);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const slot = String(formData.get("slot") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const payment = String(formData.get("payment") || "").trim();

  let hasError = false;

  if (name.length < 2) {
    setFieldError("name", "Please enter your full name.");
    hasError = true;
  }

  const normalizedDigits = phone.replace(/\D/g, "");
  if (normalizedDigits.length < 10) {
    setFieldError("phone", "Enter a valid 10–11 digit mobile number.");
    hasError = true;
  }

  if (address.length < 6) {
    setFieldError("address", "Please provide your street address and house number.");
    hasError = true;
  }

  if (hasError) return;

  const { itemCount, subtotal, deliveryFee, total } = calculateTotals();
  const orderNumber = `BF-${Math.floor(10000 + Math.random() * 90000)}`;

  els.confirmedOrderId.textContent = `Order #${orderNumber}`;
  els.confirmedSummaryCopy.textContent = `Thank you, ${name}. Your ${itemCount} ${
    itemCount === 1 ? "item" : "items"
  } will arrive in ${city} during ${slot}.`;

  els.confirmedDetails.innerHTML = `
    <div class="confirmed-row"><dt>Recipient</dt><dd>${escapeHtml(name)} (${escapeHtml(phone)})</dd></div>
    <div class="confirmed-row"><dt>Address</dt><dd>${escapeHtml(address)}, ${escapeHtml(city)}</dd></div>
    <div class="confirmed-row"><dt>Payment</dt><dd>${escapeHtml(payment)}</dd></div>
    <div class="confirmed-row"><dt>Subtotal</dt><dd class="tabular-nums">${formatPKR(subtotal)}</dd></div>
    <div class="confirmed-row"><dt>Delivery Fee</dt><dd class="tabular-nums">${deliveryFee === 0 ? "Free" : formatPKR(deliveryFee)}</dd></div>
    <div class="confirmed-row"><dt>Total Payable</dt><dd class="tabular-nums">${formatPKR(total)}</dd></div>
  `;

  els.checkoutForm.hidden = true;
  els.orderConfirmation.hidden = false;
  els.checkoutForm.reset();

  clearCart();
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ==========================================================================
   Category Switching & Event Listeners
   ========================================================================== */

function setActiveCategory(category) {
  state.category = category;
  els.filterTabs.forEach((tab) => {
    const isMatch = tab.dataset.category === category;
    tab.classList.toggle("is-active", isMatch);
    tab.setAttribute("aria-selected", String(isMatch));
  });
  renderCatalog();
}

function resetFilters() {
  state.search = "";
  state.sort = "featured";
  els.searchInput.value = "";
  els.sortSelect.value = "featured";
  setActiveCategory("All");
}

function bindEvents() {
  // Search input
  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderCatalog();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.searchInput.focus();
    renderCatalog();
  });

  // Sort dropdown
  els.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderCatalog();
  });

  // Category filter tabs
  els.filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveCategory(tab.dataset.category || "All");
    });
  });

  // Header & footer category links
  els.navCategoryLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.navCategory;
      if (cat) setActiveCategory(cat);
    });
  });

  // Reset filter buttons
  els.resetFiltersBtn.addEventListener("click", resetFilters);
  els.emptyResetBtn.addEventListener("click", resetFilters);

  // Product grid add / stepper delegation
  els.productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    if (!id) return;

    if (action === "add" || action === "increment") {
      updateCartQuantity(id, 1);
    } else if (action === "decrement") {
      updateCartQuantity(id, -1);
    }
  });

  // Cart drawer controls
  els.openCartBtn.addEventListener("click", openCartDrawer);
  els.closeCartBtn.addEventListener("click", closeCartDrawer);
  els.continueShoppingBtn.addEventListener("click", closeCartDrawer);
  els.cartBackdrop.addEventListener("click", closeCartDrawer);

  els.cartItemsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-cart-action]");
    if (!button) return;

    const { cartAction, id } = button.dataset;
    if (!id) return;

    if (cartAction === "increment") {
      updateCartQuantity(id, 1);
    } else if (cartAction === "decrement") {
      updateCartQuantity(id, -1);
    } else if (cartAction === "remove") {
      removeFromCart(id);
    }
  });

  els.clearCartBtn.addEventListener("click", () => {
    clearCart();
    showToast("Basket cleared");
  });

  // Checkout modal controls
  els.openCheckoutBtn.addEventListener("click", openCheckoutModal);
  els.closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
  els.cancelCheckoutBtn.addEventListener("click", () => {
    closeCheckoutModal();
    openCartDrawer();
  });
  els.doneOrderBtn.addEventListener("click", closeCheckoutModal);

  els.checkoutBackdrop.addEventListener("click", (event) => {
    if (event.target === els.checkoutBackdrop) {
      closeCheckoutModal();
    }
  });

  els.checkoutForm.addEventListener("submit", handleCheckoutSubmit);

  // Escape key closes open drawer or modal
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!els.checkoutBackdrop.hidden) {
      closeCheckoutModal();
    } else if (els.cartDrawer.classList.contains("is-open")) {
      closeCartDrawer();
    }
  });
}

/* ==========================================================================
   Initial Boot
   ========================================================================== */

bindEvents();
renderCatalog();
renderCart();
