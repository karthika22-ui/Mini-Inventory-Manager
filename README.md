# Mini Inventory Manager

A modern, full-stack inventory management web application built with **React 19**, **Vite**, **Node.js**, **Express**, and **MongoDB Atlas (Mongoose)**. Designed for small shops, teams, and academic evaluations, it provides real-time stock visibility, smart automatic product categorization, category-based browsing, inline stock adjustments, and inventory valuation reports.

---

## Key Features

- **Real-Time Analytics Dashboard**
  - Displays live MongoDB metrics: **Total Products**, **Total Stock**, **Low Stock Products** (`1–5` units), and **Out of Stock Products** (`0` units).
  - Visualizes **Stock Distribution by Category**, **Stock Health Breakdown** (donut chart), and clickable **Category-Wise Inventory Summary** cards.
- **Smart Automatic Product Category Detection & Autocomplete**
  - Local, zero-cost product catalog and phrase/keyword-matching engine ([categoryCatalog.js](client/src/services/categoryCatalog.js)) — no external paid AI API required.
  - Typing a product name shows matching catalog suggestions (e.g., `Mouse` → `Electronics`, `Notebook` → `Stationery`, `Rice` → `Grocery`, `Donut` → `Food & Bakery`, `Milk` → `Dairy & Beverages`) and automatically populates the **Category** field.
  - Supports case-insensitive matching, plurals/variations (e.g., `wireless mouse`, `Basmati Rice`, `Chocolate Donuts`), manual category overrides, and a safe **`Other / Unclassified`** suggestion for unrecognized items.
- **Category-Based Product Browsing**
  - Browse products across 10 color-coded categories with distinctive icons and live MongoDB product counts:
    1. `Electronics`
    2. `Stationery`
    3. `Grocery`
    4. `Food & Bakery`
    5. `Dairy & Beverages`
    6. `Personal Care`
    7. `Clothing & Accessories`
    8. `Home & Kitchen`
    9. `Sports & Fitness`
    10. `Other / Unclassified`
  - Includes an **All Products** view, category-scoped search, and one-click return to all categories.
- **Full Product & Stock Management (CRUD)**
  - Add, view, edit, search, and delete products (with confirmation modal).
  - Inline `−` / `+` stock quantity steppers on product rows with automatic status updates (`0` = **Out of Stock**, `1–5` = **Low Stock**, `> 5` = **In Stock**).
  - Client-side and server-side validation rejecting blank fields, negative prices, negative/decimal quantities, and non-numeric values.
- **Inventory Reports**
  - Calculates total stock valuation, average unit price, low/out-of-stock replenishment queue with quick restock buttons, and category-wise valuation from live MongoDB data.
- **Responsive SaaS UI**
  - Blue + Indigo theme with custom SVG branding, sidebar navigation (collapsible drawer on tablet/mobile), shimmer loading skeletons, empty states, and status banners.

---

## Technologies Used

### Frontend (`client/`)
- **React 19** (functional components and hooks)
- **Vite 6** & `@vitejs/plugin-react` (dev server with `/api` proxy and production bundler)
- **CSS3** (custom responsive SaaS stylesheet, SVG icons & charts)

### Backend (`server/`)
- **Node.js** (ES Modules)
- **Express 4** (REST API & JSON error handling)
- **Mongoose 9** & **MongoDB Atlas** (cloud persistence & aggregation pipelines)
- **cors** & **dotenv**

---

## Project Folder Structure

