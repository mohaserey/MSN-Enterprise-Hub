# MSN-Enterprise-Hub
# MSN System Apps v2.5

Enterprise Governance, Equity Valuation, Multi-Language Marketplace, and Cambodia Administrative Drill-Down Platform.

> **Architecture Note:** Built as a front-end web application (**MSN System Apps v2.5**) with client-side persistence (`localStorage`), designed to be paired with a Google Apps Script webhook (`Code.gs`) or backend API for centralized multi-device storage.

## Key Features

- **Multi-Language Interface & Auto-Translation:** Supports Khmer (`km`), English (`en`), Korean (`ko`), Chinese (`zh`), and Japanese (`ja`) across UI labels, placeholders, and marketplace catalog items, including dictionary-first translation with a `MyMemory` API fallback (`scheduleAutoTranslate` / `autoTranslateProductFields`).
- **Shareholder & Equity Valuation Engine:** Dynamically computes live share pricing (`getSharePriceMetrics`) from investor participation, capital/activity profit momentum, and KPI goal progress, syncing investor tables, governance cards, and valuation breakdowns (`syncAllShareholderViews`).
- **MSN-ACC Member Hub:** Account login with hashed PIN/password verification (`hashPassword`), member dashboard, referral bonus claims, internal transfers, bill payments, MSN-Coins conversion, projected profit schedules, and transaction history.
- **Global Marketplace & QR Checkout:** Public storefront grid, filterable catalog table, business directory cards, product/business modals with image upload preview, CSV export, and an SVG QR payment modal (`openMsnQrPayment` / `confirmMsnQrPayment`).
- **Governance & Role Access:** Toggleable `admin` vs. `exec` governance views (`applyOrgRoleAccessUI`) restricting share-activity recording to administrators.
- **Cambodia Administrative Drill-Down:** Interactive 4-level hierarchy (`CAMBODIA_ADMIN_TREE`) across provinces/municipality, districts/khans, communes/sangkats, and villages with deterministic village-level statistical rollups (`computeVillageStats`).
- **KPI & Goals Tracking + Charts:** Searchable goals management, CSV exports (including KYC-safe investor export that omits password hashes), and `Chart.js` growth/pillar visualizations.

## Project Structure

```text
.
├── index.html          # Main application layout, modals, and UI containers (v2.5)
├── README.md           # Project documentation
└── assets/             # Optional: extracted scripts/styles if split from index.html
    ├── i18n.js         # Translations (km, en, ko, zh, ja)
    ├── admin-tree.js   # CAMBODIA_ADMIN_TREE dataset
    └── app.js          # State persistence, valuation, hub, marketplace, charts
Quick StartClone or download the repository.Open index.html in a modern browser (or serve it with any static server, e.g. VS Code Live Server or npx serve .).On first load, loadSystemState() initializes default seed records if localStorage is empty.Data Persistence & Storage KeysClient-side state is stored under localStorage using STORAGE_KEYS:KeyPurposemsn_system_goals_v1KPI & strategic goalsmsn_system_investors_v1Normalized investor & MSN-ACC recordsmsn_system_active_session_v1Active logged-in accountNomsn_system_mkt_biz_v1Marketplace business profilesmsn_system_mkt_prods_v1Marketplace products (including optional image data)msn_system_mkt_scale_v1Enterprise SKU/business capacity settingsUse resetSystemData() to clear all keys above and reload.Recommended Production HardeningCentralized Backend / Webhook Sync: Attach your Google Apps Script (Code.gs) or API POST hooks inside submitInvestorForm(), recordShareActivity(), and confirmMsnQrPayment() so records persist across browsers and devices.Image Storage: Avoid storing large base64 images directly in localStorage (risks hitting browser quota limits); upload images to object storage or Drive URLs instead.XSS & Auth Hygiene: Escape user-supplied strings before interpolating into innerHTML, and move password hashing/session verification to a server-side auth layer before public launch.Administrative Dataset Cleanup: Review and clean placeholder/demo entries in CAMBODIA_ADMIN_TREE (such as ភូមិស្វាយ Phum, ឃុំកំពង់ popil, and any -បន្ថែម / -ជើង demo labels) against official registries.Tailwind CSS Build: If moving off CDN to a Tailwind build pipeline, replace dynamic bg-${color}-500 classes in renderGoals() with explicit class mappings.Exported ReportsGoals CSV (exportCSV): Goal title, department, and progress percentage.Investors CSV (exportInvestorsCSV): KYC-safe export excluding password hashes.Marketplace CSV (exportMarketplaceCSV): SKU, 5-language names, unit, package, and USD price.
