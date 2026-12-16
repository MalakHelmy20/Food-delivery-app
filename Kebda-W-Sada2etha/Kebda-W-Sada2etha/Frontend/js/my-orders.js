const ordersList = document.getElementById('ordersList');
const ordersMessage = document.getElementById('ordersMessage');
const emptyOrdersMenu = document.getElementById('emptyOrdersMenu');
const editForm = document.getElementById('editOrder');
const editFields = document.getElementById('editFields');
const editMessage = document.getElementById('editMessage');
const editItems = document.getElementById('editItems');
const editArea = document.getElementById('editArea');
const addDish = document.getElementById('addDish');
const findForm = document.getElementById('findOrder');
const findMessage = document.getElementById('findMessage');

let orders = [];
let currentOrder = null;
let menu = new Map();
let deliveryFees = new Map();
let loadingEditor = false;
let statusTimer;
const draftItems = new Map();

const dateFormat = new Intl.DateTimeFormat('en-EG', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Cairo'
});

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function action(label, run) {
  const button = element('button', label, 'secondary');
  button.type = 'button';
  button.addEventListener('click', () => run(button));
  return button;
}

function orderIsLocked(order) {
  return order.status !== 'new' || order.editUntil <= Date.now();
}

function orderIsDelivered(order) {
  return order.status === 'delivered' || (
    ['new', 'cooking'].includes(order.status)
    && Number.isFinite(order.deliverAt) && order.deliverAt <= Date.now()
  );
}

function showPreparingNote(note) {
  const phone = element('a', '03 4567 890');
  phone.href = 'tel:034567890';
  note.replaceChildren('The order has started being prepared. To cancel it, contact the restaurant on ', phone, '.');
  note.hidden = false;
}

function updateOrderStatuses() {
  clearTimeout(statusTimer);
  const now = Date.now();
  let next = Infinity;
  for (const label of ordersList.querySelectorAll('[data-edit-until], [data-deliver-at]')) {
    const deliverAt = Number(label.dataset.deliverAt ?? Infinity);
    if (deliverAt <= now) {
      label.textContent = 'Delivered';
      const card = label.closest('.order-card');
      card.querySelector('.form-actions')?.remove();
      card.querySelector('.order-note')?.remove();
      delete label.dataset.editUntil;
      delete label.dataset.deliverAt;
      continue;
    }

    const editUntil = Number(label.dataset.editUntil ?? Infinity);
    if (editUntil <= now) {
      label.textContent = 'Preparing';
      delete label.dataset.editUntil;
    } else {
      next = Math.min(next, editUntil);
    }
    next = Math.min(next, deliverAt);
  }
  if (currentOrder && orderIsDelivered(currentOrder)) closeEditor();
  if (next < Infinity) statusTimer = setTimeout(updateOrderStatuses, next - now);
}

function runOrderAction(order, note, run) {
  if (orderIsDelivered(order)) updateOrderStatuses();
  else if (orderIsLocked(order)) showPreparingNote(note);
  else run();
}