```text
Inventry Manager/
├── client/                              # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg                  # Custom Blue/Indigo warehouse SVG favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── BrandLogo.jsx            # Custom logo & lettermark
│   │   │   ├── CategoryIcon.jsx         # Per-category SVG icons & accent badges
│   │   │   ├── ConfirmDialog.jsx        # Delete confirmation modal
│   │   │   ├── DashboardCards.jsx       # KPI stat cards with skeletons
│   │   │   ├── ProductForm.jsx          # Add/Edit form with autocomplete & smart detection
│   │   │   ├── ProductTable.jsx         # Responsive table, thumbnails, & stock steppers
│   │   │   ├── Sidebar.jsx              # Desktop sidebar & mobile drawer navigation
│   │   │   ├── StatusBanner.jsx         # Success, error, and info notifications
│   │   │   └── StockBadge.jsx           # In Stock / Low Stock / Out of Stock pills
│   │   ├── pages/
│   │   │   ├── CategoriesPage.jsx       # 10-category directory with live DB counts
│   │   │   ├── DashboardPage.jsx        # Analytics charts & category breakdown
│   │   │   ├── ProductsPage.jsx         # Category filter cards, search, & product list
│   │   │   └── ReportsPage.jsx          # Stock valuation & replenishment queue
│   │   ├── services/
│   │   │   ├── api.js                   # Single REST API client helper
│   │   │   ├── categoryCatalog.js       # Catalog, keyword rules, & theme metadata
│   │   │   └── productHelpers.js        # Stock status, currency format, & form validation
│   │   ├── App.jsx                      # App state, routing, & coordinated API refresh
│   │   ├── index.css                    # Responsive Blue + Indigo SaaS stylesheet
│   │   └── main.jsx                     # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js                   # Dev server (port 5173) & /api proxy to :5000
├── server/                              # Node.js + Express backend
│   ├── config/
│   │   └── db.js                        # MongoDB Atlas connection & Windows DNS SRV fallback
│   ├── controllers/
│   │   ├── dashboardController.js       # Aggregation for metrics & categorySummary
│   │   └── productController.js         # CRUD, ?search=, & ?category= query handlers
│   ├── models/
│   │   └── Product.js                   # Mongoose schema, validations, & stockStatus virtual
│   ├── routes/
│   │   ├── dashboardRoutes.js           # /api/dashboard route
│   │   └── productRoutes.js             # /api/products routes
│   ├── package.json
│   └── server.js                        # Express server entry point & error middleware
├── .env.example                         # Environment variable template (placeholders only)
├── .gitignore                           # Excludes node_modules, .env, dist, and logs
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ (tested with Node.js v24) and **npm**
- **MongoDB Atlas** account with a running cluster, database user, and your IP address allowed under **Security → Network Access** (or a local MongoDB instance)

---

## Installation & Setup

### 1. Install Dependencies

Install backend and frontend packages separately:

```bash
cd server
npm install

cd ../client
npm install
```

### 2. Configure Environment Variables (MongoDB Atlas)

Create a local `server/.env` file based on `.env.example` (never commit `.env` files to Git):

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/mini_inventory_manager?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
LOW_STOCK_THRESHOLD=5
```

Replace `<username>`, `<password>`, and `<cluster-url>` with your MongoDB Atlas database user credentials and cluster hostname.

> **Notes on MongoDB Atlas Configuration:**
> - If your password contains URL-reserved characters (`@`, `:`, `/`, `?`, `#`, `%`), URL-encode them before placing them in `MONGODB_URI`.
> - Ensure your current public IPv4 address is added to **MongoDB Atlas → Security → Network Access**.
> - `server/config/db.js` automatically handles Windows `mongodb+srv://` DNS fallback if Node's `c-ares` resolver defaults to loopback DNS (`127.0.0.1` / `::1`).
> - `server/server.js` loads `server/.env` first and falls back to a root `.env` if present.
> - Optionally set `VITE_API_BASE_URL` in `client/.env` if deploying frontend and backend separately; during local development, `client/vite.config.js` proxies `/api` requests to `http://localhost:5000` automatically.

---

## Running Locally

Open two terminals from the project root:

**Terminal 1 — Start the Express Backend (`server/`):**

```bash
cd server
npm run dev
```

*(For non-watch production startup, run `npm start` inside `server/`.)*

You should see:
```text
MongoDB connected (mini_inventory_manager)
Server listening on port 5000
```

