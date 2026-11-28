


const products = [
  { id: "dusk", name: "Beyond the Dusk", artwork: ["BEYOND", "THE DUSK"], description: "Отправляйся за горизонт в атмосферном приключении о потерянных воспоминаниях, далёких землях и выборе, который изменит финал.", category: "Приключения", platform: "PC · PS5", price: 1490, oldPrice: 2290, discount: "-35%", rating: "4.9", reviews: 328, color: "linear-gradient(145deg, #f8a975, #a54f55 48%, #292b49)" },
  { id: "neon", name: "Neon Drift", artwork: ["NEON", "DRIFT"], description: "Врывайся в ночной город, собирай идеальные дрифты и соревнуйся с соперниками на неоновых улицах.", category: "Экшен", platform: "PC · Xbox", price: 899, oldPrice: 1490, discount: "-40%", rating: "4.8", reviews: 214, color: "linear-gradient(145deg, #51e4d2, #235a83 48%, #292649)" },
  { id: "wilds", name: "Wilds of Aether", artwork: ["WILDS", "OF AETHER"], description: "Исследуй живой фэнтезийный мир, собирай команду и раскрой тайну древней силы, меняющей саму природу.", category: "RPG", platform: "PC · PS5", price: 2190, oldPrice: 2790, discount: "-20%", rating: "4.9", reviews: 502, color: "linear-gradient(145deg, #edb45f, #a65d3f 45%, #374836)" },
  { id: "striker", name: "Street Striker 25", artwork: ["STREET", "STRIKER"], description: "Создай свою команду, оттачивай тактику и веди клуб к чемпионскому титулу в динамичном футбольном симуляторе.", category: "Спорт", platform: "PC · PS5 · Xbox", price: 1790, oldPrice: 2990, discount: "-40%", rating: "4.7", reviews: 186, color: "linear-gradient(145deg, #84df8d, #338b72 48%, #254153)" },
  { id: "orbit", name: "Orbit: Last Signal", artwork: ["ORBIT", "LAST SIGNAL"], description: "Останься один на один с тишиной космоса, исследуй заброшенную станцию и узнай, откуда пришёл последний сигнал.", category: "Приключения", platform: "PC", price: 1290, oldPrice: null, discount: null, rating: "4.8", reviews: 143, color: "linear-gradient(145deg, #bba8f1, #6558a8 50%, #282745)" },
  { id: "iron", name: "Ironbound Kingdoms", artwork: ["IRONBOUND", "KINGDOMS"], description: "Собирай союзников, развивай королевство и веди отряды в тактических сражениях за судьбу континента.", category: "RPG", platform: "PC · PS5", price: 2490, oldPrice: 3290, discount: "-25%", rating: "4.9", reviews: 391, color: "linear-gradient(145deg, #f59b66, #a74441 48%, #3b2c39)" },
  { id: "rally", name: "Rally Horizon", artwork: ["RALLY", "HORIZON"], description: "Проверь себя на трассах с меняющимся покрытием, настрой автомобиль и соревнуйся в раллийных заездах.", category: "Спорт", platform: "PC · Xbox", price: 1090, oldPrice: 1890, discount: "-42%", rating: "4.6", reviews: 128, color: "linear-gradient(145deg, #f8d26e, #d27642 48%, #41534b)" },
  { id: "shadow", name: "Shadow Protocol", artwork: ["SHADOW", "PROTOCOL"], description: "Планируй операции, используй гаджеты и проходи напряжённые миссии скрытно или вступай в открытый бой.", category: "Экшен", platform: "PC · PS5", price: 1590, oldPrice: null, discount: null, rating: "4.8", reviews: 267, color: "linear-gradient(145deg, #91b6a8, #426663 45%, #262a3b)" },
];

