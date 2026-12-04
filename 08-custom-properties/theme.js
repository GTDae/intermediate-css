// The buttons only set one attribute on <html>. CSS does the rest.
const root = document.documentElement;
const buttons = document.querySelectorAll("button[data-theme]");
const current = document.querySelector("#current");
const STORAGE_KEY = "intermediate-css-theme";

function setTheme(theme) {
  root.dataset.theme = theme;
  current.textContent = theme === "auto" ? "following your system" : theme;
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
  });
  localStorage.setItem(STORAGE_KEY, theme);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.theme));
});

const allowed = ["dark", "light", "auto"];
const saved = localStorage.getItem(STORAGE_KEY);
setTheme(allowed.includes(saved) ? saved : "dark");