**Terminal 2 — Start the React + Vite Frontend (`client/`):**

```bash
cd client
npm run dev
```

Open **`http://localhost:5173/`** in your browser.

### Frontend Production Build & Preview

From `client/`:

```bash
npm run build
npm run preview
```

---

## API Endpoint Documentation

Base URL (local): `http://localhost:5000/api` (proxied at `/api` in Vite dev mode).

| Method | Endpoint | Purpose | Success Response | Error Responses |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | API health check | `200` `{ status, message }` | — |
| `GET` | `/api/products` | List products; supports optional `?search=` (name) and `?category=` filters | `200` Array of product objects | `500` |
| `GET` | `/api/products/:id` | Get a single product by MongoDB `_id` | `200` Product object | `404` if not found |
| `POST` | `/api/products` | Create a new product | `201` Created product object | `400` validation error |
| `PUT` | `/api/products/:id` | Update product details or stock quantity | `200` Updated product object | `400` invalid input/ID, `404` not found |
| `DELETE` | `/api/products/:id` | Delete a product by ID | `200` `{ message, id }` | `404` if not found |
| `GET` | `/api/dashboard` | Get inventory totals and category-wise breakdown | `200` `{ totalProducts, totalStock, lowStockCount, outOfStockCount, categorySummary }` | `500` |

### Product Schema & Validation Rules

Stored in MongoDB collection **`products`**:

- `name`: String, required, trimmed, `2–80` characters
- `category`: String, required, trimmed, `2–50` characters
- `price`: Number, required, finite, `>= 0`
- `quantity`: Number, required, whole integer, `>= 0`
- `createdAt`, `updatedAt`: Dates, managed automatically by Mongoose timestamps
- `stockStatus` *(computed virtual, not stored in DB)*:
  - `quantity === 0` → `Out of Stock`
  - `1 <= quantity <= LOW_STOCK_THRESHOLD` (default `5`) → `Low Stock`
  - `quantity > LOW_STOCK_THRESHOLD` → `In Stock`

---

## Verification & Acceptance Test Steps

1. Start both servers (`server`: `npm run dev`, `client`: `npm run dev`) and confirm `MongoDB connected (mini_inventory_manager)`.
2. Open **Add Product** and test smart categorization & autocomplete:
   - Type `Mouse` → auto-detects `Electronics`
   - Type `Notebook` → auto-detects `Stationery`
   - Type `Rice` → auto-detects `Grocery`
   - Type `Donut` → auto-detects `Food & Bakery`
   - Type an unknown name → suggests `Other / Unclassified` (editable via dropdown)
3. Verify validation by submitting blank fields, negative price, negative quantity, decimal quantity, and non-numeric values (all rejected with field-level errors).
4. Create products with quantities `0`, `3`, and `10` and verify `Out of Stock`, `Low Stock`, and `In Stock` statuses.
5. Test inline `−` / `+` stock quantity updates, Edit modal updates, and Delete confirmation.
6. Test **Categories** and **All Products** category filtering combined with name search (`?category=...&search=...`).
7. Verify **Dashboard** KPI cards, analytics charts, and **Inventory Reports** reflect live database totals and persist after browser refresh and server restart.
8. Verify responsive layout on desktop, tablet, and mobile viewports with zero console/server errors.

---

## CodeZero AI-Assisted Development & Verification

CodeZero was used for the following activities:

1. **Architecture analysis** — Analysis/review of the React frontend, Node.js and Express backend, MongoDB Atlas integration, project structure, and frontend-to-backend API communication.
2. **Backend code review** — Analysis/review of `productRoutes.js`, `productController.js`, the Mongoose product model, validation behavior, CRUD operations, search, category filtering, and error handling. Potential risks and improvements were identified for review.
3. **Frontend code review** — Analysis/review of application state, the product form, product table, dashboard, category handling, reports, API communication, loading behavior, validation, and error presentation. Potential UI and functional issues were identified for review.
4. **Testing checklist preparation** — Preparation of separate manual and automated testing checklists for product CRUD, search, category filtering, stock adjustment, dashboard metrics, validation, and API error handling.
5. **CORS origin allowlist implementation** — Updated [server/server.js](server/server.js) with a project-specific origin policy that allows localhost development, the production Vercel domain, approved Vercel preview deployments, and an optional `CLIENT_URL` value while rejecting unapproved origins.

