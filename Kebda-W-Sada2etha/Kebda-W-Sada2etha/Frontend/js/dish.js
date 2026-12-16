// =========================================================
// THE DISH PAGE
// One page for all 24 dishes: dish.html?id=molokhia
// It asks the API for that dish and fills the page in.
// If the id is wrong or missing, it shows a friendly message
// instead of a broken page.
// =========================================================

(function () {
  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");

  var page = document.getElementById("dish");
  var missing = document.getElementById("missing");

  function showMissing(loadFailed) {
    if (page) page.hidden = true;
    if (missing) missing.hidden = false;
    if (loadFailed) {
      document.getElementById('dishMessage').textContent = 'Could not load the dish';
      document.getElementById('dishHelp').textContent = 'Please reload the page to try again.';
    }
    // the breadcrumb would otherwise still say "Main Plates / Dish"
    ["crumbCat", "crumbSep", "crumbName"].forEach(function (name) {
      var node = document.getElementById(name);
      if (node) node.hidden = true;
    });
    var cat = document.getElementById("crumbCat");
    if (cat && cat.previousElementSibling) cat.previousElementSibling.hidden = true;
    document.title = "Dish not found | Kebda W Sada2etha";
  }

  async function loadDish() {
    try {
      if (!id) return showMissing();
      const list = await apiRequest('/dishes?slug=' + encodeURIComponent(id));
      if (!list.length) return showMissing();
      fill(list[0]);
      page.hidden = false;
      ['crumbCat', 'crumbSep', 'crumbName'].forEach((id) => {
        document.getElementById(id).hidden = false;
      });
    } catch (error) {
      showMissing(true);
    } finally {
      document.getElementById('dishLoading').hidden = true;
    }
  }
  loadDish();

  function fill(dish) {
    document.title = dish.name + " | Kebda W Sada2etha";

    // ---- the top of the page: breadcrumb and title ----
    document.getElementById("crumbCat").textContent = dish.category;
    document.getElementById("crumbCat").href = dish.page;
    document.getElementById("crumbName").textContent = dish.name;

    // ---- the dish itself ----
    var photo = document.getElementById("dishImg");
    photo.src = dish.image || 'images/cat-main-plates.jpg';
    photo.alt = dish.name;

    document.getElementById("dishCat").textContent = dish.category;
    document.getElementById("dishName").textContent = dish.name;
    document.getElementById("dishPrice").textContent = dish.price + " EGP";
    document.getElementById("dishPortion").textContent =
      "per " + (dish.portion || 'portion').toLowerCase() + " \u00b7 serves " + (dish.serves || '1');
    document.getElementById("dishDesc").textContent = dish.long || dish.description;

    // the rating line
    document.getElementById("ratingValue").textContent = (dish.rating || 0).toFixed(1);
    document.getElementById("ratingCount").textContent =
      dish.reviews + (dish.reviews === 1 ? " review" : " reviews");

    // ---- the four small boxes: calories, cook time, serves, size ----
    var chips = [
      { value: dish.calories + " kcal", label: "Calories" },
      { value: dish.prep + " min", label: "Cook time" },
      { value: dish.serves, label: "Serves" },
      { value: dish.portion, label: dish.portionLabel }
    ];
    var chipBox = document.getElementById("dishChips");
    chipBox.innerHTML = "";
    chips.forEach(function (chip) {
      var box = document.createElement("div");
      box.className = "meta";
      var value = document.createElement("b");
      value.textContent = chip.value;
      var label = document.createElement("span");
      label.textContent = chip.label;
      box.appendChild(value);
      box.appendChild(label);
      chipBox.appendChild(box);
    });

    // ---- ingredients ----
    document.getElementById("dishIngredients").textContent = dish.ingredients.join(", ") || 'Details unavailable.';

    // ---- allergens, one chip each ----
    var allergenBox = document.getElementById("dishAllergens");
    allergenBox.innerHTML = "";
    if (!dish.allergens.length) {
      var none = document.createElement("span");
      none.className = "allergen none";
      none.textContent = "Allergen details unavailable";
      allergenBox.appendChild(none);
    } else {
      dish.allergens.forEach(function (name) {
        var chip = document.createElement("span");
        chip.className = "allergen";
        chip.textContent = name;
        allergenBox.appendChild(chip);
      });
    }

    // ---- quantity and the button ----
    var qty = 1;
    var qtyBox = document.getElementById("qty");
    var minus = document.getElementById("minus");
    var plus = document.getElementById("plus");
    var addButton = document.getElementById("addBtn");

    function drawTotal() {
      qtyBox.textContent = qty;
      minus.disabled = qty <= 1;
      var total = Math.round(dish.price * 100) * qty / 100;
      var totalNode = document.getElementById("btnTotal");
      if (totalNode) {
        totalNode.textContent = total;
      } else {
        addButton.textContent = "ADD TO CART \u00b7 " + total + " EGP";
      }
      addButton.setAttribute("aria-label", "Add to cart, " + total + " EGP");
    }

    minus.addEventListener("click", function () {
      if (qty > 1) {
        qty = qty - 1;
        drawTotal();
      }
    });

    plus.addEventListener("click", function () {
      if (qty < 99) {
        qty = qty + 1;
        drawTotal();
      }
    });

    addButton.addEventListener("click", function () {
      const added = KebdaCart.add(dish.slug, qty);
      KebdaCart.toast(added ? dish.name + ' × ' + added + ' added to your cart' : 'Limit of 99 per dish reached.');
      qty = 1;
      drawTotal();
    });

    drawTotal();
    if (dish.isAvailable === false) {
      addButton.disabled = true;
      addButton.textContent = 'Currently unavailable';
      addButton.setAttribute('aria-label', 'Currently unavailable');
      minus.disabled = true;
      plus.disabled = true;
    }

    // ---- the back button in the header ----
    var back = document.getElementById("back");
    if (back) {
      back.addEventListener("click", function () {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = dish.page;
        }
      });
    }
  }
})();
