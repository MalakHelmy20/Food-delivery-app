// =========================================================
// LIGHT / DARK SWITCH
// The round button adds or removes the class "dark" on <html>,
// and remembers the choice in the browser, so the next page you
// open is already dark.
// Every page has a three-line script in <head> that reads the
// same value before the page draws, so there is no white flash.
// All the dark colours are in css/style.css under  html.dark { ... }
// =========================================================

var themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {
  var isDark = document.documentElement.classList.toggle("dark");

  try {
    localStorage.setItem("kebda-theme", isDark ? "dark" : "light");
  } catch (e) {}
});
