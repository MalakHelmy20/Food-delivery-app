// =========================================================
// CHRISTMAS VIBES — one line to add, one line to remove
// Add this to any page, just before </body>:
//     <script src="js/christmas.js"></script>
// Delete that line and the page is exactly as it was.
// It never runs on index.html, and adding ?xmas=0 to the
// address shows the page with no decorations at all.
// =========================================================

(function () {
  // ---- 1. the landing page is never touched ----
  var page = window.location.pathname.split("/").pop() || "index.html";
  if (page === "" || page === "index.html") return;

  // ---- 2. a switch in the address, handy for screenshots ----
  if (/[?&]xmas=0\b/.test(window.location.search)) return;

  var script = document.currentScript;
  var cssHref = script
    ? script.src.replace(/js\/christmas\.js.*$/, "css/christmas.css")
    : "css/christmas.css";

  // ---- 3. the stylesheet ----
  if (!document.querySelector("link[data-xmas]")) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = cssHref;
    link.setAttribute("data-xmas", "on");
    document.head.appendChild(link);
  }

  var TREE =
    '<svg viewBox="0 0 54 66" width="100%" height="100%" fill="none">' +
    '<path d="M27 2 L38 18 H33 L42 32 H36 L46 48 H8 L18 32 H12 L21 18 H16 Z" fill="#1F6B3B"/>' +
    '<path d="M27 2 L32 10 H22 Z" fill="#2E8B4F"/>' +
    '<rect x="24" y="48" width="6" height="9" rx="1.5" fill="#7A4B22"/>' +
    '<circle cx="27" cy="6" r="2.4" fill="#E8B23A"/>' +
    '<circle cx="20" cy="26" r="1.7" fill="#E8B23A"/>' +
    '<circle cx="34" cy="22" r="1.7" fill="#C0392B"/>' +
    '<circle cx="24" cy="40" r="1.7" fill="#E8B23A"/>' +
    '<circle cx="33" cy="42" r="1.7" fill="#C0392B"/>' +
    "</svg>";

  var HAT =
    '<svg viewBox="0 0 30 26" width="100%" height="100%" fill="none">' +
    '<path d="M3 18 C6 9 12 2 20 3 C23 3.2 23 6 21 7 C17 10 13 14 11 19 Z" fill="#C0392B"/>' +
    '<path d="M3 18 C6 9 12 2 20 3" stroke="#A32B1F" stroke-width="1.2" fill="none" opacity=".7"/>' +
    '<rect x="1" y="16.5" width="11.5" height="5.2" rx="2.6" fill="#FFFFFF"/>' +
    '<circle cx="21" cy="4.5" r="3.4" fill="#FFFFFF"/>' +
    "</svg>";

  // The garland is drawn in code so it fits any screen width:
  // a drooping branch, needles all along it, glowing bulbs and a bow.
  function buildGarland() {
    var W = Math.max(document.documentElement.clientWidth || 0, 640);
    var H = 48;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" preserveAspectRatio="none">';

    // the branch: a shallow wave across the top
    var branchY = function (x) { return 15 + 4.5 * Math.sin(x / 95); };
    var d = "M-10 " + branchY(0).toFixed(1);
    for (var x0 = 0; x0 <= W; x0 += 12) {
      d += " L" + x0 + " " + branchY(x0).toFixed(1);
    }
    out += '<path d="' + d + '" stroke="#14492A" stroke-width="4" fill="none" stroke-linecap="round"/>';

    // needles: a fan of short strokes at every point along the branch
    var greens = ["#1F6B3B", "#2E8B4F", "#17512C", "#3C9A5F", "#12432A"];
    for (var x = -6; x <= W + 6; x += 3.2) {
      var by = branchY(x);
      for (var k = 0; k < 3; k++) {
        var ang = (-72 + Math.random() * 144) * Math.PI / 180;
        var len = 7 + Math.random() * 9;
        var sx = x + (Math.random() * 3 - 1.5);
        var sy = by + (Math.random() * 5 - 1);
        var ex = sx + Math.sin(ang) * len;
        var ey = sy + Math.cos(ang) * len * 0.85;
        out += '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) +
               '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) +
               '" stroke="' + greens[Math.floor(Math.random() * greens.length)] +
               '" stroke-width="' + (1.2 + Math.random() * 1.2).toFixed(2) +
               '" stroke-linecap="round" opacity="' + (0.7 + Math.random() * 0.3).toFixed(2) + '"/>';
      }
    }

    // a few longer tips hanging below, so the edge is not a straight line
    for (var t = 0; t < W / 14; t++) {
      var tx = Math.random() * W;
      var ty = branchY(tx) + 4;
      var tl = 12 + Math.random() * 14;
      var ta = (Math.random() * 50 - 25) * Math.PI / 180;
      out += '<line x1="' + tx.toFixed(1) + '" y1="' + ty.toFixed(1) +
             '" x2="' + (tx + Math.sin(ta) * tl).toFixed(1) + '" y2="' + (ty + tl).toFixed(1) +
             '" stroke="' + greens[t % greens.length] + '" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>';
    }

    // bulbs on the branch
    var bulbColours = ["#FFD98A", "#FF7A6B", "#8AE0A0", "#FFE9B0"];
    var count = Math.max(6, Math.round(W / 90));
    for (var b = 0; b <= count; b++) {
      var bx = (W / count) * b;
      var by = branchY(bx) + 10;
      var col = bulbColours[b % bulbColours.length];
      out += '<line x1="' + bx.toFixed(1) + '" y1="' + branchY(bx).toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + (by - 3).toFixed(1) + '" stroke="#14492A" stroke-width="1.2"/>';
      out += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="9" fill="' + col + '" opacity=".28"/>';
      out += '<ellipse cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" rx="3.4" ry="4.6" fill="' + col + '"/>';
      out += '<circle cx="' + (bx - 1).toFixed(1) + '" cy="' + (by - 1.4).toFixed(1) + '" r="1.1" fill="#FFFFFF" opacity=".8"/>';
    }

    // the bow in the middle
    var bowW = 58, bowH = 40;
    out += '<g transform="translate(' + (W / 2 - bowW / 2) + ' 2) scale(' + (bowW / 46) + ',' + (bowH / 32) + ')">';
    out += '<path d="M23 12 C16 3 4 3 3 9 C2 15 13 17 23 16 Z" fill="#C0392B"/>';
    out += '<path d="M23 12 C30 3 42 3 43 9 C44 15 33 17 23 16 Z" fill="#A32B1F"/>';
    out += '<path d="M23 13 C20 20 17 25 13 31 L18 31 C20 26 22 20 23 17 Z" fill="#C0392B"/>';
    out += '<path d="M23 13 C26 20 29 25 33 31 L28 31 C26 26 24 20 23 17 Z" fill="#A32B1F"/>';
    out += '<ellipse cx="23" cy="13" rx="3.4" ry="4.2" fill="#8E2419"/>';
    out += '</g>';

    out += "</svg>";
    return out;
  }

  function start() {
    // ---- 4. the snow ----
    if (!document.querySelector(".xmas-snow")) {
      var snow = document.createElement("div");
      snow.className = "xmas-snow";
      snow.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 42; i++) {
        var flake = document.createElement("span");
        var size = 2 + Math.random() * 4;
        flake.style.left = (Math.random() * 100) + "vw";
        flake.style.width = size.toFixed(1) + "px";
        flake.style.height = size.toFixed(1) + "px";
        flake.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
        flake.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + "s";
        flake.style.animationDelay = (-Math.random() * 12).toFixed(1) + "s";
        flake.style.setProperty("--drift", (Math.random() * 80 - 40).toFixed(0) + "px");
        snow.appendChild(flake);
      }
      document.body.appendChild(snow);
    }

    var logo = document.getElementById("logo");

    // ---- 5. the little tree next to the logo ----
    if (logo && logo.parentNode && !document.querySelector(".xmas-tree")) {
      var tree = document.createElement("div");
      tree.className = "xmas-tree";
      tree.setAttribute("aria-hidden", "true");
      tree.innerHTML = TREE;
      logo.parentNode.insertBefore(tree, logo.nextSibling);
    }

    // ---- 6. santa's hat on the logo ----
    if (logo && !logo.querySelector(".xmas-hat")) {
      var hat = document.createElement("span");
      hat.className = "xmas-hat";
      hat.setAttribute("aria-hidden", "true");
      hat.innerHTML = HAT;
      logo.appendChild(hat);
    }

    // ---- 7. the garland: pine branches, lights and a bow, under the dark bar ----
    var header = document.getElementById("header");
    if (header && !document.querySelector(".xmas-swag")) {
      var swag = document.createElement("div");
      swag.className = "xmas-swag";
      swag.setAttribute("aria-hidden", "true");
      swag.innerHTML = buildGarland();
      header.parentNode.insertBefore(swag, header.nextSibling);
    }

    // ---- 8. the Christmas banner with the photo ----
    if (!document.querySelector(".xmas-banner")) {
      var banner = document.createElement("section");
      banner.className = "xmas-banner";
      banner.innerHTML =
        '<div class="xmas-copy">' +
          '<span class="xmas-eyebrow">Christmas special</span>' +
          '<h2>Santa is in the kitchen</h2>' +
          '<p>The kebda is frying, the tree is up. Merry Christmas from all of us at Kebda W Sada2etha.</p>' +
        '</div>' +
        '<div class="xmas-photo"><img src="images/christmas-santa.jpg" alt="Santa frying kebda in the kitchen" width="1000" height="562"></div>';

      var anchor = document.querySelector(".xmas-swag") || header;
      if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(banner, anchor.nextSibling);
      }
    }

    // ---- 9. a reindeer coming out of the side ----
    var deerSvg =
      '<svg class="xmas-deer" viewBox="0 0 210 270" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<g stroke="#D9BE93" stroke-width="7" stroke-linecap="round">' +
          '<path d="M96 98 C88 72 70 64 56 46"/>' +
          '<path d="M79 78 C63 74 53 62 45 55"/>' +
          '<path d="M72 58 C77 47 75 37 69 26"/>' +
          '<path d="M126 94 C134 68 152 60 162 41"/>' +
          '<path d="M142 76 C158 72 168 60 176 51"/>' +
          '<path d="M152 55 C148 45 150 34 156 24"/>' +
        '</g>' +
        '<path d="M74 120 C55 108 40 114 38 128 C36 143 54 151 71 144Z" fill="#A9714B"/>' +
        '<path d="M74 120 C59 114 49 120 48 129 C47 139 58 143 71 140Z" fill="#E8B79B"/>' +
        '<path d="M108 104 C142 104 166 128 166 158 C166 190 142 212 110 212 C80 212 60 192 60 160 C60 128 78 104 108 104Z" fill="#A9714B"/>' +
        '<path d="M150 150 C176 150 194 164 194 181 C194 199 176 209 154 207 C136 205 126 192 126 176 C126 160 134 150 150 150Z" fill="#D9B08C"/>' +
        '<ellipse cx="186" cy="176" rx="9.5" ry="8.5" fill="#8E3B2A"/>' +
        '<circle cx="121" cy="146" r="7.5" fill="#3B2418"/>' +
        '<circle cx="123.6" cy="143.4" r="2.6" fill="#FFF6EA"/>' +
        '<path d="M148 196 C156 201 167 200 173 194" stroke="#8E3B2A" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M84 200 C70 224 60 248 56 270 L126 270 C121 244 116 220 112 206Z" fill="#A9714B"/>' +
        '<path d="M64 212 C88 234 128 234 150 214 L157 240 C126 261 84 258 56 234Z" fill="#C0392B"/>' +
      '</svg>';

    var bannerEl = document.querySelector(".xmas-banner");
    if (bannerEl && !bannerEl.querySelector(".xmas-deer")) {
      bannerEl.insertAdjacentHTML("beforeend", deerSvg);
    }

    // ---- 10. the Christmas music button ----
    if (!document.querySelector(".xmas-music")) {
      var audio = new Audio("audio/christmas-jingle.mp3");
      audio.loop = true;
      audio.volume = 0.5;
      audio.preload = "none";

      var musicBtn = document.createElement("button");
      musicBtn.type = "button";
      musicBtn.className = "xmas-music";
      musicBtn.setAttribute("aria-label", "Christmas music");
      musicBtn.innerHTML =
        '<svg class="note" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="16.5" cy="16" r="2.6"/>' +
        '</svg>' +
        '<svg class="bars" viewBox="0 0 24 24" fill="currentColor">' +
          '<rect x="3"  y="8" width="3" height="10" rx="1.5"/>' +
          '<rect x="8.5" y="4" width="3" height="16" rx="1.5"/>' +
          '<rect x="14" y="9" width="3" height="9" rx="1.5"/>' +
          '<rect x="19.5" y="6" width="3" height="13" rx="1.5"/>' +
        '</svg>';
      document.body.appendChild(musicBtn);

      var setOn = function (on) {
        musicBtn.classList.toggle("is-on", on);
        musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
        musicBtn.setAttribute("aria-label", on ? "Turn Christmas music off" : "Turn Christmas music on");
      };

      musicBtn.addEventListener("click", function () {
        if (audio.paused) {
          audio.play().then(function () {
            setOn(true);
            try { localStorage.setItem("xmasMusic", "on"); } catch (e) {}
          }).catch(function () { setOn(false); });
        } else {
          audio.pause();
          setOn(false);
          try { localStorage.setItem("xmasMusic", "off"); } catch (e) {}
        }
      });

      // keep the preference across pages, but never force sound on a blocked page
      try {
        if (localStorage.getItem("xmasMusic") === "on") {
          audio.play().then(function () { setOn(true); }).catch(function () { setOn(false); });
        }
      } catch (e) {}
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
