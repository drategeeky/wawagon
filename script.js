(() => {
  const translations = {
    en: {
      page_title: "Wawagon",
      menu_open: "Open menu",
      menu_close: "Close menu",
      lang_choose: "Choose language",
      nav_description: "About",
      nav_download: "Download",
      headline: "You don’t need to catch a train to meet someone special.",
      description:
        "Wawagon is the dating app designed for real connections, without the awkward rush. Discover people around you, spark genuine conversations, and let the right encounter happen naturally — right from your phone.",
      scroll_label: "Get the app",
      download_title: "Available on iOS & Android",
      download_subtitle: "Download Wawagon for free and meet someone special today.",
      appstore_sub: "Download on the",
      appstore_name: "App Store",
      googleplay_sub: "Get it on",
      googleplay_name: "Google Play",
      toast_appstore: "App Store link coming soon.",
      toast_googleplay: "Google Play link coming soon."
    },
    fr: {
      page_title: "Wawagon",
      menu_open: "Ouvrir le menu",
      menu_close: "Fermer le menu",
      lang_choose: "Choisir la langue",
      nav_description: "À propos",
      nav_download: "Télécharger",
      headline: "Pas besoin de prendre le train pour faire une belle rencontre.",
      description:
        "Wawagon est l'application de rencontre pensée pour des connexions sincères, sans précipitation. Découvrez des personnes près de chez vous, engagez des conversations authentiques et laissez la bonne rencontre opérer naturellement.",
      scroll_label: "Télécharger l'application",
      download_title: "Disponible sur iOS et Android",
      download_subtitle: "Téléchargez Wawagon gratuitement et faites une belle rencontre dès aujourd'hui.",
      appstore_sub: "Télécharger dans",
      appstore_name: "l'App Store",
      googleplay_sub: "Disponible sur",
      googleplay_name: "Google Play",
      toast_appstore: "Lien App Store bientôt disponible.",
      toast_googleplay: "Lien Google Play bientôt disponible."
    }
  };

  const STORAGE_KEY = "wawagon_lang";
  let currentLang = "en";

  const banner = document.querySelector(".banner");
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const navDrawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerLinks = document.querySelectorAll(".drawer__link");
  const langDropdown = document.getElementById("langDropdown");
  const langTrigger = document.getElementById("langTrigger");
  const langMenu = document.getElementById("langMenu");
  const langCurrentFlag = document.getElementById("langCurrentFlag");
  const langCurrentCode = document.getElementById("langCurrentCode");
  const langOptions = document.querySelectorAll(".lang-dropdown__option");
  const storeButtons = document.querySelectorAll(".store-btn");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  const flagMarkup = {
    fr: `<svg class="flag-icon" viewBox="0 0 3 2" aria-hidden="true">
      <rect width="1" height="2" x="0" fill="#002654" />
      <rect width="1" height="2" x="1" fill="#FFFFFF" />
      <rect width="1" height="2" x="2" fill="#CE1126" />
    </svg>`,
    en: `<svg class="flag-icon" viewBox="0 0 60 40" aria-hidden="true">
      <clipPath id="uk-clip-trigger">
        <rect width="60" height="40" />
      </clipPath>
      <g clip-path="url(#uk-clip-trigger)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" stroke-width="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4" />
        <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" stroke-width="13" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="7.5" />
      </g>
    </svg>`
  };

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Language Switching (FR / EN)
     ------------------------------------------------------------------------ */
  function detectBrowserLanguage() {
    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || ""];
    const primary = String(candidates[0] || "").toLowerCase();
    return primary.startsWith("fr") ? "fr" : "en";
  }

  function applyLanguage(lang, { persist = false } = {}) {
    const safeLang = translations[lang] ? lang : "en";
    currentLang = safeLang;
    const dict = translations[safeLang];

    document.documentElement.lang = safeLang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    if (menuToggle) {
      const isOpen = navDrawer && navDrawer.classList.contains("is-open");
      menuToggle.setAttribute("aria-label", isOpen ? dict.menu_close : dict.menu_open);
    }
    if (menuClose) {
      menuClose.setAttribute("aria-label", dict.menu_close);
    }

    if (langTrigger) {
      langTrigger.setAttribute("aria-label", dict.lang_choose);
    }
    if (langCurrentFlag) {
      langCurrentFlag.innerHTML = flagMarkup[safeLang];
    }
    if (langCurrentCode) {
      langCurrentCode.textContent = safeLang.toUpperCase();
    }

    langOptions.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch {
        // Ignore storage access restrictions (e.g. private file:// contexts)
      }
    }
  }

  function openLangMenu() {
    if (!langMenu || !langTrigger) return;
    langMenu.hidden = false;
    requestAnimationFrame(() => {
      langMenu.classList.add("is-open");
    });
    langTrigger.setAttribute("aria-expanded", "true");
  }

  function closeLangMenu() {
    if (!langMenu || !langTrigger) return;
    langMenu.classList.remove("is-open");
    langTrigger.setAttribute("aria-expanded", "false");
    window.setTimeout(() => {
      if (!langMenu.classList.contains("is-open")) {
        langMenu.hidden = true;
      }
    }, 180);
  }

  function initLanguage() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }

    if (saved && translations[saved]) {
      applyLanguage(saved);
    } else {
      applyLanguage(detectBrowserLanguage());
    }
  }

  if (langTrigger) {
    langTrigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = langMenu && langMenu.classList.contains("is-open");
      if (isOpen) {
        closeLangMenu();
      } else {
        openLangMenu();
      }
    });
  }

  langOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang) {
        applyLanguage(targetLang, { persist: true });
      }
      closeLangMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (
      langDropdown &&
      langMenu &&
      langMenu.classList.contains("is-open") &&
      !langDropdown.contains(event.target)
    ) {
      closeLangMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Hamburger Drawer Navigation
     ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!navDrawer || !drawerBackdrop || !menuToggle) return;
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add("is-visible");
      navDrawer.classList.add("is-open");
    });
    navDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", translations[currentLang].menu_close);
    document.body.classList.add("drawer-open");
  }

  function closeDrawer() {
    if (!navDrawer || !drawerBackdrop || !menuToggle) return;
    navDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-visible");
    navDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", translations[currentLang].menu_open);
    document.body.classList.remove("drawer-open");

    window.setTimeout(() => {
      if (!navDrawer.classList.contains("is-open")) {
        drawerBackdrop.hidden = true;
      }
    }, 280);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navDrawer && navDrawer.classList.contains("is-open");
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (menuClose) {
    menuClose.addEventListener("click", closeDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", closeDrawer);
  }

  drawerLinks.forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (navDrawer && navDrawer.classList.contains("is-open")) {
        closeDrawer();
        if (menuToggle) menuToggle.focus();
      }
      if (langMenu && langMenu.classList.contains("is-open")) {
        closeLangMenu();
        if (langTrigger) langTrigger.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Banner Elevation on Scroll
     ------------------------------------------------------------------------ */
  function handleScroll() {
    if (!banner) return;
    banner.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     Store Buttons Placeholder Feedback
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => {
        if (!toast.classList.contains("is-visible")) {
          toast.hidden = true;
        }
      }, 260);
    }, 2600);
  }

  storeButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const href = btn.getAttribute("href") || "";
      if (href.startsWith("#")) {
        event.preventDefault();
        const store = btn.getAttribute("data-store");
        const key = store === "appstore" ? "toast_appstore" : "toast_googleplay";
        showToast(translations[currentLang][key]);
      }
    });
  });

  initLanguage();
})();
