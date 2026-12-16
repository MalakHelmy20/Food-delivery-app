// Run with: npm run seed
// Add the dishes from data.js without replacing dishes already in MongoDB.
require('dotenv').config({ path: require('node:path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const Dish = require('./models/Dish');
const dishes = require('./data');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log('MongoDB connected');

    await Dish.init();
    for (const dish of dishes) await new Dish(dish).validate();
    const result = await Dish.bulkWrite(dishes.map((dish) => ({
      updateOne: { filter: { slug: dish.slug }, update: { $setOnInsert: dish }, upsert: true }
    })));
    console.log(`${result.upsertedCount} dishes added. Existing dishes were kept.`);
  } catch (err) {
    console.error(err.name === 'MongooseServerSelectionError'
      ? 'Could not connect. Check MONGO_URI and access to the MongoDB database.'
      : 'Seed error: ' + err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
