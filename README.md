# GameHub: Digital Games Store

GameHub is a demo store for PC game activation keys. Customers browse 100 games, pay by scanning a QR code, and receive their keys after staff have checked the payment. Admins and employees manage games, suppliers, keys, orders and reports.

**Live site:** https://digital-games-2gku.onrender.com

> This is a student project. Payments are simulated and no real money is taken. Never enter a real card number, PIN or password.

## Features

**Customers**

- Browse 100 games with a featured slideshow, search, filters, sorting, and grid, list or compact views with 20 games per page
- See the price, discount, stock, and minimum and recommended PC requirements for a game
- Save games to a wishlist and buy several at once from the cart
- Pay with a simulated eSewa or Khalti QR code, or a test card
- Follow their own orders, copy their activation keys and see how to redeem them

**Staff**

What an employee sees depends on the permissions an admin gives them.

| Permission | Allows |
| --- | --- |
| View reports | Revenue, orders, keys sold, best sellers, payment methods and low stock, with a sales report to download as a spreadsheet (CSV) |
| Manage games and categories | Add, edit and delete games, categories and platforms |
| Manage suppliers and keys | Add and edit suppliers, restock keys, and trace each key to its game, supplier and order |
| Manage orders and payments | Check the payment for each order, then send the key |

Managers start with all four. Moderators start with games and orders. Admins have everything, and only they can manage employees and reset the demo data.
The layout works on phones and desktops, supports keyboard use, and respects the reduced-motion setting.

## Built with

- **Website:** HTML, CSS and plain JavaScript, with no framework
- **Server:** Node.js with its built-in HTTP server and SQLite, with no npm packages to install

## Run it on your computer

1. Install Node.js 22.5 or newer.
2. Open a terminal in this folder and run:

   ```powershell
   npm start
   ```

3. Open http://localhost:3000.

## How an order works

| Step | Who | What happens | Order status |
| --- | --- | --- | --- |
| 1 | Customer | Enters a name and email, checks out and gets a QR code, valid for 5 minutes | Pending |
| 2 | Customer | Scans it with a phone, enters the demo PIN and taps **Pay** | Pending |
| 3 | Server | Accepts or refuses the payment, and the store page updates by itself | Paid, needs key |
| 4 | Staff | Opens **Orders**, selects **Check payment**, then **Send key to customer** | Completed |
| 5 | Customer | Gets a notification on **Orders**, then sees the activation key and how to redeem it there | Completed |

Keys can only be sent for paid orders. Customers see step 3 as "Paid, awaiting key". If a payment fails, the order stays Pending and the customer can try again.

### Try the payment

- **Successful payment:** enter the demo PIN `1234`.
- **Failed payment:** enter any other 4-digit PIN, spend more than the wallet balance, or let the QR code expire.
- **Test card:** `4242 4242 4242 4242` is approved and `4000 0000 0000 0002` is declined. Use any future date and any CVC.

The demo wallet starts with $500, is shared by everyone using the same server, and refills when the server restarts.

### Scan with a phone

- **Live site:** works from any network.
- **Your computer:** the phone must be on the same Wi-Fi, or the computer must use the phone's hotspot. Allow Node.js through Windows Firewall if asked. Campus and guest Wi-Fi often block this.

### Show the customer and staff together

Orders are saved in the browser that placed them. Open the store in two tabs of the same browser, log in as staff in one, and both tabs stay up to date.

## Demo accounts

| Used for | Username | Password |
| --- | --- | --- |
| **Staff login** on the website: admin | `rohit` | `admin123!` |
| **Staff login** on the website: manager | `saurav` | `test123!` |
| **Staff login** on the website: moderator | `sumit` or `ashwani` | `test123!` |
| Server API: administrator | `rohit` | `test123!` |
| Server API: employee | `saurav` | `test123!` |
| Server API: employee (catalog and orders) | `sumit` | `test123!` |
| Server API: customer | `ashwani` | `test123!` |

Customers don't need an account on the website. When an admin adds an employee, the form shows a generated password for them. These passwords are public, so never reuse them anywhere else.

## Project files

| File | Purpose |
| --- | --- |
| `server.js` | Serves the website, runs the demo wallet and contains the SQLite API |
| `public/index.html` | Main page |
| `public/app.js` | Store and admin screens, game catalog, cart and orders |
| `public/app.css` | Design and layout |
| `public/pay.html` | Phone wallet page opened by the QR code |
| `public/qr.js` | Creates the QR codes |
| `public/specs.js` | PC requirements for the games |
| `scripts/update-specs.mjs` | Fetches missing PC requirements from Steam |
| `test/payment.test.mjs` | Payment tests |
| `test/store.test.mjs` | Saved data, key tracking and staff access tests |
| `test/api.test.mjs` | Server API tests for employee names and edited games |
| `testing/GameHub-test-matrix.xlsx` | Test matrix: unit, integration, system and user acceptance test cases with inputs, expected and actual outputs |
| `design/` | UML diagrams: use case, class, and an activity and a sequence diagram for each user story (SVG, PNG and PDF) |
| `design/staruml/` | The same diagrams as StarUML projects that can be edited |

After adding games to the catalog in `public/app.js`, run `node scripts/update-specs.mjs` to fetch their PC requirements.

## Tests

```powershell
npm test
```

The tests cover successful payments, wrong PINs, low balance, and cancelled or invalid payments. They also check that older saved data is upgraded correctly and that deactivated employees lose access.

## Settings

All of these environment variables are optional.

| Variable | Purpose |
| --- | --- |
| `PORT` | Server port. The default is 3000. |
| `DB_PATH` | Location of the SQLite database. The default is `digital-games.sqlite` in this folder. |
| `PUBLIC_URL` | Address used in QR codes, if the automatic one is wrong. Example: `http://192.168.1.20:3000` |
| `NODE_ENV` | Set to `production` to send API login cookies over HTTPS only. |

## Deploy

The site needs a host that runs Node.js, such as Render. Use `npm start` as the start command. The server creates its database on first start. To keep that database between deployments, attach a persistent disk and point `DB_PATH` to it.

A static host such as GitHub Pages can show the `public` folder, but QR payments won't work there because they need `server.js`.

## Current limits

- Website data, including orders, stock and games, is stored in each visitor's browser. Different visitors and devices don't share it.
- The website's staff login and permissions run in the browser, and employee passwords are stored there as plain text. They are a demonstration and not real security.
- The activation keys are generated samples and can't be redeemed.
- `server.js` also has an API with accounts, hashed passwords, roles and SQLite storage. The website doesn't use it yet, and its sample catalog has 50 games.
- Real sales would need a payment provider, with orders and admin access checked on the server.

## Usability test worksheet

Aim for 5 or 6 participants, with 20 to 25 minutes each. Record only what you observe.

**Session**

| Field | Notes |
| --- | --- |
| Participant code and role | |
| Date | |
| Device and screen size | |
| Overall satisfaction (1 to 5) | |
| Comments | |

**Tasks**

| Task | Completed? | Time | Errors or help needed | Comments |
| --- | --- | --- | --- | --- |
| Find a game using search and filters | | | | |
| Check a game's PC requirements | | | | |
| Add games to the cart and check out | | | | |
| Scan the QR code and pay | | | | |
| Retry after a failed payment | | | | |
| Admin: log in and find a paid order | | | | |
| Admin: check the payment and send the key | | | | |
| Customer: find and copy the key | | | | |
| Admin: add a game and restock keys | | | | |
| Admin: read the sales report | | | | |
