const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const rosinCategory = document.querySelector(".rosin-category");
const rosinTrigger = document.querySelector(".rosin-trigger");
const languageButtons = document.querySelectorAll(".language-button");

const translations = {
  en: {
    cart: "Cart",
    eyebrow: "Selected accessories for violin players",
    heroTitle: "Choose a collection",
    heroText: "Browse premium violin strings and rosin categories prepared for a future online shop.",
    strings: "Strings",
    rosinType: "Rosin",
    rosin: "Rosin",
    pirastroDesc: "Strings and accessories",
    thomastikDesc: "Orchestral strings",
    larsenDesc: "Violin string sets",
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
    cart: "Корзина",
    eyebrow: "Аксессуары для скрипачей",
    heroTitle: "Выберите коллекцию",
    heroText: "Разделы струн и канифоли для будущего интернет-магазина.",
    strings: "Струны",
    rosinType: "Канифоль",
    rosin: "Канифоль",
    pirastroDesc: "Струны и аксессуары",
    thomastikDesc: "Оркестровые струны",
    larsenDesc: "Комплекты струн для скрипки",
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

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

if (rosinTrigger && rosinCategory) {
  rosinTrigger.addEventListener("click", () => {
    const isOpen = rosinCategory.classList.toggle("is-open");
    rosinTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  rosinCategory.addEventListener("mouseenter", () => {
    rosinTrigger.setAttribute("aria-expanded", "true");
  });

  rosinCategory.addEventListener("mouseleave", () => {
    rosinCategory.classList.remove("is-open");
    rosinTrigger.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (event) => {
    if (!rosinCategory.contains(event.target)) {
      rosinCategory.classList.remove("is-open");
      rosinTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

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
    if (mainNav.classList.contains("is-open")) {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});