const formatPrice = (amount) => `${new Intl.NumberFormat("ru-RU").format(amount)} ₽`;
const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const categoryTabs = document.querySelector("#category-tabs");
const searchInputs = [
  document.querySelector("#header-search-input"),
  document.querySelector("#catalog-search-input"),
];
const cartItemsElement = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const drawerCount = document.querySelector("#drawer-count");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");
const drawerFooter = document.querySelector("#drawer-footer");
const cartDrawer = document.querySelector("#cart-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const toast = document.querySelector("#toast");
const productDialog = document.querySelector("#product-dialog");
const productDialogContent = document.querySelector("#product-dialog-content");
const checkoutDialog = document.querySelector("#checkout-dialog");
const checkoutSummary = document.querySelector("#checkout-summary");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutContent = document.querySelector("#checkout-content");
const checkoutSuccess = document.querySelector("#checkout-success");
const checkoutTitle = document.querySelector("#checkout-title");

let activeCategory = "Все игры";
let discountOnly = false;
let toastTimeout;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  })[character]);
}

function artworkMarkup(lines) {
  return lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("");
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("playground-cart") || "[]");
    if (!Array.isArray(saved)) return new Map();
    return new Map(
      saved
        .filter((entry) => entry && products.some((product) => product.id === entry.id) && Number.isInteger(entry.quantity) && entry.quantity > 0)
        .map((entry) => [entry.id, entry.quantity]),
    );
  } catch (error) {
    console.warn("Не удалось загрузить сохранённую корзину.", error);
    return new Map();
  }
}

let cart = readCart();

function saveCart() {
  try {
    localStorage.setItem("playground-cart", JSON.stringify([...cart].map(([id, quantity]) => ({ id, quantity }))));
  } catch (error) {
    console.warn("Не удалось сохранить корзину.", error);
  }
}

