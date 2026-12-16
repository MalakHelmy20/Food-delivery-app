const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');

const Dish = require('./models/Dish');
const Order = require('./models/Order');
const categories = require('./categories');
const deliveryAreas = require('./delivery-areas');
const orderBrowser = require('./order-browser');
const { buildOrderDetails, normalizePhone } = require('./order-details');

const app = express();
app.use(express.json());
const frontend = path.join(__dirname, '../Frontend');

const isValidId = (id) => mongoose.isObjectIdOrHexString(id);
const dishFields = [
  'slug', 'name', 'category', 'price', 'description', 'long', 'image',
  'calories', 'prep', 'serves', 'portion', 'portionLabel', 'rating', 'reviews',
  'ingredients', 'allergens', 'isAvailable'
];

function dishInput(body = {}) {
  const dish = {};
  for (const field of dishFields) {
    if (Object.hasOwn(body, field)) dish[field] = body[field];
  }
  return dish;
}

function sendError(res, err) {
  if (err.code === 11000) {
    return res.status(409).json({ message: 'A dish with this slug already exists.' });
  }
  if (['ValidationError', 'CastError', 'OrderDetailsError'].includes(err.name)) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  return res.status(500).json({ message: 'Something went wrong. Please try again.' });
}

// The landing page uses the same category cards and shows the live dish counts.
app.get('/api/categories', async (req, res) => {
  try {
    const counts = await Dish.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]);
    const countByName = new Map(counts.map(({ _id, count }) => [_id, count]));
    res.json(categories.map((category) => ({
      ...category,
      count: countByName.get(category.name) || 0
    })));
  } catch (err) {
    sendError(res, err);
  }
});

/* ---------------- Dishes ---------------- */

app.get('/api/dishes', async (req, res) => {
  try {
    const filter = {};
    for (const field of ['category', 'slug']) {
      const value = req.query[field];
      if (value === undefined) continue;
      if (typeof value !== 'string' || !value.trim()) {
        return res.status(400).json({ message: field + ' must be a non-empty string.' });
      }
      filter[field] = value.trim();
    }
    res.json(await Dish.find(filter));
  } catch (err) {
    sendError(res, err);
  }
});

app.get('/api/dishes/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid dish id.' });
    const dish = await Dish.findById(req.params.id);
    if (!dish) return res.status(404).json({ message: 'Dish not found.' });
    res.json(dish);
  } catch (err) {
    sendError(res, err);
  }
});

app.post('/api/dishes', async (req, res) => {
  try {
    const dish = dishInput(req.body);
    const category = categories.find((entry) => entry.name === dish.category);
    if (!category) return res.status(400).json({ message: 'Choose a valid menu category.' });
    dish.page = category.page;
    res.status(201).json(await Dish.create(dish));
  } catch (err) {
    sendError(res, err);
  }
});

app.put('/api/dishes/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid dish id.' });
    const changes = dishInput(req.body);
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ message: 'Send at least one dish field to update.' });
    }
    if (Object.hasOwn(changes, 'category')) {
      const category = categories.find((entry) => entry.name === changes.category);
      if (!category) return res.status(400).json({ message: 'Choose a valid menu category.' });
      changes.page = category.page;
    }
    const dish = await Dish.findByIdAndUpdate(req.params.id, { $set: changes }, {
      new: true,
      runValidators: true
    });
    if (!dish) return res.status(404).json({ message: 'Dish not found.' });
    res.json(dish);
  } catch (err) {
    sendError(res, err);
  }
});

app.delete('/api/dishes/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: 'Invalid dish id.' });
    const dish = await Dish.findByIdAndDelete(req.params.id);
    if (!dish) return res.status(404).json({ message: 'Dish not found.' });
    res.json({ message: 'Dish deleted.' });
  } catch (err) {
    sendError(res, err);
  }
});

/* ---------------- Orders ---------------- */

const editWindow = 30 * 60 * 1000;
const deliveryWindow = 90 * 60 * 1000;
const preparingMessage = 'The order has started being prepared. To cancel it, contact the restaurant on 03 4567 890.';

