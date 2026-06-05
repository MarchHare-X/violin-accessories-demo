const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const categoryDropdowns = document.querySelectorAll(".category-dropdown");
const languageButtons = document.querySelectorAll(".language-button");
const cartKey = "violinAccessoriesCart";
let toastTimer = null;
let pendingCartAction = null;

const products = {
  evertone: {
    id: "evertone",
    name: "EVERTONE",
    brand: "Thomastik",
    description: "Violin string set · 4/4 · Medium",
    price: 48
  },
  "alphayue-set-al100": {
    id: "alphayue-set-al100",
    name: "ALPHAYUE AL100",
    brand: "Thomastik",
    description: "Full violin string set · 4/4 · AL01, AL02, AL03, AL04",
    price: 35
  },
  "alphayue-al01": {
    id: "alphayue-al01",
    name: "ALPHAYUE AL01",
    brand: "Thomastik",
    description: "E string · Carbon steel · Tin plated",
    price: 8
  },
  "alphayue-al02": {
    id: "alphayue-al02",
    name: "ALPHAYUE AL02",
    brand: "Thomastik",
    description: "A string · Synthetic core · Aluminum wound",
    price: 9
  },
  "alphayue-al03": {
    id: "alphayue-al03",
    name: "ALPHAYUE AL03",
    brand: "Thomastik",
    description: "D string · Synthetic core · Aluminum wound",
    price: 9
  },
  "alphayue-al04": {
    id: "alphayue-al04",
    name: "ALPHAYUE AL04",
    brand: "Thomastik",
    description: "G string · Synthetic core · Silver wound",
    price: 11
  }
};

const translations = {
  en: {
    brandName: "MuzMagCN",
    cart: "Cart",
    eyebrow: "Selected accessories for violin players",
    heroTitle: "Choose a collection",
    heroText: "Browse premium violin strings and rosin categories prepared for a future online shop.",
    strings: "Strings",
    rosinType: "Rosin",
    rosin: "Rosin",
    pirastroDesc: "Violin · Viola · Cello · Contrabass",
    thomastikDesc: "Violin · Viola · Cello · Contrabass",
    larsenDesc: "Violin · Viola · Cello",
    rosinDesc: "Brand A · Brand B · Brand C",
    sampleHeading: "Sample product layout",
    sampleText: "The same structure can later become a product list for each collection.",
    product1: "Violin String Set",
    product1Text: "Premium string selection for expressive tone.",
    product2: "Orchestral Strings",
    product2Text: "Reliable strings for daily practice and performance.",
    product3: "Soloist String Set",
    product3Text: "Balanced response with a refined classical sound.",
    product4: "Rosin Selection",
    product4Text: "Everyday rosin options for different playing styles.",
    footerText: "Demo homepage for local editing and future product expansion."
  },
  ru: {
    brandName: "МузМаг Китай",
    cart: "Корзина",
    eyebrow: "Аксессуары для скрипачей",
    heroTitle: "Выберите коллекцию",
    heroText: "Разделы струн и канифоли для будущего интернет-магазина.",
    strings: "Струны",
    rosinType: "Канифоль",
    rosin: "Канифоль",
    pirastroDesc: "Скрипка · Альт · Виолончель · Контрабас",
    thomastikDesc: "Скрипка · Альт · Виолончель · Контрабас",
    larsenDesc: "Скрипка · Альт · Виолончель",
    rosinDesc: "Brand A · Brand B · Brand C",
    sampleHeading: "Пример витрины товаров",
    sampleText: "Эту структуру позже можно превратить в список товаров для каждой коллекции.",
    product1: "Комплект струн для скрипки",
    product1Text: "Премиальные струны для выразительного звучания.",
    product2: "Оркестровые струны",
    product2Text: "Надежные струны для занятий и выступлений.",
    product3: "Сольный комплект струн",
    product3Text: "Сбалансированный отклик и классическое звучание.",
    product4: "Выбор канифоли",
    product4Text: "Канифоль для разных стилей игры.",
    footerText: "Демо главной страницы для локального редактирования и будущего расширения."
  }
};

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

categoryDropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector(".category-trigger");

  if (!trigger) {
    return;
  }

  trigger.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });

  dropdown.addEventListener("mouseenter", () => {
    trigger.setAttribute("aria-expanded", "true");
  });

  dropdown.addEventListener("mouseleave", () => {
    dropdown.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (event) => {
  categoryDropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove("is-open");
      const trigger = dropdown.querySelector(".category-trigger");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
      }
    }
  });
});

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;

  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(cartKey)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  } catch (error) {
    return;
  }
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((element) => {
    element.textContent = String(count);
  });
}

