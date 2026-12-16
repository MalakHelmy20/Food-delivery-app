// =========================================================
// FIT THE PAGE TO THE SCREEN
// The page is built at the Figma size (1280px wide).
// On a wider or smaller screen we zoom the whole page so it
// always fills the browser width, keeping the same design.
// =========================================================

function fitPage() {
  var screenWidth = document.documentElement.clientWidth;   // browser width without the scrollbar
  document.body.style.zoom = screenWidth / 1280;
}

fitPage();                                     // when the page opens
window.addEventListener("resize", fitPage);    // when the window size changes