function orderCutoff(window = editWindow) {
  return new Date(Date.now() - window);
}

async function updateOrderStatuses() {
  const deliveryCutoff = orderCutoff(deliveryWindow);
  await Order.updateMany({ status: { $in: ['new', 'cooking'] }, createdAt: { $lte: deliveryCutoff } }, {
    $set: { status: 'delivered' }
  });
  await Order.updateMany({ status: 'new', createdAt: { $gt: deliveryCutoff, $lte: orderCutoff() } }, {
    $set: { status: 'cooking' }
  });
}

function orderStatus(order) {
  if (!order.createdAt) return order.status;
  if (['new', 'cooking'].includes(order.status) && order.createdAt <= orderCutoff(deliveryWindow)) {
    return 'delivered';
  }
  if (order.status === 'new' && order.createdAt <= orderCutoff()) return 'cooking';
  return order.status;
}

function myOrderDetails(order) {
  const createdAt = order.createdAt?.getTime();
  return {
    ...order.toObject(),
    status: orderStatus(order),
    editUntil: createdAt === undefined ? null : createdAt + editWindow,
    deliverAt: createdAt === undefined ? null : createdAt + deliveryWindow
  };
}

function sendPreparingMessage(res) {
  return res.status(409).json({ code: 'ORDER_PREPARING', message: preparingMessage });
}

app.get('/api/delivery-areas', (req, res) => {
  res.json(deliveryAreas);
});

// The coursework listing shows all orders without sharing delivery details.
app.get('/api/orders', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  try {
    await updateOrderStatuses();
    res.json(await Order.find().select('items subtotal deliveryFee total status createdAt -_id').sort({ createdAt: -1 }));
  } catch (err) {
    sendError(res, err);
  }
});

// Checkout gets its browser cookie before the first order is submitted.
app.get('/cart.html', orderBrowser);

function orderReceipt(order) {
  const { _id, subtotal, deliveryFee, total } = order;
  const status = orderStatus(order);
  return { _id, subtotal, deliveryFee, total, status };
}

app.post('/api/orders', orderBrowser, async (req, res) => {
  const { checkoutId } = req.body || {};
  const ownerKey = req.orderOwner;
  try {
    if (checkoutId !== undefined && (typeof checkoutId !== 'string'
      || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(checkoutId))) {
      return res.status(400).json({ message: 'Invalid checkout reference.' });
    }
    if (checkoutId) {
      const existing = await Order.findOne({ checkoutId, ownerKey });
      if (existing) return res.json(orderReceipt(existing));
    }
    const details = await buildOrderDetails(req.body);
    const order = await Order.create({ ...details, checkoutId, ownerKey });
    res.status(201).json(orderReceipt(order));
  } catch (err) {
    if (checkoutId && err.code === 11000 && err.keyPattern?.checkoutId) {
      try {
        const existing = await Order.findOne({ checkoutId, ownerKey });
        if (existing) return res.json(orderReceipt(existing));
        return res.status(409).json({ message: 'Reload checkout and try placing the order again.' });
      } catch (lookupError) {
        return sendError(res, lookupError);
      }
    }
    sendError(res, err);
  }
});

app.get('/api/my-orders', orderBrowser, async (req, res) => {
  try {
    await updateOrderStatuses();
    const orders = await Order.find({ ownerKey: req.orderOwner }).sort({ createdAt: -1 });
    res.json(orders.map(myOrderDetails));
  } catch (err) {
    sendError(res, err);
  }
});

async function findEditableOrder(req, res) {
  if (!isValidId(req.params.id)) {
    res.status(400).json({ message: 'Invalid order reference.' });
    return null;
  }
  const order = await Order.findOne({ _id: req.params.id, ownerKey: req.orderOwner });
  if (!order) {
    res.status(404).json({ message: 'Order not found in this browser.' });
    return null;
  }
  const status = orderStatus(order);
  if (status !== 'new' || !order.createdAt) {
    await updateOrderStatuses();
    if (status === 'delivered') {
      res.status(409).json({ code: 'ORDER_DELIVERED', message: 'This order has already been delivered.' });
    } else {
      sendPreparingMessage(res);
    }
    return null;
  }
  return order;
}

