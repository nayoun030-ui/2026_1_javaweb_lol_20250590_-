(() => {
  const THEME_STORAGE_KEY = "lol-theme";
  const DARK_THEME = "dark";
  const LIGHT_THEME = "light";

  let currentTheme = DARK_THEME;

  const getStoredTheme = () => {
    try {
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)
        || localStorage.getItem("theme");
      return storedTheme === LIGHT_THEME || storedTheme === DARK_THEME ? storedTheme : null;
    } catch {
      return null;
    }
  };

  const storeTheme = (theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  };

  const getInitialTheme = () => {
    const storedTheme = getStoredTheme();

    if (storedTheme) {
      return storedTheme;
    }

    if (document.body?.classList.contains("theme-light")) {
      return LIGHT_THEME;
    }

    return DARK_THEME;
  };

  const updateNavbarTheme = (theme) => {
    const isLight = theme === LIGHT_THEME;

    document.querySelectorAll(".navbar").forEach((navbar) => {
      if (navbar.classList.contains("navbar-dark") || navbar.classList.contains("navbar-light")) {
        navbar.classList.toggle("navbar-dark", !isLight);
        navbar.classList.toggle("navbar-light", isLight);
      }

      if (navbar.classList.contains("bg-dark") || navbar.classList.contains("bg-light")) {
        navbar.classList.toggle("bg-dark", !isLight);
        navbar.classList.toggle("bg-light", isLight);
      }

      navbar.setAttribute("data-bs-theme", theme);
    });
  };

  const getThemeToggleButton = () => {
    const existingButton = document.querySelector("#themeToggleBtn");

    if (existingButton) {
      return existingButton;
    }

    const headerActions = document.querySelector(".header-actions");

    if (!headerActions) {
      return null;
    }

    const button = document.createElement("button");
    button.id = "themeToggleBtn";
    button.className = "theme-toggle-btn";
    headerActions.prepend(button);
    return button;
  };

  const updateToggleButton = (theme) => {
    const themeToggleBtn = getThemeToggleButton();

    if (!themeToggleBtn) {
      return;
    }

    const isLight = theme === LIGHT_THEME;
    const nextThemeLabel = isLight ? "다크 모드" : "라이트 모드";

    themeToggleBtn.dataset.theme = theme;
    themeToggleBtn.setAttribute("aria-pressed", String(!isLight));
    themeToggleBtn.setAttribute("aria-label", `${nextThemeLabel}로 전환`);

    if (themeToggleBtn.dataset.keepText === "true") {
      return;
    }

    themeToggleBtn.textContent = nextThemeLabel;
  };

  const applyTheme = (theme, { persist = false } = {}) => {
    const nextTheme = theme === LIGHT_THEME ? LIGHT_THEME : DARK_THEME;
    const isLight = nextTheme === LIGHT_THEME;

    currentTheme = nextTheme;
    document.documentElement.dataset.theme = nextTheme;

    if (!document.body) {
      return nextTheme;
    }

    document.body.classList.toggle("theme-light", isLight);
    document.body.classList.toggle("theme-dark", !isLight);
    document.body.dataset.theme = nextTheme;

    updateNavbarTheme(nextTheme);
    updateToggleButton(nextTheme);

    if (persist) {
      storeTheme(nextTheme);
    }

    return nextTheme;
  };

  window.toggleTheme = () => {
    const nextTheme = currentTheme === LIGHT_THEME ? DARK_THEME : LIGHT_THEME;
    return applyTheme(nextTheme, { persist: true });
  };

  const initThemeToggle = () => {
    applyTheme(getInitialTheme());

    const themeToggleBtn = getThemeToggleButton();

    if (!themeToggleBtn || themeToggleBtn.dataset.themeToggleReady === "true") {
      return;
    }

    themeToggleBtn.dataset.themeToggleReady = "true";
    themeToggleBtn.setAttribute("type", "button");
    themeToggleBtn.addEventListener("click", window.toggleTheme);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle, { once: true });
    return;
  }

  initThemeToggle();
})();
