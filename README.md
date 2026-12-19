# Zeenat Beauty — online store + admin panel

Next.js 15 (React 19, TypeScript) storefront with a PostgreSQL database (Drizzle ORM) and a full admin panel at `/admin`.

## What's inside

**Storefront**
- Homepage with hero slider, head-to-toe category rail, best sellers, flash deals with countdown, bundles, brands, concerns and skin types
- Category, brand, concern, skin-type, sale, new, best-seller and search pages, with filters (sub-category, brand, price, on sale, in stock, plus admin-defined filters) and sorting
- Product pages: gallery, shades, stock, reviews (moderated), “complete the look”, recently viewed, sticky add-to-bag on mobile, WhatsApp order button
- Bag drawer with a free-delivery progress bar and “reach free delivery” suggestions
- Checkout: COD, JazzCash, Easypaisa and bank transfer (online payments get a discount), coupons, friend referral codes, store credit, automatic bundle pricing, local and national delivery fees
- Order confirmation that sends the full order to the store’s WhatsApp, with payment instructions
- Customer account (sign in with mobile + order number): orders, referral code, credit history
- Referral program: every customer gets a code; friends get X% off their first order; the referrer gets credit when the friend’s order is marked **Delivered**
- Order tracking, wishlist, welcome popup (collects WhatsApp numbers), policy pages, FAQ
- SEO: per-page titles and descriptions, canonical URLs, Product / Breadcrumb / FAQ / Organization structured data, `sitemap.xml`, `robots.txt`, Open Graph
- Marketing: Meta Pixel and GA4 (IDs set in admin), events for PageView, ViewContent, Search, AddToCart, AddToWishlist, InitiateCheckout, AddPaymentInfo, Purchase, Lead; UTM source saved on every order

**Admin panel (`/admin`)**
- Dashboard: sales today and this month, 14-day chart, orders waiting, low stock, best sellers
- Orders: filter by status, search, update status (stock and credit are handled automatically), payment status, courier and tracking number, private notes, one-tap WhatsApp messages (confirm, shipped, ask for review), packing slip print, CSV export
- Products: search and filter; inline price, stock, **Sale** checkbox with sale price, show/hide; bulk actions (put on sale by %, change prices by %, set stock, move category, flash deal / best seller / new labels, hide, delete); full editor with photos (upload, reorder), shades, filters, skin types, SEO, sale end date, duplicate
- Categories (with sub-categories and ordering), brands (logo or styled tile), filters, bundles, coupons
- Customers: orders, referrals, credit adjustments, notes, CSV export
- Reviews moderation, homepage slides and offer bar, welcome popup, pages & FAQs, subscribers (CSV)
- Settings: delivery fees, free-delivery threshold, local cities, payment methods and account details, online discount %, referral rules, contact details, social links, order numbering, Pixel/GA IDs, admin users and password

All prices and discounts are calculated on the server (`lib/quote.ts`), so the totals can’t be changed from the browser.

## Run it locally

Requirements: Node.js 20+ and a PostgreSQL database.

```bash
npm install
cp .env.example .env        # then fill in DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run setup               # creates the tables and loads the starting catalogue
npm run dev                 # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

`npm run setup` only fills empty tables, so it is safe to run again. Change the admin password in **Settings** after the first login.

## Go live

### Option A — Vercel + Neon (simplest)
1. Create a free Postgres database at neon.tech and copy its connection string.
2. Push this folder to a GitHub repository and import it in Vercel.
3. In Vercel → Settings → Environment Variables add `DATABASE_URL`, `AUTH_SECRET` (a long random string: `openssl rand -hex 32`), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.zeenatbeauty.pk`).
4. In Vercel → Storage, create a **Blob** store and connect it (this adds `BLOB_READ_WRITE_TOKEN`, so uploaded photos are stored safely).
5. From your computer, with the same `DATABASE_URL` in `.env`, run `npm run setup` once.
6. Deploy, then add your domain in Vercel → Domains.

### Option B — VPS (Hostinger, DigitalOcean, etc.)
```bash
npm ci && npm run setup && npm run build
npx pm2 start "npm start" --name zeenat     # runs on port 3000; put Nginx in front with HTTPS
```
Uploaded photos are saved in the `uploads/` folder — include it in your backups.

## After launch
1. Admin → **Settings**: real WhatsApp number, payment account details, Meta Pixel ID, GA4 ID.
2. Admin → **Products**: replace stand-in photos with real ones, check prices and stock.
3. Admin → **Pages & FAQs**: check the returns policy matches how you work.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.

## Project map
- `app/(store)` — storefront pages · `app/admin` — admin panel · `app/api` — order, quote, search, review, upload and export endpoints
- `components/store`, `components/admin` — UI
- `lib/quote.ts` — pricing engine (bundles, coupons, referrals, credit, online discount, delivery)
- `lib/orders.ts` — order status changes (stock, credit refunds, referral rewards)
- `lib/catalog.ts` — catalogue loading (cached ~20 s, cleared on every admin change)
- `db/schema.ts` — database tables · `db/seed.ts` — starting data · `db/content.ts` — default policy pages and FAQs
- `app/globals.css` — store design · `app/admin/admin.css` — admin design
