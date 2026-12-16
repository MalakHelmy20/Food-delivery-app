const checkoutLayout = document.getElementById('checkoutLayout');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutFields = document.getElementById('checkoutFields');
const checkoutArea = document.getElementById('checkoutArea');
const cartMessage = document.getElementById('cartMessage');
const cartList = document.getElementById('cartItems');
const emptyMenuLink = document.getElementById('emptyMenuLink');
const confirmation = document.getElementById('orderConfirmation');

let menu = new Map();
let deliveryFees = new Map();
let checkoutReady = false;
let placingOrder = false;
let lastAttempt;

function cartRow(item, dish) {
  const row = document.createElement('li');
  const info = document.createElement('div');
  const name = document.createElement(dish ? 'a' : 'strong');
  name.textContent = dish ? dish.name : item.slug;
  if (dish) name.href = 'dish.html?id=' + encodeURIComponent(item.slug);
  const price = document.createElement('small');
  const available = dish && dish.isAvailable !== false;
  price.textContent = available ? money(dish.price) + ' each' : 'Currently unavailable';
  info.append(name, price);

  const actions = document.createElement('div');
  actions.className = 'item-actions';
  if (available) {
    const label = document.createElement('label');
    label.className = 'quantity-label';
    label.textContent = 'Qty';
    const quantity = document.createElement('input');
    quantity.type = 'number';
    quantity.min = '1';
    quantity.max = '99';
    quantity.value = item.quantity;
    quantity.setAttribute('aria-label', 'Quantity for ' + dish.name);
    quantity.disabled = placingOrder;
    quantity.addEventListener('change', () => {
      const value = quantity.valueAsNumber;
      if (!Number.isInteger(value) || value < 1 || value > 99) {
        quantity.value = item.quantity;
        return;
      }
      KebdaCart.set(item.slug, value);
      item.quantity = value;
      updateCheckout(KebdaCart.items());
    });
    label.append(quantity);
    actions.append(label);
  }

  const remove = document.createElement('button');
  remove.className = 'secondary';
  remove.type = 'button';
  remove.textContent = 'Remove';
  remove.setAttribute('aria-label', 'Remove ' + name.textContent);
  remove.disabled = placingOrder;
  remove.addEventListener('click', () => {
    KebdaCart.set(item.slug, 0);
    renderCart();
    (cartList.querySelector('button') || emptyMenuLink).focus();
  });
  actions.append(remove);
  row.append(info, actions);
  return row;
}

function updateCheckout(items, message = '') {
  let subtotalInPiastres = 0;
  let hasUnavailableDish = false;
  for (const item of items) {
    const dish = menu.get(item.slug);
    if (dish && dish.isAvailable !== false) {
      subtotalInPiastres += Math.round(dish.price * 100) * item.quantity;
    } else {
      hasUnavailableDish = true;
    }
  }
  showDeliveryTotal('cart', subtotalInPiastres, deliveryFees.get(checkoutArea.value));

  checkoutLayout.hidden = items.length === 0;
  emptyMenuLink.hidden = items.length > 0;
  checkoutFields.disabled = placingOrder || hasUnavailableDish || items.length === 0;
  if (!items.length) cartMessage.textContent = 'Your cart is empty.';
  else if (message) cartMessage.textContent = message;
  else cartMessage.textContent = hasUnavailableDish ? 'Remove unavailable dishes before checking out.' : '';
}

function renderCart(message) {
  const items = KebdaCart.items();
  cartList.replaceChildren(...items.map((item) => cartRow(item, menu.get(item.slug))));
  updateCheckout(items, message);
}

async function loadCart() {
  if (!KebdaCart.items().length) {
    checkoutReady = true;
    renderCart();
    return;
  }
  try {
    const [dishes, fees] = await Promise.all([apiRequest('/dishes'), loadDeliveryFees(checkoutArea)]);
    menu = new Map(dishes.map((dish) => [dish.slug, dish]));
    deliveryFees = fees;
    checkoutReady = true;
    renderCart();
  } catch (error) {
    cartMessage.textContent = 'Could not load your cart. Please reload the page.';
    emptyMenuLink.hidden = false;
  }
}

checkoutForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!checkoutReady || placingOrder || checkoutFields.disabled) return;

  const items = KebdaCart.items();
  const details = { ...Object.fromEntries(new FormData(checkoutForm)), items };
  const invalidDelivery = DeliveryValidation.validateDelivery(details);
  if (invalidDelivery) {
    cartMessage.textContent = invalidDelivery.message;
    checkoutForm.elements.namedItem(invalidDelivery.field).focus();
    return;
  }
  const attempt = JSON.stringify(details);
  if (!lastAttempt || lastAttempt.payload !== attempt) {
    lastAttempt = { payload: attempt, id: crypto.randomUUID() };
  }
  placingOrder = true;
  renderCart('Placing your order…');
  try {
    const order = await apiRequest('/orders', sendJson('POST', { ...details, checkoutId: lastAttempt.id }));
    KebdaCart.complete(items);
    checkoutForm.reset();
    checkoutLayout.hidden = true;
    cartMessage.textContent = '';
    document.getElementById('orderReference').textContent = 'Order reference: ' + order._id;
    document.getElementById('receiptSubtotal').textContent = money(order.subtotal ?? order.total);
    document.getElementById('receiptDeliveryFee').textContent = money(order.deliveryFee ?? 0);
    document.getElementById('receiptTotal').textContent = money(order.total);
    confirmation.hidden = false;
    confirmation.focus();
  } catch (error) {
    try {
      const dishes = await apiRequest('/dishes');
      menu = new Map(dishes.map((dish) => [dish.slug, dish]));
    } catch (menuError) {
      // Keep the current cart visible if refreshing the menu also fails.
    }
    placingOrder = false;
    renderCart(error.message);
  }
});

loadCart();
checkoutArea.addEventListener('change', () => updateCheckout(KebdaCart.items()));
window.addEventListener('storage', (event) => {
  if ((event.key === 'kebda-cart' || event.key === null) && !placingOrder && confirmation.hidden) loadCart();
});

