# NEXORA ERP

World-class enterprise ERP — responsive web app (PWA, installable on Android/desktop),
English / বাংলা / العربية (RTL), multi-currency, multi-company, multi-branch.

## Run / Deploy (Render free, like Smart Bazar ERP)
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Environment: `DATABASE_URL` (Neon PostgreSQL connection string — permanent cloud data;
  without it, temporary SQLite), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`.

## Demo logins (change before real use — Settings → Users)
| Role | Email | Password |
|---|---|---|
| Super Admin | admin@nexora.erp | Admin@123 |
| Business Owner | owner@nexora.erp | Owner@123 |
| Accountant | accounts@nexora.erp | Accounts@123 |
| Sales Employee | sales@nexora.erp | Sales@123 |
| HR Manager | hr@nexora.erp | Hr@12345 |

## Architecture
- **Frontend:** Next.js 14 / React 18, premium SaaS UI (green/white/dark), sidebar +
  mobile bottom navigation, light/dark mode, PWA manifest + service worker.
- **Backend:** Node.js REST API — `POST/GET/DELETE /api/login`, `GET/POST /api/data`,
  `GET /api/health`. Secure httpOnly session cookie, role-based permissions enforced
  in UI + reset restricted server-side to Super Admin / Business Owner.
- **Database:** PostgreSQL (Neon) when `DATABASE_URL` is set, else SQLite.
  The whole workspace is one versioned JSON document in a `kv` table
  (`k TEXT PRIMARY KEY, v TEXT, updated_at`) — this is the honest single-tenant
  foundation. For multi-tenant SaaS sale, split into normalized tables:
  companies, branches, users, roles, permissions, products, warehouses,
  stock_moves, parties (customers/suppliers), documents (sales/purchase headers),
  document_lines, payments, accounts, journal_entries, employees, attendance,
  leaves, payroll, leads, campaigns, boms, production_orders, audit_logs —
  each row carrying `company_id` + `branch_id`.
- **Offline sync foundation:** workspace cached in localStorage, changes queued
  while offline and auto-synced on reconnect; service worker caches the app shell.
- **Android:** install the PWA from Chrome (Add to Home screen) today; a Play Store
  build can wrap the same app (TWA) or be rebuilt in Flutter/React Native against
  the same REST API.

## Modules (all working CRUD, connected calculations)
Dashboard KPIs & charts · POS (barcode scan, cart, VAT, discount, change) ·
Sales (invoices/orders/quotations/returns, due tracking, WhatsApp share, Tax Invoice print/PDF) ·
Purchase (invoices/orders/returns, supplier dues) · Inventory (products, barcode/QR,
categories, warehouses, transfers, stock in/out, batch/serial/expiry, low-stock alerts) ·
Accounting (chart of accounts, journal/general ledger, payments, expenses, income,
receivable/payable, VAT) · HR & Payroll (employees, departments, attendance, leave,
one-click monthly payroll) · CRM (leads, follow-ups, campaigns, customer groups) ·
Manufacturing (BOM, production orders, finished-goods stock) ·
Reports (daily/weekly/monthly, P&L, balance sheet, cash flow, VAT, inventory,
employee, custom CSV/Excel export, print/PDF) · AI Assistant (rule-based forecast,
stock-out prediction, Q&A — honestly not an external AI model) ·
Settings (company, currency, business type, users, role permission matrix,
branches/companies, backup/restore JSON, audit log).

## Honest limits / production SaaS next steps
- Single-tenant workspace document; multi-tenant isolation + normalized schema above.
- WhatsApp/Email auto-send needs WhatsApp Business API / SMTP credentials
  (manual WhatsApp share works now).
- 2FA, field-level encryption, automated cloud backups need an auth provider/KMS.
- UAE FTA e-invoicing needs an accredited service provider.
- Passwords for workspace users are stored in the workspace document — hash them
  (bcrypt) when moving to the normalized multi-tenant schema.

## Test it
1. Log in as Super Admin → Dashboard KPIs should show demo figures.
2. POS → tap products / type a barcode + Enter → Complete Sale → stock decreases,
   invoice appears in Sales, payment + journal are created.
3. Sales → Quotation → "→ Invoice" converts and deducts stock.
4. Switch language to বাংলা / العربية (RTL) from the top bar.
5. Log in as sales@nexora.erp → only permitted modules appear.
6. Settings → Backup JSON, then Restore it. Reports → export CSV.

## Update v1.1 (2026-12-26)
- **A4 bill fixed:** invoice preview is an exact A4 sheet (210×297mm); Print/PDF uses
  `@page A4` and prints only the bill. POS checkout → "Print A4 Bill" button.
- **Animated dashboard:** Kerfa-style dark-glass pipeline board (Sales / Purchase / CRM
  sliding pill tabs, staggered cards, count-up totals), animated KPIs and menus.
- **Any theme colour:** top-bar 🎨 colour picker + Settings → Appearance (12 presets +
  custom colour picker); whole app, dashboard and bill recolour. Background designs:
  Gradient Mesh / Dot Pattern / Dark Glass / Plain, plus light/dark.
- **Recycle Bin:** every delete (records + bills) goes to 🗑️ Recycle Bin — view, restore
  (bill restore also fixes stock), delete forever, empty bin. Count badge in menu.
- **Duplicate bill warning:** same party + date + total + items warns before saving
  (Sales, Purchase, POS, and re-converting an already-invoiced quotation/order);
  duplicate bills are badged ⚠️ in the list.
- **Selling details:** customer full details (group, phone, email, address, TRN, due),
  date, item name, qty, price, line total and current stock in the list, the bill form
  and the A4 invoice. Same for suppliers in Purchase.
- **Add your own:** custom item lines, quick-add item to stock (POS + bill form),
  quick-add customer (POS + Sales) and supplier (Purchase), custom category/unit/brand.
- **Profit:** Reports → 💰 Profit (gross/net, margin, profit by item, profit by bill, CSV),
  profit preview in POS and sales bill form, margin chip per product.
- **Debit / Credit:** Accounting → ⚖️ Debit/Credit entries (auto journal), party ledger
  (customer/supplier debit-credit-balance), trial balance, totals.
- Old data keeps working: new fields (accent colour, background, trash, debit/credit)
  default safely when missing.
