// Apply before rendering to avoid flashing the wrong theme on reload.
(() => {
  const key = "color-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const valid = (value) => ["light", "dark"].includes(value) ? value : "system";
  let preference = "system";
  let toggle;
  try { preference = valid(localStorage.getItem(key)); } catch { /* Storage may be unavailable. */ }
  function applyTheme() {
    const theme = preference === "system" ? (system.matches ? "dark" : "light") : preference;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#19232B" : "#f7f8f9";
    if (toggle) {
      toggle.setAttribute("aria-checked", String(theme === "dark"));
      toggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    }
  }
  applyTheme();
  system.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, preference);
      } catch { /* The selection still works for the current visit. */ }
      applyTheme();
    });
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) {
        preference = valid(event.newValue);
        applyTheme();
      }
    });
  });
})();
