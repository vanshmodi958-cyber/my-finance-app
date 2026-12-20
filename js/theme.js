// Applies the saved theme. Load this in the <head> of every page.

function applyTheme(choice) {
  var theme = choice;
  if (choice === "system") {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.setAttribute("data-theme", theme);
}

function getSavedTheme() {
  try { return localStorage.getItem("theme") || "dark"; } catch (e) { return "dark"; }
}

function saveTheme(choice) {
  try { localStorage.setItem("theme", choice); } catch (e) {}
  applyTheme(choice);
}

// Runs immediately, so the page never flashes the wrong colours
applyTheme(getSavedTheme());