function renderProducts() {
  const query = searchInputs[1].value.trim().toLocaleLowerCase("ru");
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "Все игры" || product.category === activeCategory;
    const matchesQuery = `${product.name} ${product.category} ${product.platform}`.toLocaleLowerCase("ru").includes(query);
    const matchesDiscount = !discountOnly || Boolean(product.discount && product.oldPrice);
    return matchesCategory && matchesQuery && matchesDiscount;
  });

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card" data-product-id="${product.id}" tabindex="0" aria-label="Подробнее об игре ${escapeHtml(product.name)}" aria-haspopup="dialog" style="--art-bg:${product.color};animation-delay:${Math.min(index * 45, 250)}ms">
      <div class="product-art">
        <span class="product-art-kicker">${escapeHtml(product.category.toUpperCase())} · ${escapeHtml(product.platform)}</span>
        <span class="art-shape" aria-hidden="true"></span>
        ${product.discount ? `<span class="product-badge">${escapeHtml(product.discount)}</span>` : ""}
        <strong class="product-art-title">${artworkMarkup(product.artwork)}</strong>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${escapeHtml(product.category)}</span><span class="product-rating">★ ${escapeHtml(product.rating)} <span>(${product.reviews})</span></span></div>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <div class="product-buy-row">
          <div class="product-prices"><span class="product-price">${formatPrice(product.price)}</span>${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ""}</div>
          <button class="add-button" data-add="${product.id}" type="button" aria-label="Добавить ${escapeHtml(product.name)} в корзину">+</button>
        </div>
      </div>
    </article>
  `).join("");
  categoryTabs.querySelectorAll("[data-category]").forEach((tab) => {
    const active = !discountOnly && tab.dataset.category === activeCategory;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  const discountTab = categoryTabs.querySelector("[data-discount]");
  discountTab.classList.toggle("is-active", discountOnly);
  discountTab.setAttribute("aria-pressed", String(discountOnly));
  emptyState.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;
}

function renderCart() {
  const entries = [...cart].map(([id, quantity]) => ({
    product: products.find((item) => item.id === id),
    quantity,
  })).filter((entry) => entry.product);
  const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalPrice = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  cartCount.textContent = totalItems;
  drawerCount.textContent = `(${totalItems})`;
  cartTotal.textContent = formatPrice(totalPrice);
  cartItemsElement.innerHTML = entries.map(({ product, quantity }) => `
    <article class="cart-row" style="--art-bg:${product.color}">
      <div class="cart-thumb"><span>${artworkMarkup(product.artwork)}</span></div>
      <div class="cart-row-info">
        <h3>${escapeHtml(product.name)}</h3>
        <small>${escapeHtml(product.platform)}</small>
        <div class="cart-row-price">${formatPrice(product.price)}</div>
        <div class="quantity-control" aria-label="Количество ${escapeHtml(product.name)}">
          <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Уменьшить количество">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Увеличить количество">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Удалить ${escapeHtml(product.name)} из корзины">×</button>
    </article>
  `).join("");
  cartEmpty.classList.toggle("is-visible", entries.length === 0);
  drawerFooter.classList.toggle("is-hidden", entries.length === 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  cart.set(id, (cart.get(id) || 0) + 1);
  saveCart();
  renderCart();
  showToast(`Добавлено в корзину: ${product.name}`);
}

function openProductDialog(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  productDialogContent.innerHTML = `
    <div class="product-dialog-art" style="--art-bg:${product.color}">
      ${product.discount ? `<span class="product-dialog-badge">${escapeHtml(product.discount)}</span>` : ""}
      <strong class="product-dialog-art-title">${artworkMarkup(product.artwork)}</strong>
    </div>
    <h2 id="product-dialog-title">${escapeHtml(product.name)}</h2>
    <div class="product-dialog-meta">
      <span>${escapeHtml(product.category)}</span>
      <span>${escapeHtml(product.platform)}</span>
      <span class="product-dialog-rating">★ ${escapeHtml(product.rating)} <span>(${product.reviews} отзывов)</span></span>
    </div>
    <p class="product-dialog-description">${escapeHtml(product.description)}</p>
    <div class="product-dialog-price-row">
      <strong class="product-dialog-price">${formatPrice(product.price)}</strong>
      ${product.oldPrice ? `<del class="product-dialog-old-price">${formatPrice(product.oldPrice)}</del>` : ""}
    </div>
    <button class="button button--lime product-dialog-add" data-modal-add="${product.id}" type="button">
      Добавить в корзину <span aria-hidden="true">+</span>
    </button>
  `;
  productDialog.showModal();
  document.querySelector("#close-product-dialog").focus();
}

function openCheckout() {
  if (cart.size === 0) {
    showToast("Сначала добавь игру в корзину");
    return;
  }
  const entries = [...cart].map(([id, quantity]) => ({
    product: products.find((product) => product.id === id),
    quantity,
  })).filter((entry) => entry.product);
  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  checkoutSummary.innerHTML = `
    ${entries.map(({ product, quantity }) => `
      <div class="checkout-summary-row">
        <span>${escapeHtml(product.name)} × ${quantity}</span>
        <strong>${formatPrice(product.price * quantity)}</strong>
      </div>
    `).join("")}
    <div class="checkout-summary-row checkout-summary-total">
      <span>Итого</span><strong>${formatPrice(total)}</strong>
    </div>
  `;
  checkoutForm.reset();
  checkoutContent.hidden = false;
  checkoutSuccess.hidden = true;
  checkoutTitle.textContent = "Почти готово";
  document.querySelector("#back-to-cart").hidden = false;
  checkoutDialog.showModal();
  document.querySelector("#checkout-email").focus();
}

function resetCheckoutDialog() {
  checkoutForm.reset();
  checkoutSummary.replaceChildren();
  checkoutContent.hidden = false;
  checkoutSuccess.hidden = true;
  checkoutTitle.textContent = "Почти готово";
  document.querySelector("#back-to-cart").hidden = false;
  document.querySelector("#demo-order-number").textContent = "";
  document.querySelector("#demo-order-email").textContent = "";
}

function openCart() {
  drawerBackdrop.hidden = false;
  cartDrawer.hidden = false;
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  requestAnimationFrame(() => {
    drawerBackdrop.classList.add("is-visible");
    cartDrawer.classList.add("is-open");
    document.querySelector("#close-cart").focus();
  });
}

function closeCart() {
  drawerBackdrop.classList.remove("is-visible");
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
  window.setTimeout(() => {
    if (!cartDrawer.classList.contains("is-open")) {
      drawerBackdrop.hidden = true;
      cartDrawer.hidden = true;
    }
  }, 320);
}

categoryTabs.addEventListener("click", (event) => {
  const discountButton = event.target.closest("[data-discount]");
  if (discountButton) {
    discountOnly = !discountOnly;
    activeCategory = "Все игры";
    renderProducts();
    return;
  }
  const button = event.target.closest("[data-category]");
  if (!button) return;
  discountOnly = false;
  activeCategory = button.dataset.category;
  renderProducts();
});

searchInputs.forEach((input) => {
  input.addEventListener("input", () => {
    searchInputs.forEach((otherInput) => {
      if (otherInput !== input) otherInput.value = input.value;
    });
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) {
    addToCart(button.dataset.add);
    return;
  }
  const card = event.target.closest("[data-product-id]");
  if (card) openProductDialog(card.dataset.productId);
});

productGrid.addEventListener("keydown", (event) => {
  if (!["Enter", " "].includes(event.key) || !event.target.matches(".product-card")) return;
  event.preventDefault();
  openProductDialog(event.target.dataset.productId);
});

productDialogContent.addEventListener("click", (event) => {
  const button = event.target.closest("[data-modal-add]");
  if (!button) return;
  addToCart(button.dataset.modalAdd);
  productDialog.close();
});

productDialog.addEventListener("click", (event) => {
  if (event.target === productDialog) productDialog.close();
});
document.querySelector("#close-product-dialog").addEventListener("click", () => productDialog.close());

cartItemsElement.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    const nextQuantity = (cart.get(id) || 0) + Number(quantityButton.dataset.change);
    if (nextQuantity > 0) cart.set(id, nextQuantity);
    else cart.delete(id);
    saveCart();
    renderCart();
  }
  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});

document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", () => {
  closeCart();
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});
drawerBackdrop.addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInputs[0].focus();
  }
});

document.querySelector("#show-discounts").addEventListener("click", (event) => {
  event.preventDefault();
  activeCategory = "Все игры";
  discountOnly = true;
  renderProducts();
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#reset-filters").addEventListener("click", () => {
  activeCategory = "Все игры";
  discountOnly = false;
  searchInputs.forEach((input) => { input.value = ""; });
  renderProducts();
});

document.querySelector("#checkout-button").addEventListener("click", openCheckout);
document.querySelector("#close-checkout-dialog").addEventListener("click", () => checkoutDialog.close());
document.querySelector("#back-to-cart").addEventListener("click", () => checkoutDialog.close());
document.querySelector("#finish-checkout").addEventListener("click", () => {
  checkoutDialog.close();
  closeCart();
  document.querySelector("#open-cart").focus();
});
checkoutDialog.addEventListener("click", (event) => {
  if (event.target === checkoutDialog) checkoutDialog.close();
});
checkoutDialog.addEventListener("close", resetCheckoutDialog);
checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!checkoutForm.reportValidity()) return;
  if (cart.size === 0) {
    checkoutDialog.close();
    showToast("Корзина пуста — добавь игру перед оформлением");
    return;
  }
  const email = document.querySelector("#checkout-email").value.trim();
  const orderNumber = `PG-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
  cart.clear();
  try {
    localStorage.removeItem("playground-cart");
  } catch (error) {
    console.warn("Не удалось очистить сохранённую корзину.", error);
  }
  renderCart();
  checkoutContent.hidden = true;
  checkoutSuccess.hidden = false;
  checkoutTitle.textContent = "Заказ оформлен";
  document.querySelector("#back-to-cart").hidden = true;
  document.querySelector("#demo-order-number").textContent = orderNumber;
  document.querySelector("#demo-order-email").textContent = email;
});
document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Спасибо за подписку! Будь в игре ✦");
  event.currentTarget.reset();
});

renderProducts();
renderCart();