function showToast(message) {
  let toast = document.querySelector("[data-toast]");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("data-toast", "");
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function openConfirmDialog({ title, message, confirmText, onConfirm }) {
  let dialog = document.querySelector("[data-confirm-dialog]");

  if (!dialog) {
    dialog = document.createElement("div");
    dialog.className = "confirm-backdrop";
    dialog.setAttribute("data-confirm-dialog", "");
    dialog.innerHTML = `
      <div class="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <h2 id="confirm-title"></h2>
        <p data-confirm-message></p>
        <div class="confirm-actions">
          <button class="button secondary" type="button" data-confirm-cancel>Cancel</button>
          <button class="button primary" type="button" data-confirm-accept></button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  pendingCartAction = onConfirm;
  dialog.querySelector("#confirm-title").textContent = title;
  dialog.querySelector("[data-confirm-message]").textContent = message;
  dialog.querySelector("[data-confirm-accept]").textContent = confirmText;
  dialog.classList.add("is-visible");
}

function closeConfirmDialog() {
  const dialog = document.querySelector("[data-confirm-dialog]");
  if (dialog) {
    dialog.classList.remove("is-visible");
  }
  pendingCartAction = null;
}

function addToCart(productId, quantity) {
  const product = products[productId];
  if (!product) {
    return;
  }

  const cart = getCart();
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  saveCart(cart);
  updateCartCount();
}

function updateCartItemQuantity(productId, nextQuantity) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === productId);

  if (!item) {
    return;
  }

  if (nextQuantity <= 0) {
    saveCart(cart.filter((cartItem) => cartItem.id !== productId));
  } else {
    item.quantity = nextQuantity;
    saveCart(cart);
  }

  updateCartCount();
  renderCart();
}

function renderCart() {
  const itemsContainer = document.querySelector("[data-cart-items]");
  const emptyState = document.querySelector("[data-cart-empty]");
  const cartContent = document.querySelector("[data-cart-content]");
  const totalElement = document.querySelector("[data-cart-total]");

  if (!itemsContainer || !emptyState || !cartContent || !totalElement) {
    return;
  }

  const cart = getCart();
  const hasItems = cart.length > 0;

  emptyState.hidden = hasItems;
  cartContent.hidden = !hasItems;

  itemsContainer.innerHTML = cart.map((item) => {
    const subtotal = item.price * item.quantity;
    return `
      <article class="cart-item">
        <div>
          <p class="product-brand">${item.brand}</p>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
        <div class="cart-quantity" aria-label="Quantity controls for ${item.name}">
          <button class="quantity-button" type="button" aria-label="Decrease ${item.name}" data-cart-decrease="${item.id}">-</button>
          <span>${item.quantity}</span>
          <button class="quantity-button" type="button" aria-label="Increase ${item.name}" data-cart-increase="${item.id}">+</button>
        </div>
        <strong>${formatPrice(subtotal)}</strong>
        <button class="icon-button" type="button" aria-label="Remove ${item.name}" data-remove-cart-item="${item.id}">x</button>
      </article>
    `;
  }).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalElement.textContent = formatPrice(total);
}

document.addEventListener("click", (event) => {
  const languageButton = event.target.closest(".language-button");

  if (languageButton) {
    const language = languageButton.dataset.lang;
    setLanguage(language);

    try {
      localStorage.setItem("siteLanguage", language);
    } catch (error) {
      // Local file previews can disable storage in some browsers.
    }
  }

  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    const quantityInput = document.querySelector("#quantity");
    const quantity = addButton.closest(".table-wrap")
      ? 1
      : Math.max(1, Number(quantityInput?.value || 1));
    const select = document.querySelector("[data-product-select]");
    const productId = addButton.hasAttribute("data-product-select-button")
      ? select?.value
      : addButton.dataset.productId;

    if (!productId || !products[productId]) {
      return;
    }

    addToCart(productId, quantity);

    const message = document.querySelector("[data-cart-message]");
    if (message) {
      message.textContent = `Added ${quantity} to cart.`;
    }
    showToast(`${products[productId].name} added to cart`);
  }

  const increaseButton = event.target.closest("[data-cart-increase]");
  if (increaseButton) {
    const productId = increaseButton.dataset.cartIncrease;
    const item = getCart().find((cartItem) => cartItem.id === productId);
    if (item) {
      updateCartItemQuantity(productId, item.quantity + 1);
    }
  }

  const decreaseButton = event.target.closest("[data-cart-decrease]");
  if (decreaseButton) {
    const productId = decreaseButton.dataset.cartDecrease;
    const item = getCart().find((cartItem) => cartItem.id === productId);
    if (item) {
      updateCartItemQuantity(productId, item.quantity - 1);
    }
  }

  const removeButton = event.target.closest("[data-remove-cart-item]");
  if (removeButton) {
    const productId = removeButton.dataset.removeCartItem;
    const item = getCart().find((cartItem) => cartItem.id === productId);
    openConfirmDialog({
      title: "Remove item?",
      message: `Remove ${item?.name || "this item"} from your cart?`,
      confirmText: "Remove",
      onConfirm: () => {
        const updatedCart = getCart().filter((cartItem) => cartItem.id !== productId);
        saveCart(updatedCart);
        updateCartCount();
        renderCart();
      }
    });
  }

  const clearButton = event.target.closest("[data-clear-cart]");
  if (clearButton) {
    openConfirmDialog({
      title: "Clear cart?",
      message: "This will remove all items from your cart.",
      confirmText: "Clear cart",
      onConfirm: () => {
        saveCart([]);
        updateCartCount();
        renderCart();
      }
    });
  }

  if (event.target.closest("[data-confirm-cancel]")) {
    closeConfirmDialog();
  }

  if (event.target.closest("[data-confirm-accept]")) {
    if (pendingCartAction) {
      pendingCartAction();
    }
    closeConfirmDialog();
  }

  const dialog = event.target.closest("[data-confirm-dialog]");
  if (dialog && event.target === dialog) {
    closeConfirmDialog();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeConfirmDialog();
  }
});

document.querySelectorAll("[data-product-select]").forEach((select) => {
  const priceElement = document.querySelector("[data-selected-price]");

  select.addEventListener("change", () => {
    const product = products[select.value];
    if (product && priceElement) {
      priceElement.textContent = formatPrice(product.price);
    }
  });
});

let savedLanguage = null;
try {
  savedLanguage = localStorage.getItem("siteLanguage");
} catch (error) {
  savedLanguage = null;
}

if (savedLanguage) {
  setLanguage(savedLanguage);
}

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    if (mainNav && menuToggle && mainNav.classList.contains("is-open")) {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

updateCartCount();
renderCart();
