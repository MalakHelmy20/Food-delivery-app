// The second collection: an order the visitor creates from the cart
const mongoose = require('mongoose');

// one line of the order: which dish, how many, and its price
const orderItemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  phone: { type: String, required: true, match: /^[0-9]{11}$/ },
  address: { type: String, required: true, maxlength: 300 },
  // Orders placed before area-based delivery only have an address and total.
  email: { type: String, maxlength: 254 },
  area: { type: String },
  street: { type: String, maxlength: 250 },
  items: { type: [orderItemSchema], required: true }, // the cart
  subtotal: { type: Number, min: 0 },
  deliveryFee: { type: Number, min: 0 },
  total: { type: Number, required: true },       // the total in EGP
  notes: { type: String, default: '', maxlength: 500 },
  checkoutId: { type: String, unique: true, sparse: true, select: false },
  ownerKey: { type: String, index: true, select: false }, // hash of the customer's browser cookie
  status: { type: String, default: 'new' },      // new, cooking, delivered
  createdAt: { type: Date, default: Date.now }
});

orderSchema.index({ status: 1, createdAt: 1 });

module.exports = mongoose.model('Order', orderSchema);
