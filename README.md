# GameHub — Digital Games Store & Management

A responsive digital game storefront and operations console built with Node.js, vanilla JavaScript, and SQLite. Customers can discover PC games, compare prices, platforms, and system requirements, place orders, record a demo payment method, and receive activation keys in their library. Admins and permissioned employees manage the catalog, suppliers, key stock, orders, payments, and reports.

## Start the website

1. Install Node.js 22.5 or newer.
2. Open a terminal in this folder and run `npm start` (or `node server.js`).
3. Visit [http://localhost:3000](http://localhost:3000).

Set `PORT` to use another local port. SQLite creates `digital-games.sqlite` in this folder at first launch. Back up that file to preserve store data. Sample users, catalog entries, suppliers, keys, and one completed order are added only when the database is first created.

## Publish the website preview

The `public` folder contains the browser page. A GitHub Actions workflow in `.github/workflows/pages.yml` publishes that folder to GitHub Pages when you push to `main`.

1. Create an empty GitHub repository named `digital-games-store` (skip adding a README, license, or `.gitignore` on GitHub).
2. From PowerShell, open this project folder and run:

   ```powershell
   git init -b main
   git add .
   git status
   git commit -m "Initial GameHub store"
   git remote add origin https://github.com/YOUR-USERNAME/digital-games-store.git
   git push -u origin main
   ```

3. Before committing, confirm `git status` does not list any `.sqlite` database files. The included `.gitignore` excludes those files and environment secrets.
4. On GitHub, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
5. When the Actions workflow succeeds, open its deployment URL. The usual project URL is `https://YOUR-USERNAME.github.io/digital-games-store/`.

GitHub Pages serves static files. The current GameHub page stores its demo state in each visitor's browser, so different visitors do not share orders or inventory. GitHub Pages does not run `server.js` or SQLite. For shared accounts and data, deploy the Node server to a web host instead, connect the page to its API, and configure persistent storage. The server accepts `PORT` and `DB_PATH`; on Render, for example, attach a disk mounted at `/var/data` and set `DB_PATH=/var/data/digital-games.sqlite`. Render's default filesystem is temporary and persistent disks require a paid web service ([Render deployment guide](https://render.com/docs/web-services), [disk documentation](https://render.com/docs/disks)).

## Demo accounts

| Role | Username | Password |
| --- | --- | --- |
| Web store admin (**Admin login** on the site) | `rohit` | `admin123!` |
| Administrator | `rohit` | `test123!` |
| Employee | `saurav` | `test123!` |
| Employee (catalog and orders) | `sumit` | `test123!` |
| Customer | `ashwani` | `test123!` |

The other accounts are local demo credentials for the Node API. Do not expose them on a public backend; replace them before deploying `server.js` for shared use. The web store uses only the first account; customers shop without one. That login is simulated: it runs in the browser and the password is readable in `public/app.js`, so never reuse a real password there.

## Web store payment demo

1. **Customer:** check out with eSewa or Khalti. The order is saved as **Pending** and a QR code appears, valid for 5 minutes.
2. **Phone:** scan the code. The GameHub Demo Wallet opens with the order and amount. Enter the demo PIN `1234` and tap **Pay**.
3. **Store:** the checkout page updates by itself. A paid order becomes **Paid, awaiting key** and its stock is reserved.
4. **Admin:** log in, open **Orders**, choose **Check payment**, compare the payment reference and amount, then select **Send key to customer**. Only paid orders have this button.
5. **Customer:** the order is **Completed** and the key is visible in Orders.

To show a failed payment, enter any other PIN, spend more than the wallet's balance, or let the code expire. The wallet starts with $500 and resets when the server restarts. Card payment uses the test numbers shown on the page and follows the same steps 3 to 5.

The phone must reach this computer: run `npm start`, put both on the same Wi-Fi (or connect the laptop to the phone's hotspot), and allow Node.js through Windows Firewall if asked. Guest and campus Wi-Fi often block devices from reaching each other. If the QR code has the wrong address, set `PUBLIC_URL`, for example `http://192.168.1.20:3000`. QR payment does not work on GitHub Pages, which cannot run `server.js`; the test card does.

Orders live in the browser that placed them, so log in as admin in the same browser. A second tab works and both stay in step. Run `npm test` to check the payment rules.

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

All prices and sample data are illustrative and shown in USD. Checkout is a local demo: it records the selected payment method but does not charge a payment card or connect to a payment processor. See [Web store payment demo](#web-store-payment-demo) for how orders are paid and keys are sent. Replace demo data and configure a payment provider before accepting real orders.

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
