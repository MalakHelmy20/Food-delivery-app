# Backend

See the [project README](../README.md) for setup, team contributions, the list of API routes, and screenshots.

- `server.js` connects to MongoDB, handles the API, and serves the frontend.
- `models/Dish.js` defines menu dishes.
- `models/Order.js` defines delivery orders, including the dish prices and quantities at order time.
- `categories.js` maps each menu category to its HTML page and landing card image.
- `data.js` contains the 24 starting dishes. `npm run seed` adds missing seed dishes and keeps existing records.

