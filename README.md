# Vaultkey — Digital Games Store & Management

A responsive digital game storefront and operations console built with Node.js, vanilla JavaScript, and SQLite. Customers can discover PC games, compare prices, platforms, and system requirements, place orders, record a demo payment method, and receive activation keys in their library. Admins and permissioned employees manage the catalog, suppliers, key stock, orders, payments, and reports.

## Start the website

1. Install Node.js 22.5 or newer.
2. Open a terminal in this folder and run `npm start` (or `node server.js`).
3. Visit [http://localhost:3000](http://localhost:3000).

Set `PORT` to use another local port. SQLite creates `digital-games.sqlite` in this folder at first launch. Back up that file to preserve store data. Sample users, catalog entries, suppliers, keys, and one completed order are added only when the database is first created.

## Demo accounts

| Role | Username | Password |
| --- | --- | --- |
| Administrator | `admin` | `Admin123!` |
| Employee | `jordan` | `Staff123!` |
| Employee (catalog and orders) | `elena` | `Staff123!` |
| Customer | `maya` | `Player123!` |
| Customer | `alex` | `Player123!` |

New public registrations always receive the Customer role. An administrator can create employee accounts and set permissions for catalog management, inventory, order/payment management, and reports.

## Included modules

- **Authentication and profiles:** customer registration, email or username login, profile editing, scrypt password hashes, and expiring HttpOnly session cookies.
- **Roles and permissions:** Admin, Employee, and Customer roles; admins can assign employee access to catalog, inventory, orders/payments, and reports.
- **Game catalog:** searchable, filterable listings with descriptions, publishers, categories, prices, supported platforms, and minimum/recommended system requirements.
- **Shopping cart and checkout:** multi-game carts, stock checks, and payment method records for card, digital wallet, bank transfer, or store credit.
- **Activation key delivery:** keys are assigned atomically after successful checkout and shown in the customer library; sold keys are masked in the employee inventory view.
- **Catalog administration:** create and edit game listings, manage categories, and hide or restore listings while retaining order history.
- **Supplier and key inventory:** maintain suppliers, import keys in batches, track available/sold/revoked status, and revoke unused keys.
- **Orders and payments:** review customer orders, record pending payments, cancel or refund orders, and track key fulfillment.
- **Sales and inventory reports:** paid revenue, order counts, key stock, low-stock titles, sales by game, and payment-method totals.

All prices and sample data are illustrative and shown in USD. Checkout is a local demo: it records the selected payment method but does not charge a payment card or connect to a payment processor. Replace demo data and configure a payment provider before accepting real orders.

## Design and implementation notes

- SQLite foreign keys and write transactions protect linked records and stock updates. Passwords are salted and hashed with Node's `scrypt`; passwords are never stored in plain text.
- Sessions expire after seven days and are invalidated on logout or password change. Cookies use `HttpOnly` and `SameSite=Lax`; production mode adds `Secure`.
- Payment actions are **records only**. The app does not charge cards or connect to a payment processor. A real gateway requires provider credentials and a server-side integration.
- Email verification, password reset delivery, profile photo uploads, cloud hosting, backups, tax configuration, and external payment processing need separately configured services and are not included.
- Catalog inventory and order totals are queried from SQLite; checkout runs in a write transaction so keys are not assigned twice.
- Google Fonts are an optional visual enhancement; the UI falls back to system fonts when offline.
- For a public deployment, use HTTPS, secure the admin credentials, add CSRF protection and rate limiting, configure automated backups, and review privacy and retention requirements.

## Manual workflow checklist

These are suggested hands-on checks for the digital game store.

1. Browse the catalog anonymously; search by title, filter by category or platform, and sort by price.
2. Open a game detail view and review its description, supported platforms, and system requirements.
3. Sign in as a customer, add multiple games to the cart, complete demo checkout, and confirm keys appear in the order and library views.
4. Try to order more keys than the available stock and confirm checkout refuses the order.
5. Sign in as an admin and add or edit a game and category; confirm the listing appears in the customer catalog.
6. Add a supplier and a batch of activation keys, then confirm stock counts and low-stock reporting update.
7. Review an order and its payment record as an admin or permitted employee; record a pending payment or cancel/refund an order.
8. Create an employee with limited permissions and confirm the employee only sees permitted management sections.
9. Review sales by game, payment methods, total revenue, and key inventory in Reports.
10. Update the profile and sign out; confirm protected account views require sign-in.

## Usability evaluation worksheet

Use about 5–6 participants (customers, store admins, and employees), allowing 20–25 minutes per session. Record actual observations; do not fill in expected results as though they were measured.

### Session record

| Field | Notes |
| --- | --- |
| Participant code / role | |
| Date | |
| Device / screen size | |
| Overall satisfaction (1–5) | |
| General comments | |

### Task observations

| Task | Completed? | Time | Errors / assistance | Participant comments |
| --- | --- | --- | --- | --- |
| Register an account and sign in | | | | |
| Update profile and change password | | | | |
| Browse, search, and filter the game catalog | | | | |
| Compare game details and system requirements | | | | |
| Add games to the cart and complete checkout | | | | |
| Find and copy an activation key in the library | | | | |
| Admin: add a game and organize categories | | | | |
| Admin: add supplier keys and check stock | | | | |
| Employee: manage orders with assigned access | | | | |
| Admin: review sales and inventory reports | | | | |
| Sign out and return to the catalog | | | | |

Summarize completion rate, median task time, common errors, navigation clarity, accuracy, reliability, and satisfaction after collecting participant observations.
