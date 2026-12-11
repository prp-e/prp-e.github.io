(() => {
  const key = "dorian-glitch-appearance";
  const modes = ["light", "dark", "lights-out"];
  const labels = ["Light", "Dark", "Lights Out"];
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preferred;

  try {
    preferred = localStorage.getItem(key);
  } catch {
    // The site can still follow the system when storage is unavailable.
  }

  if (preferred === "dim") preferred = "lights-out";
  if (!modes.includes(preferred)) preferred = null;

  function applyTheme() {
    const mode = preferred || (system.matches ? "dark" : "light");
    document.documentElement.dataset.appearance = mode;
    return mode;
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector(".appearance[data-appearance]");
    if (!control) return;

    const slider = control.querySelector('input[type="range"]');
    const reset = control.querySelector("[data-appearance-system]");

    function refresh() {
      const mode = applyTheme();
      const position = modes.indexOf(mode);
      slider.value = position;
      slider.setAttribute("aria-valuetext", labels[position]);
      control.style.setProperty("--appearance-position", position);
      reset.hidden = !preferred;
    }

    function choose(mode) {
      preferred = mode;
      try {
        if (mode) localStorage.setItem(key, mode);
        else localStorage.removeItem(key);
      } catch {
        // Keep the manual choice for this page when storage is unavailable.
      }
      refresh();
    }

    slider.addEventListener("input", () => choose(modes[slider.valueAsNumber]));
    slider.addEventListener("click", () => { if (!preferred) choose(modes[slider.valueAsNumber]); });
    reset.addEventListener("click", () => {
      choose(null);
      slider.focus();
    });
    system.addEventListener("change", refresh);
    refresh();
    control.hidden = false;
  });
})();