function editableOrderFilter(order, ownerKey) {
  return { _id: order._id, ownerKey, status: 'new', createdAt: { $gt: orderCutoff() } };
}

app.put('/api/my-orders/:id', orderBrowser, async (req, res) => {
  try {
    const order = await findEditableOrder(req, res);
    if (!order) return;
    if (req.body?.version !== (order.__v ?? 0)) {
      return res.status(409).json({ message: 'Order changed. Reload My Orders before editing it again.' });
    }
    const details = await buildOrderDetails(req.body, order.items);
    const updated = await Order.findOneAndUpdate({
      ...editableOrderFilter(order, req.orderOwner),
      __v: order.__v ?? { $exists: false }
    }, { $set: details, $inc: { __v: 1 } }, { new: true, runValidators: true });
    if (!updated) {
      if (await findEditableOrder(req, res)) {
        res.status(409).json({ message: 'Order changed. Reload My Orders before editing it again.' });
      }
      return;
    }
    res.json(myOrderDetails(updated));
  } catch (err) {
    sendError(res, err);
  }
});

app.delete('/api/my-orders/:id', orderBrowser, async (req, res) => {
  try {
    const order = await findEditableOrder(req, res);
    if (!order) return;
    const deleted = await Order.findOneAndDelete(editableOrderFilter(order, req.orderOwner));
    if (!deleted) {
      if (await findEditableOrder(req, res)) {
        res.status(409).json({ message: 'Order changed. Reload My Orders and try again.' });
      }
      return;
    }
    res.json({ message: 'Order deleted.' });
  } catch (err) {
    sendError(res, err);
  }
});

// Older orders have no browser cookie. Link one using its original receipt.
const recoveryAttempts = new Map();
app.post('/api/my-orders/claim', orderBrowser, async (req, res) => {
  const { reference, phone } = req.body || {};
  if (typeof reference !== 'string' || !isValidId(reference.trim())
    || typeof phone !== 'string' || !phone.trim() || phone.length > 40) {
    return res.status(400).json({ message: 'Enter the order reference and the phone number used at checkout.' });
  }
  const now = Date.now();
  for (const [ip, attempt] of recoveryAttempts) {
    if (attempt.until <= now) recoveryAttempts.delete(ip);
  }
  const attempt = recoveryAttempts.get(req.ip) || { count: 0, until: now + 60 * 1000 };
  if (attempt.count >= 10) {
    res.set('Retry-After', String(Math.ceil((attempt.until - now) / 1000)));
    return res.status(429).json({ message: 'Too many attempts. Try again in a minute.' });
  }
  attempt.count += 1;
  recoveryAttempts.set(req.ip, attempt);
  try {
    const order = await Order.findOneAndUpdate({
      _id: reference.trim(), phone: { $in: [phone.trim(), normalizePhone(phone)] },
      $or: [{ ownerKey: { $exists: false } }, { ownerKey: req.orderOwner }]
    }, { $set: { ownerKey: req.orderOwner } }, { new: true });
    if (!order) {
      return res.status(404).json({ message: 'Could not find a previous order with that reference and phone number.' });
    }
    res.json(myOrderDetails(order));
  } catch (err) {
    sendError(res, err);
  }
});

// Serve the existing HTML and assets alongside the API.
app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use(express.static(frontend));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Send valid JSON.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request is too large.' });
  }
  sendError(res, err);
});

async function start() {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  await Promise.all([Dish.init(), Order.init()]);
  await updateOrderStatuses();
  setInterval(() => updateOrderStatuses().catch(console.error), 60 * 1000).unref();
  const port = process.env.PORT || 5000;
  app.listen(port, '127.0.0.1', () => {
    console.log('MongoDB connected');
    console.log('Open http://localhost:' + port);
  });
}

if (require.main === module) {
  start().catch((error) => {
    const reason = error.code || error.cause?.code || error.name;
    console.error('Could not start. Check MONGO_URI and MongoDB access. Error type:', reason);
    process.exitCode = 1;
    mongoose.disconnect();
  });
}

module.exports = app;