---

## Testing and Verification Results

### Frontend Production Build

- The initial `npm run build` attempt failed because Vite dependencies were not installed.
- Frontend dependencies were installed successfully with `npm install`.
- The final `npm run build` passed.
- Vite transformed 45 modules.
- The build completed in 4.87 seconds.

### Live API Testing

Live smoke testing was performed against `https://mini-inventory-manager.onrender.com`:

- `GET /api/health` — `200`
- `GET /api/products` — `200`
- `GET /api/dashboard` — `200`
- `POST /api/products` — `201`
- `GET /api/products/:id` — `200`
- `PUT /api/products/:id` — `200`
- Search for the temporary product — `200`
- `DELETE /api/products/:id` — `200`
- `GET` the deleted product — `404`, confirming deletion

The clearly identifiable temporary test product was deleted successfully after testing.

The project currently has no automated test suite. No automated test suite was executed.

### Independent CORS Verification

- `node --check server/server.js` passed.
- CORS smoke tests passed for:
  - `http://localhost:5173`
  - `https://mini-inventory-manager-five.vercel.app`
  - The main Vercel preview origin
  - A project-specific Vercel deployment preview origin
- An unapproved origin received an HTTP `200` response but no `Access-Control-Allow-Origin` header, so browsers block cross-origin access.

---

## Screenshots and Demo

Screenshots: Add application screenshots here.

**Production demo:** [https://mini-inventory-manager-five.vercel.app/](https://mini-inventory-manager-five.vercel.app/)

---

## Known Scope & Limitations (v1.0)

- Single-workspace application without user accounts, login, or role-based access control (intentionally out of scope for v1.0).
- Smart category detection uses a deterministic local catalog and keyword rules rather than an external paid AI service; custom or niche product names default to `Other / Unclassified` unless manually assigned.
- Inventory Reports valuation is calculated from current unit price × quantity in MongoDB (no historical audit trail or invoice tracking in v1.0).
- ## Project Screenshots

### 1. CodeZero Architecture Analysis

![Architecture Analysis 1](./ARCHITECTURE1.png)

![Architecture Analysis 2](./ARCHITECTURE2.png)

### 2. CodeZero Backend Code Review

![Backend Code Review 1](./BACKEND%20CODE%20REVIEW1.png)

![Backend Code Review 2](./BACKEND%20CODE%20REVIEW2.png)

### 3. CodeZero Frontend Code Review

![Frontend Code Review 1](./FRONTEND%20CODE%20REVIEW1.png)

![Frontend Code Review 2](./FRONTEND%20CODE%20REVIEW2.png)

### 4. Frontend Production Build Verification

![Build Success](./BuildSuccess.png)

### 5. Live API Smoke Test Verification

![API Test 1](./API-Test%201.png)

![API Test 2](./API-Test2.png)

![API Test 3](./API-Test3.png)

### 6. CORS Code Verification

![CORS Verification 1](./CORS_Verification1.png)

![CORS Verification 2](./CORS_Verification2.png)

### 7. Application Dashboard

![Dashboard](./Dashboard.png)

### 8. Product Management

![Products](./products.png)

### 9. Product Categories

![Product Categories](./product%20catagery.png)

### 10. Inventory Reports

![Reports](./Reports.png)
---

## Production Demo

https://mini-inventory-manager-five.vercel.app/

## GitHub Repository

https://github.com/karthika22-ui/Mini-Inventory-Manager
