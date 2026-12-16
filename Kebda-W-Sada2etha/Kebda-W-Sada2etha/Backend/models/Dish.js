// The main collection: the dishes shown on the site
const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, trim: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true },           // Sandwiches, Main Plates, Sides & Drinks, Desserts
  page: { type: String, required: true },               // the page this dish is listed on, e.g. sandwiches.html
  price: { type: Number, required: true, min: 0, max: 1000000 },
  description: { type: String, required: true, trim: true }, // the one line shown on the card
  long: { type: String, default: '' },                  // the paragraph shown on the dish page
  image: { type: String, default: '', trim: true, match: /^(?:images\/[\w./-]+|https:\/\/\S+)$/i },
  calories: { type: Number, default: 0, min: 0 },
  prep: { type: Number, default: 0, min: 0 },           // minutes
  serves: { type: String, default: '1' },
  portion: { type: String, default: '' },
  portionLabel: { type: String, default: 'Portion' },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviews: { type: Number, default: 0, min: 0 },
  ingredients: { type: [String], default: [] },
  allergens: { type: [String], default: [] },
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model('Dish', dishSchema);
