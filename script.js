(() => {
  const translations = {
    en: {
      page_title: "Wawagon",
      menu_open: "Open menu",
      menu_close: "Close menu",
      lang_choose: "Choose language",
      nav_description: "About",
      nav_how: "How it works",
      nav_download: "Download",
      headline: "You don’t need to catch a train to meet someone special.",
      description:
        "Meeting your soulmate on a train is a timeless cliché for a reason. It isn’t random luck, it’s the setup: a spirit of adventure, overlapping paths, and a ticking clock before your stop. By recreating those exact ingredients, Wawagon brings that train-encounter magic to your everyday life. No ticket required.",
      scroll_label: "Get the app",
      how_title: "How it works?",
      step1_title: "Set your destination",
      step1_text:
        "Every new search starts with a goal: pick what you’re looking for in the moment. After all, you wouldn’t hop on a train without a destination in mind, right?",
      step2_title: "Cross paths nearby",
      step2_text:
        "Our algorithm finds people nearby whose goal aligns closest with yours. Check out their profile, feel their vibe, and if the like is mutual, it’s a match!",
      board_departures: "DEPARTURES",
      board_arrivals: "ARRIVALS",
      step3_title: "Enjoy the ride",
      step3_text:
        "Each match comes with its own window of time, shaped around your goals. Before time is up, take a moment to chat and plan to meet along the way, after all, every train ride has its stop.",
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
      nav_how: "Comment ça marche",
      nav_download: "Télécharger",
      headline: "Pas besoin de prendre le train pour faire une belle rencontre.",
      description:
        "Rencontrer son âme sœur dans un train est un cliché intemporel, et pour une bonne raison. Ce n’est pas un hasard, c’est le contexte : un esprit d’aventure, des chemins qui se croisent et le compte à rebours avant votre arrêt. En recréant ces ingrédients, Wawagon apporte la magie d’une rencontre en train dans votre quotidien. Sans billet nécessaire.",
      scroll_label: "Télécharger l'application",
      how_title: "Comment ça marche ?",
      step1_title: "Choisissez votre destination",
      step1_text:
        "Chaque nouvelle recherche commence par un objectif : choisissez ce dont vous avez envie sur le moment. Après tout, on ne monte pas dans un train sans destination en tête, non ?",
      step2_title: "Croisez les bons chemins",
      step2_text:
        "Notre algorithme repère autour de vous les personnes dont l’objectif se rapproche le plus du vôtre. Découvrez leur profil, ressentez leur vibe, et si le like est réciproque, c’est un match !",
      board_departures: "DÉPARTS",
      board_arrivals: "ARRIVÉES",
      step3_title: "Profitez du trajet",
      step3_text:
        "Chaque match s’accompagne d’un temps pensé selon vos objectifs. Avant la fin du temps, prenez un moment pour discuter et organiser votre rencontre en chemin, après tout, chaque trajet a son arrêt.",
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

  const STORAGE_KEY = "wawagon_user_lang";
  const LEGACY_STORAGE_KEY = "wawagon_lang";
  let currentLang = "en";

  const banner = document.querySelector(".banner");
  const logoLink = document.querySelector(".banner__logo-link");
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
  const trainBar = document.querySelector(".train-bar");
  const trainTrack = document.getElementById("trainTrack");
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
      localStorage.removeItem(LEGACY_STORAGE_KEY);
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
     Banner Elevation & Scroll-Driven Wagon Train
     ------------------------------------------------------------------------ */
  let trainTotalWidth = 0;
  let trainRafId = null;

  function buildTrain() {
    if (!trainTrack) return;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const isMobile = vw <= 600;
    const wagonW = isMobile ? 48 : 62;
    const junctionW = isMobile ? 10 : 14;
    const unitW = wagonW + junctionW;
    const count = Math.ceil(vw / unitW) + 2;

    trainTotalWidth = count * wagonW + (count - 1) * junctionW;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      if (i > 0) {
        const junction = document.createElement("span");
        junction.className = "train-junction";
        fragment.appendChild(junction);
      }
      const wagon = document.createElement("img");
      wagon.src = "assets/logo-wagon-red.png";
      wagon.alt = "";
      wagon.className = "train-wagon";
      wagon.width = 240;
      wagon.height = 173;
      wagon.decoding = "async";
      fragment.appendChild(wagon);
    }

    trainTrack.textContent = "";
    trainTrack.appendChild(fragment);
    updateTrainPosition();
  }

  function updateTrainPosition() {
    if (!trainTrack || trainTotalWidth === 0) return;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const progress =
      maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

    // At scroll 0 (top): no wagon is shown yet (train sits just off the left edge).
    // As the user scrolls down: train enters smoothly from left to right until
    // filling the full viewport width with connected wagons at the bottom.
    const visibleRightEdge = progress * vw;
    const translateX = visibleRightEdge - trainTotalWidth;
    trainTrack.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;

    if (trainBar) {
      trainBar.style.opacity = String(Math.min(1, progress * 14));
    }
  }

  function handleScroll() {
    if (banner) {
      banner.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    if (trainRafId === null) {
      trainRafId = window.requestAnimationFrame(() => {
        trainRafId = null;
        updateTrainPosition();
      });
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", buildTrain);
  buildTrain();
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

  /* Smooth-scroll internal section links without leaving #hash in the URL */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    if (link.classList.contains("store-btn")) return;
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      if (window.location.protocol !== "file:" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

  if (logoLink) {
    logoLink.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.protocol !== "file:") {
        window.history.replaceState(null, "", "/");
      }
    });
  }

  function forceScrollTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (banner) {
      banner.classList.remove("is-scrolled");
    }
    updateTrainPosition();
  }

  function resetToTopIfNoHash() {
    if (!window.location.hash) {
      forceScrollTop();
      requestAnimationFrame(forceScrollTop);
    }
  }

  window.addEventListener("beforeunload", () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });

  window.addEventListener("load", resetToTopIfNoHash);
  window.addEventListener("pageshow", resetToTopIfNoHash);
  resetToTopIfNoHash();

  initLanguage();
})();
