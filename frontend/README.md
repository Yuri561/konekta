# KONEKTA Elite V7 🇭🇹

Responsive React 18 + TypeScript + Vite marketplace prototype for Haitian merchants, makers, farmers, and service providers.

## Start

```bash
npm install
npm run dev
```

Build with `npm run build`. Node 18+ recommended.

## Sections

- `Kay` — poster-inspired hero, six categories, featured products, vendor profiles, and the KONEKTA vision.
- `Mache` — product search, sorting, filtering and product details.
- `Biznis yo` — vendor directory and individual public storefronts.
- `Dashboard` — local seller overview, product listing, profile checklist and WhatsApp readiness.
- `Vann sou KONEKTA` — seller profile editor, camera/gallery uploads, product creation and editing.
- `Favori`, `Panye` — saved items and seller-grouped WhatsApp inquiries.

## Exactly six categories

1. Agrikilti / Pwodwi Lokal
2. Komès
3. Sèvis
4. Atizana
5. Bote & Swen
6. Manje & Pwodui Lakay

## WhatsApp contact

Seller phone must be supplied with country code, e.g. `+509XXXXXXXX`. On product pages, vendor pages, and the cart, customers can open WhatsApp with a prefilled inquiry. WhatsApp is responsible for sending the message; KONEKTA does not send it in the background.

## Data limitations / safety

All marketplace state is stored in browser `localStorage`, using the existing `v6` keys to retain prior demo listings when updating on the same origin. The seller dashboard is not a secure admin area and does not claim to measure real orders, revenue or visits. Sample stores are fictional; their contact numbers are intentionally empty. For launch, add login/auth, database/media storage, verified vendor contact info, image upload rules, moderation, and privacy controls.

Product prices and stats in this demo are illustrative. The original project uses USD for displayed pricing.

## Folder layout

```
src/
  assets/                bundled imagery
  components/
    home/                Hero, CategoryGrid, Benefits, VisionSection
    layout/              Header, Footer
    market/              ProductCard, ProductGrid, ProductDetails
    vendors/             VendorCard, VendorProfile
    ui/                  SectionHeading
  context/               MarketplaceContext
  data/                  catalog
  pages/                 Home, Market, Vendors, Seller, Dashboard, Cart
  types/                 TypeScript types
  utils/                 image and WhatsApp helpers
  App.tsx
  styles.css
```

## Testing

The source TS/TSX files were syntax-checked. An actual `npm run build` could not run in the packaging environment because the npm cache did not contain all required packages. Install dependencies with normal network access and then run the build locally.
