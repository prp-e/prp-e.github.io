(() => {
  const key = "dorian-glitch-appearance";
  const modes = new Set(["light", "dark", "dim"]);
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preferred;

  try {
    preferred = localStorage.getItem(key);
  } catch {