function orderCard(order) {
  const card = element('li', '', 'panel order-card');
  const header = element('div', '', 'order-card-top');
  const delivered = orderIsDelivered(order);
  const statusText = delivered ? 'Delivered' : order.status === 'cooking' ? 'Preparing' : order.status;
  const status = element('span', statusText, 'order-state');
  if (!delivered && order.status === 'new' && Number.isFinite(order.editUntil)) {
    status.dataset.editUntil = order.editUntil;
  }
  if (!delivered && ['new', 'cooking'].includes(order.status) && Number.isFinite(order.deliverAt)) {
    status.dataset.deliverAt = order.deliverAt;
  }
  header.append(element('h2', 'Order ' + order._id, 'order-reference'), status);

  const details = element('div', '', 'order-meta');
  const date = new Date(order.createdAt);
  if (!Number.isNaN(date.getTime())) details.append(element('p', dateFormat.format(date)));
  details.append(element('p', order.name + ' · ' + order.phone), element('p', order.address));
  if (order.email) details.append(element('p', order.email));
  if (order.notes) details.append(element('p', 'Notes: ' + order.notes));

  const dishes = element('ul', '', 'item-list');
  for (const item of order.items) {
    const row = document.createElement('li');
    row.append(element('span', item.quantity + ' × ' + item.name), element('span', money(item.price) + ' each'));
    dishes.append(row);
  }

  const prices = element('dl', '', 'price-breakdown');
  const rows = order.deliveryFee === undefined
    ? [['Total', order.total]]
    : [['Subtotal', order.subtotal], ['Delivery fee', order.deliveryFee], ['Total', order.total]];
  for (const [label, amount] of rows) {
    const row = element('div', '', label === 'Total' ? 'grand-total' : '');
    row.append(element('dt', label), element('dd', money(amount)));
    prices.append(row);
  }
  card.append(header, details, dishes, prices);
  if (delivered) return card;

  const buttons = element('div', '', 'form-actions');
  const note = element('p', '', 'order-note');
  note.setAttribute('role', 'status');
  note.hidden = true;
  buttons.append(
    action('Edit order', (button) => runOrderAction(order, note, () => startEdit(order, button))),
    action('Delete order', (button) => runOrderAction(order, note, () => deleteOrder(order, button, note)))
  );
  card.append(buttons, note);
  return card;
}

function renderOrders(message) {
  ordersList.replaceChildren(...orders.map(orderCard));
  updateOrderStatuses();
  emptyOrdersMenu.hidden = orders.length > 0;
  ordersMessage.textContent = message || (orders.length ? '' : 'No orders from this browser yet.');
}

async function loadOrders(message) {
  try {
    orders = await apiRequest('/my-orders');
    renderOrders(message);
  } catch (error) {
    ordersMessage.textContent = error.message;
  }
}

function updateTotal() {
  let total = 0;
  for (const item of draftItems.values()) {
    if (Number.isInteger(item.quantity) && item.quantity > 0) {
      total += Math.round(item.price * 100) * item.quantity;
    }
  }
  showDeliveryTotal('edit', total, deliveryFees.get(editArea.value));
}

function renderEditItems() {
  const rows = [];
  for (const [slug, item] of draftItems) {
    const row = document.createElement('li');
    const info = element('div', item.name);
    info.append(element('small', money(item.price) + ' each'));
    const controls = element('div', '', 'item-actions');
    const label = element('label', 'Qty', 'quantity-label');
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '1';
    input.max = item.max;
    input.required = true;
    input.value = Number.isFinite(item.quantity) ? item.quantity : '';
    input.setAttribute('aria-label', 'Quantity for ' + item.name);
    input.addEventListener('input', () => {
      item.quantity = input.valueAsNumber;
      updateTotal();
    });
    label.append(input);
    const remove = action('Remove', () => {
      draftItems.delete(slug);
      renderEditItems();
      addDish.focus();
    });
    remove.setAttribute('aria-label', 'Remove ' + item.name);
    controls.append(label, remove);
    row.append(info, controls);
    rows.push(row);
  }

  editItems.replaceChildren(...rows);
  addDish.replaceChildren(new Option('Choose a dish', ''));
  for (const dish of menu.values()) {
    if (dish.isAvailable !== false && !draftItems.has(dish.slug)) {
      addDish.add(new Option(dish.name, dish.slug));
    }
  }
  updateTotal();
}

