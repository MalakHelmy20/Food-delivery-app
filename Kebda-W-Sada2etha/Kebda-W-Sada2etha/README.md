# Kebda W Sada2etha

Kebda W Sada2etha is an Egyptian street-food menu and delivery site for Alexandria. Visitors browse dishes, add them to a cart, and place a cash-on-delivery order.

## Team members

| Name | Student ID | Main contribution |
| --- | --- | --- |
| Malak Ahmed Helmy Ibrahim | 2401241966 | Backend: orders and my-orders API, delivery areas, order validation helpers |
| Malak Ibrahim Abdo | 2401247500 | Backend: seed data, categories data, app setup, static serving and error handling |
| Malak Mohammed Attwan | 2401249952 | Frontend: cart and checkout pages |
| Mariem Attia Ahmed Hassan | 2401241486 | Backend: Express setup, MongoDB models, dishes and categories API |
| Mayar Abdelrasoul Mahmoud | 2401249889 | Frontend: category cards and menu pages |
| Moamen Elsayed Osman | 2401241220 | Frontend: manage page (manage.html and manage.js) |
| Maryam Ahmed Mohamed Ibrahim Elsayed | 2401246702 | Frontend: landing page |

## Tech stack

- Frontend — HTML, CSS, vanilla JavaScript, and the browser's Fetch API.
- Backend — Node.js, Express, MongoDB, and Mongoose. Nodemon restarts the development server when backend code changes.

## Run the project

Install Node.js (20 or newer) and use a running local MongoDB instance or a MongoDB Atlas database. In the `Backend` folder, copy `.env.example` to `.env` if it does not exist and set `MONGO_URI` to the connection string for your database. `PORT` defaults to 5000.

From the project folder, run:

```sh
cd Backend
npm install
npm run seed
npm run dev
```

Open [http://localhost:5000](http://localhost:5000), or the port set in `.env`. Express serves both the HTML and the API. Open the site through Express so the pages can use `fetch()`.

- **Browse and order** — Add dishes to your cart, enter your name, email, phone, area, and street, then submit the delivery form. Checkout shows the item subtotal, the area-based delivery fee, and the total.
- **My Orders** — View orders placed in the current browser. Edit or delete an order within 30 minutes of checkout. During preparation, call the restaurant on 03 4567 890 to cancel it. At 90 minutes from checkout, the order automatically shows Delivered and the edit and delete buttons disappear. Use the confirmation reference and checkout phone number to link an older order.
- The development server listens on the local machine. `/api/orders` shows order summaries. MongoDB Compass shows the full saved records.
- `npm run seed` adds any missing seed dishes from `Backend/data.js` and keeps existing dishes and orders. Run it to populate the menu initially. Restarting the server keeps edits, deletions, and orders in MongoDB.

## Project structure

- `Backend/server.js` — Express routes, database connection, and static frontend serving.
- `Backend/models/` — Mongoose models for dishes and orders.
- `Backend/categories.js` — Category names, pages, and the landing artwork for each category.
- `Backend/delivery-areas.js` — Delivery areas and demo fees in EGP.
- `Backend/data.js` and `Backend/seed.js` — Initial menu of 24 dishes and its database seeding script.
- `Frontend/` — Phase 1 pages and assets, plus `cart.html` and `my-orders.html`.
- `Frontend/js/api.js` — Shared fetch wrapper for the same-origin API.

## API routes

- `GET /api/categories` — List menu categories, landing images and links, and live dish counts.
- `GET /api/delivery-areas` — List available delivery areas and their fees.
- `GET /api/dishes` — List dishes. Optional `category` and `slug` query filters.
- `GET /api/dishes/:id` — Retrieve a dish by MongoDB ID.
- `POST /api/dishes` — Create a dish. Required fields are `slug`, `name`, `category`, `price`, and `description`. The category sets the page.
- `PUT /api/dishes/:id` — Update the supplied dish fields.
- `DELETE /api/dishes/:id` — Delete a dish.
- `GET /api/orders` — List saved order summaries, newest first.
- `POST /api/orders` — Save an order with `name`, `email`, `phone` (exactly 11 digits), `area`, `street`, and `items` containing each dish's `slug` and `quantity`. Optional fields are `notes` and `checkoutId`. The server verifies availability and calculates the item subtotal from MongoDB prices and the delivery fee from the selected area. The response includes the order reference, subtotal, delivery fee, total, and status. Retrying with the same checkout ID in the same browser returns the saved receipt.
- `GET /api/my-orders` — List orders associated with the current browser cookie.
- `PUT /api/my-orders/:id` — Edit a new order from the current browser within 30 minutes. Send its current `__v` as `version` along with the updated order details. Existing dishes keep the unit price from the order. Added dishes use the current menu price.
- `DELETE /api/my-orders/:id` — Delete a new order from the current browser within 30 minutes.
- `POST /api/my-orders/claim` — Link an older order using its `reference` and the `phone` used at checkout.

API errors use JSON with a `message` field. Invalid input returns 400, a missing record returns 404, and a duplicate dish slug returns 409.

## View the database in MongoDB Compass

Open Compass and add a connection using the `MONGO_URI` from your local `.env`. In the Databases sidebar, choose the database and open the `dishes` or `orders` collection, then select Documents to see the records.

## Screenshots

- Landing page — [Light](screenshots/landing-light.jpg) · [Dark](screenshots/landing-dark.jpg)
- Category listing — [Light](screenshots/listing-light.jpg) · [Dark](screenshots/listing-dark.jpg)
- Dish details — [Light](screenshots/dish-light.jpg) · [Dark](screenshots/dish-dark.jpg)
- Cart and checkout — [Light](screenshots/checkout-light.jpg) · [Dark](screenshots/checkout-dark.jpg)
- Manage page — [Light](screenshots/manage-light.png) · [Dark](screenshots/manage-dark.png)
