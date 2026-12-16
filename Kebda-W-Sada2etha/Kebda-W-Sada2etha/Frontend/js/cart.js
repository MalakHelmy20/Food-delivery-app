// The browser stores quantities by dish slug. The API supplies the current menu.
var KebdaCart = (function () {
  const key = 'kebda-cart';
  let memory = Object.create(null);
  let storageFailed = false;
  let toastTimer;

  function read() {
    if (storageFailed) return memory;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      const cart = Object.create(null);
      for (const [slug, quantity] of Object.entries(saved || {})) {
        if (Number.isInteger(quantity) && quantity > 0) cart[slug] = Math.min(quantity, 99);
      }
      return cart;
    } catch (error) {
      return memory;
    }
  }

  function items() {
    return Object.entries(read()).map(([slug, quantity]) => ({ slug, quantity }));
  }

  function save(cart) {
    memory = cart;
    try {
      localStorage.setItem(key, JSON.stringify(cart));
    } catch (error) {
      storageFailed = true;
    }
    draw();
  }

  function set(slug, quantity) {
    const cart = read();
    if (Number.isInteger(quantity) && quantity > 0) {
      cart[slug] = Math.min(quantity, 99);
    } else {
      delete cart[slug];
    }
    save(cart);
    return cart[slug] || 0;
  }

  function add(slug, quantity) {
    const previous = read()[slug] || 0;
    return set(slug, previous + quantity) - previous;
  }

  function complete(orderItems) {
    // Only remove quantities the customer submitted.
    const cart = read();
    for (const { slug, quantity } of orderItems) {
      const remaining = (cart[slug] || 0) - quantity;
      if (remaining > 0) cart[slug] = remaining;
      else delete cart[slug];
    }
    save(cart);
  }

  function draw() {
    const total = items().reduce((count, item) => count + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    const checkout = document.getElementById('checkoutFab');
    const cartLink = document.getElementById('cartFab');
    if (badge) {
      badge.textContent = total;
      badge.hidden = total === 0;
    }
    if (checkout) checkout.hidden = total === 0;
    if (cartLink) {
      cartLink.hidden = total === 0;
      cartLink.setAttribute('aria-label', 'Cart, ' + total + (total === 1 ? ' item' : ' items'));
    }
  }

  function toast(message) {
    const box = document.getElementById('toast');
    if (!box) return;
    box.textContent = message;
    box.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => box.classList.remove('show'), 2600);
  }

  draw();
  window.addEventListener('pageshow', draw);
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) draw();
  });
  return { items, set, add, complete, toast };
})();