async function startEdit(order, button) {
  if (loadingEditor || editFields.disabled) return;
  loadingEditor = true;
  button.disabled = true;
  try {
    const [dishes, fees] = await Promise.all([apiRequest('/dishes'), loadDeliveryFees(editArea)]);
    menu = new Map(dishes.map((dish) => [dish.slug, dish]));
    deliveryFees = fees;
    currentOrder = order;
    for (const field of ['name', 'email', 'phone', 'notes']) {
      editForm.elements.namedItem(field).value = order[field] ?? '';
    }
    editForm.elements.namedItem('street').value = order.street ?? order.address ?? '';
    editArea.value = deliveryFees.has(order.area) ? order.area : '';
    draftItems.clear();
    for (const item of order.items) {
      const dish = menu.get(item.slug);
      const max = dish && dish.isAvailable !== false ? 99 : item.quantity;
      draftItems.set(item.slug, { ...item, max });
    }
    renderEditItems();
    editMessage.textContent = '';
    ordersMessage.textContent = '';
    editForm.hidden = false;
    editForm.elements.namedItem('name').focus();
  } catch (error) {
    ordersMessage.textContent = error.message;
  } finally {
    loadingEditor = false;
    button.disabled = false;
  }
}

function closeEditor() {
  editForm.hidden = true;
  currentOrder = null;
}

document.getElementById('addDishButton').addEventListener('click', () => {
  const dish = menu.get(addDish.value);
  if (!dish) return;
  draftItems.set(dish.slug, { name: dish.name, price: dish.price, quantity: 1, max: 99 });
  renderEditItems();
});

document.getElementById('cancelOrderEdit').addEventListener('click', () => closeEditor());
editArea.addEventListener('change', updateTotal);

editForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!currentOrder || editFields.disabled) return;
  const order = currentOrder;
  if (orderIsDelivered(order)) {
    updateOrderStatuses();
    return;
  }
  if (orderIsLocked(order)) {
    showPreparingNote(editMessage);
    return;
  }
  const items = [...draftItems].map(([slug, item]) => ({ slug, quantity: item.quantity }));
  if (!items.length) {
    editMessage.textContent = 'Add at least one dish to the order.';
    return;
  }
  const details = Object.fromEntries(new FormData(editForm));
  const invalidDelivery = DeliveryValidation.validateDelivery(details);
  if (invalidDelivery) {
    editMessage.textContent = invalidDelivery.message;
    editForm.elements.namedItem(invalidDelivery.field).focus();
    return;
  }
  editFields.disabled = true;
  editMessage.textContent = 'Saving changes…';
  try {
    const updated = await apiRequest('/my-orders/' + order._id, sendJson('PUT', {
      ...details, items, version: order.__v ?? 0
    }));
    orders = orders.map((entry) => entry._id === updated._id ? updated : entry);
    if (currentOrder?._id === order._id) closeEditor();
    renderOrders('Order updated.');
  } catch (error) {
    if (error.code === 'ORDER_DELIVERED') {
      closeEditor();
      await loadOrders(error.message);
    } else if (error.code === 'ORDER_PREPARING') showPreparingNote(editMessage);
    else editMessage.textContent = error.message;
  } finally {
    editFields.disabled = false;
  }
});

async function deleteOrder(order, button, note) {
  if (!window.confirm('Delete this order? This cannot be undone.')) return;
  button.disabled = true;
  try {
    await apiRequest('/my-orders/' + order._id, { method: 'DELETE' });
    orders = orders.filter((entry) => entry._id !== order._id);
    if (currentOrder?._id === order._id) closeEditor();
    renderOrders('Order deleted.');
  } catch (error) {
    if (error.code === 'ORDER_DELIVERED') await loadOrders(error.message);
    else if (error.code === 'ORDER_PREPARING') showPreparingNote(note);
    else ordersMessage.textContent = error.message;
    button.disabled = false;
  }
}

findForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = findForm.querySelector('button');
  if (button.disabled) return;
  button.disabled = true;
  const details = Object.fromEntries(new FormData(findForm));
  findMessage.textContent = 'Looking for your order…';
  try {
    await apiRequest('/my-orders/claim', sendJson('POST', details));
    findMessage.textContent = '';
    findForm.reset();
    findForm.closest('details').open = false;
    await loadOrders('Order added to My Orders.');
  } catch (error) {
    findMessage.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

window.addEventListener('pageshow', () => loadOrders());

