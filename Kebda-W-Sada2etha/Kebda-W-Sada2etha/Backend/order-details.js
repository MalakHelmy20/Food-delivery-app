const Dish = require('./models/Dish');
const deliveryAreas = require('./delivery-areas');
const { validateDelivery, normalizePhone } = require('../Frontend/js/delivery-validation');

function orderDetailsError(message) {
  const error = new Error(message);
  error.name = 'OrderDetailsError';
  return error;
}

async function buildOrderDetails(body, previousItems = []) {
  const { name, phone, email, area, street, items, notes = '' } = body || {};
  const invalidDelivery = validateDelivery({ name, phone, email, area, street });
  if (invalidDelivery) throw orderDetailsError(invalidDelivery.message);
  const deliveryArea = deliveryAreas.find((entry) => entry.name === area);
  if (!deliveryArea) throw orderDetailsError('Choose a delivery area from the list.');
  if (typeof notes !== 'string') throw orderDetailsError('Notes must be text.');
  if (!Array.isArray(items) || items.length === 0) {
    throw orderDetailsError('An order needs at least one dish.');
  }

  const quantities = new Map();
  for (const item of items) {
    if (!item || typeof item.slug !== 'string' || !item.slug.trim()
      || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
      throw orderDetailsError('Each dish needs a slug and a quantity from 1 to 99.');
    }
    const slug = item.slug.trim();
    if (quantities.has(slug)) throw orderDetailsError('Send one quantity per dish.');
    quantities.set(slug, item.quantity);
  }

  const menu = await Dish.find({ slug: { $in: [...quantities.keys()] } });
  const menuBySlug = new Map(menu.map((dish) => [dish.slug, dish]));
  const previousBySlug = new Map(previousItems.map((item) => [item.slug, item]));
  const orderItems = [];
  let subtotalInPiastres = 0;
  for (const [slug, quantity] of quantities) {
    const dish = menuBySlug.get(slug);
    const previous = previousBySlug.get(slug);
    const available = dish && dish.isAvailable !== false;
    if (!available && quantity > (previous?.quantity || 0)) {
      throw orderDetailsError((previous?.name || dish?.name || slug) + ' is no longer available.');
    }

    // Keep the quoted unit price for dishes already on this order.
    const { name, price } = previous || dish;
    orderItems.push({ slug, name, price, quantity });
    subtotalInPiastres += Math.round(price * 100) * quantity;
  }

  const deliveryFee = deliveryArea.fee;
  return {
    name: name.trim(), phone: normalizePhone(phone), email: email.trim(),
    area: deliveryArea.name, street: street.trim(), address: street.trim() + ', ' + deliveryArea.name,
    notes: notes.trim(), items: orderItems,
    subtotal: subtotalInPiastres / 100, deliveryFee,
    total: (subtotalInPiastres + Math.round(deliveryFee * 100)) / 100
  };
}

module.exports = { buildOrderDetails, normalizePhone };

