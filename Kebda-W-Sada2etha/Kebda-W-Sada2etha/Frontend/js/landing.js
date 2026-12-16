// =========================================================
// LANDING PAGE - the 2 things that move on the page
//   1. Reviews: the arrows and dots slide the cards
//   2. Delivery areas: click a side picture to change the area
// (The FAQ needs no JavaScript: it uses <details> in index.html)
// =========================================================


async function loadMenuCategories() {
  const row = document.getElementById('menu');
  try {
    const categories = await apiRequest('/categories');
    const cards = categories.map((category) => {
      const card = document.createElement('a');
      card.className = 'cat';
      card.href = category.page;
      const count = category.count + (category.count === 1 ? ' dish' : ' dishes');
      card.setAttribute('aria-label', category.name + ', ' + count);
      card.title = count;

      const image = document.createElement('img');
      image.src = category.image;
      image.alt = '';
      const label = document.createElement('span');
      label.textContent = category.name;
      card.append(image, label);
      return card;
    });
    row.replaceChildren(...cards);
  } catch (error) {
    row.querySelector('[role="status"]').textContent = 'Could not load the menu. Please reload the page.';
  }
}

loadMenuCategories();

// ---------- 1. Reviews slider ----------
var track = document.getElementById("track");
var dots = document.querySelectorAll("#dots button");
var cardStep = 542 + 36;   // one card (542px) + the gap between cards (36px), from Figma
var current = 2;           // Figma shows the 3rd dot active

function showReview(n) {
  // stay between the first and the last dot
  if (n < 0) n = dots.length - 1;
  if (n > dots.length - 1) n = 0;
  current = n;

  track.style.transform = "translateX(-" + (current * cardStep) + "px)";

  for (var d = 0; d < dots.length; d++) {
    dots[d].classList.remove("active");
  }
  dots[current].classList.add("active");
}

document.querySelector(".arrow.prev").addEventListener("click", function () { showReview(current - 1); });
document.querySelector(".arrow.next").addEventListener("click", function () { showReview(current + 1); });

for (var k = 0; k < dots.length; k++) {
  dots[k].addEventListener("click", function () {
    // find which dot was clicked
    for (var x = 0; x < dots.length; x++) {
      if (dots[x] === this) showReview(x);
    }
  });
}

// show the starting card without the slide animation
track.style.transition = "none";
showReview(current);
setTimeout(function () { track.style.transition = ""; }, 50);


// ---------- 2. Delivery areas ----------
// To add an area: add one line here and put its picture in the images folder.
var areas = [
  { name: "Bahary",   img: "images/area-bahary.jpg",   hoods: "Anfoushi · Ras El Tin<br>Gomrok · Bahary" },
  { name: "Downtown", img: "images/area-downtown.jpg", hoods: "Moharram Bek · Raml<br>Mansheya · Kom Dikka" },
  { name: "Stanley",  img: "images/area-stanley.jpg",  hoods: "Sidi Gaber · Sporting<br>Roushdy · Smouha" },
  { name: "Montaza",  img: "images/area-montaza.jpg",  hoods: "Miami · Sidi Bishr<br>Asafra · Mandara" }
];
var areaIndex = 0;   // Bahary is shown first

function showArea(n) {
  var count = areas.length;
  areaIndex = (n + count) % count;                  // wrap around: after the last comes the first
  var before = (areaIndex - 1 + count) % count;
  var after = (areaIndex + 1) % count;

  document.getElementById("areaMain").src = areas[areaIndex].img;
  document.getElementById("areaLeft").src = areas[before].img;
  document.getElementById("areaRight").src = areas[after].img;
  document.getElementById("areaName").textContent = areas[areaIndex].name;
  document.getElementById("areaFind").innerHTML = areas[areaIndex].hoods;
}

document.getElementById("areaLeft").addEventListener("click", function () { showArea(areaIndex - 1); });
document.getElementById("areaRight").addEventListener("click", function () { showArea(areaIndex + 1); });


// ---------- 3. Swipe left / right ----------
// Two-finger swipe on the laptop touchpad (or a finger on a phone)
// moves the reviews and the delivery areas, like the arrows do.
function onSwipe(element, goBack, goNext) {
  var busy = false;    // one swipe = one move
  var timer;

  // touchpad: the browser sends "wheel" events with a sideways amount (deltaX)
  element.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // up/down: let the page scroll normally
    e.preventDefault();                                       // stop the browser going back a page

    clearTimeout(timer);
    timer = setTimeout(function () { busy = false; }, 250);  // the swipe is over when the events stop
    if (busy || Math.abs(e.deltaX) < 10) return;
    busy = true;

    if (e.deltaX > 0) goNext();   // fingers moved to the left
    else goBack();                // fingers moved to the right
  }, { passive: false });

  // phone / touch screen
  var startX = 0;
  element.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; });
  element.addEventListener("touchend", function (e) {
    var moved = e.changedTouches[0].clientX - startX;
    if (moved < -50) goNext();
    if (moved > 50) goBack();
  });
}

onSwipe(document.querySelector(".testimonials"),
  function () { showReview(current - 1); },
  function () { showReview(current + 1); });

onSwipe(document.querySelector(".areas"),
  function () { showArea(areaIndex - 1); },
  function () { showArea(areaIndex + 1); });
