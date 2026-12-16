# Frontend

Start the Express server by following the [project README](../README.md), then open its localhost address. The frontend uses plain HTML, CSS, and JavaScript.

- `index.html` is the Phase 1 landing page. `js/landing.js` loads its category cards from the API and handles the reviews slider and delivery-area controls.
- `sandwiches.html`, `main-plates.html`, `sides.html`, and `desserts.html` use `js/menu.js` to load dishes for their own category.
- `dish.html?id=<slug>` uses `js/dish.js` to load the selected dish and add a quantity to the cart.
- `cart.html` uses `js/checkout.js` to show live dish prices, collect delivery information, and submit an order. `js/delivery.js` loads the same delivery areas and fees for checkout and order editing. `js/cart.js` stores dish slugs and quantities in the browser.
- `my-orders.html` uses `js/my-orders.js` to show this browser's orders. It shows how to contact the restaurant after 30 minutes and removes the order actions once the order shows Delivered at 90 minutes.
- `js/api.js` wraps the shared Fetch API calls. `js/theme.js` remembers the theme in the browser.
- `css/style.css` and `css/fonts.css` provide the shared theme and typography. The other stylesheets are organized by page.

