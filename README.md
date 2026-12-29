# NOVA MART — Premium Minimalist E-Commerce Storefront

NOVA MART is a modern, responsive, portfolio-quality e-commerce web application built with **React.js**, **Vite**, **HTML5**, **CSS3**, **JavaScript**, and **Lucide React** icons. Designed around a crisp monochrome palette (**Black**, **White**, **Light Grey**, and **Electric Blue** accents), it delivers a refined storefront experience with persistent cart and wishlist state via `localStorage`.

---

## Project Overview

NOVA MART showcases a curated catalog of **18 realistic products** across 5 core departments (**Electronics**, **Fashion**, **Footwear**, **Accessories**, and **Home & Living**). Every frontend interaction—from live search and multi-criteria filtering to product variant selection, promo codes, cart calculations, wishlist management, and checkout validation—is fully functional without requiring a backend server.

---

## Key Features

### Homepage Experience
- **Sticky Navigation Bar:** Brand logo, department links, live instant product search, wishlist badge counter, shopping bag badge counter, and a slide-out mobile navigation drawer.
- **Hero Showcase Banner:** High-impact editorial banner with primary **Shop Now** and **View Special Offers** CTAs, key metrics, and a quick-inspect featured release badge.
- **Trust Guarantees Bar:** Free express shipping threshold (`$150+`), 2-year warranty, 30-day returns, and direct-from-studio craft highlights.
- **Popular Categories:** Interactive department cards for Electronics, Fashion, Footwear, Accessories, and Home & Living with live product counts.
- **Featured & Best-Selling Products:** Curated 4-column responsive product grids with rating stars, discount badges, wishlist heart toggles, and one-click add-to-bag actions.
- **Special Offers Banner:** High-contrast dark editorial section with clickable `NOVA20` promo code copy/apply and featured markdown cards.
- **Customer Testimonials:** Verified buyer feedback cards with 5-star ratings.
- **Newsletter Subscription:** Email validation and instant `WELCOME10` promo reward feedback.
- **Professional Footer:** Multi-column navigation links, shopping shortcuts, and customer care info triggers.

### Interactive Storefront & Catalog
- **Live Product Search:** Search by product name, category, or description from either the navbar or the catalog sidebar.
- **Department & Offer Filtering:** Filter by any of the 5 departments or toggle **Special offers only**.
- **Price Ceiling Filter:** Interactive range slider (`$50` to `$500`).
- **Sorting:** Sort by Featured, Best Selling, Highest Rated, Price: Low to High, or Price: High to Low.
- **Product Detail View:** Full-page product view with breadcrumb navigation, finish/color and size/edition variant chips, quantity stepper, technical specifications, stock count, wishlist toggle, and related category products.

### Persistent Bag, Wishlist & Checkout
- **LocalStorage Persistence:** Cart items, saved wishlist IDs, and active promo codes automatically persist across browser refreshes (`nova_mart_cart_v1`, `nova_mart_wishlist_v1`, `nova_mart_promo_v1`).
- **Slide-Over Shopping Bag Drawer:** Free-shipping progress meter (`$150` threshold), quantity `+ / -` steppers, item removal, promo code support (`NOVA20` for 20% off `$200+`, `WELCOME10` for 10% off), live subtotal/discount/total calculation, and an empty state CTA.
- **Slide-Over Wishlist Drawer:** Save favorites, move items directly into the shopping bag, or remove saved items, with a clean empty state.
- **Checkout Flow & Order Receipt:** Validated shipping and payment form (with card number and `MM/YY` formatting), delivery method selector (Standard vs. Priority Air Express), 8% tax estimate, sticky order summary, loading state on submission, and a confirmation receipt screen with generated order ID.
- **Toast Notifications:** Non-intrusive live feedback for cart, wishlist, promo, newsletter, and validation events.

---

## Technologies Used

- **React 19** (`react`, `react-dom`) — Component-based UI and React Context state management
- **Vite 6** (`vite`, `@vitejs/plugin-react`) — Fast development server and production bundler
- **Lucide React** (`lucide-react`) — Clean, consistent SVG icon library
- **HTML5 & CSS3** — Custom CSS design tokens (`tokens.css`), responsive CSS Grid/Flexbox layouts, and smooth transitions
- **Browser LocalStorage API** — Client-side persistence for shopping bag, wishlist, and promo state

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── images/                # Local product & hero photography assets
└── src/
    ├── main.jsx               # App entry point & global stylesheet imports
    ├── App.jsx                # Root storefront shell & view routing
    ├── context/
    │   └── StoreContext.jsx   # Centralized React state & LocalStorage sync
    ├── data/
    │   ├── products.js        # 5 categories & 18 sample products with specs
    │   └── siteData.js        # Testimonials, special offers, and promo codes
    ├── styles/
    │   ├── tokens.css         # Brand color, typography, shadow & radius tokens
    │   ├── global.css         # Base reset, layout grids, buttons & animations
    │   └── components.css     # Component & responsive breakpoint styles
    ├── utils/
    │   ├── formatters.js      # Currency & discount calculation helpers
    │   └── storage.js         # Safe LocalStorage read/write helpers
    └── components/
        ├── Navbar.jsx
        ├── MobileMenu.jsx
        ├── Hero.jsx
        ├── CategorySection.jsx
        ├── ProductCard.jsx
        ├── ProductGridSection.jsx
        ├── SpecialOffers.jsx
        ├── Testimonials.jsx
        ├── Newsletter.jsx
        ├── Footer.jsx
        ├── CatalogView.jsx
        ├── ProductDetailView.jsx
        ├── CartDrawer.jsx
        ├── WishlistDrawer.jsx
        ├── CheckoutView.jsx
        └── ToastContainer.jsx
```

---

## Installation & Running Locally

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)

### Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

### Production Build
To generate an optimized production bundle and preview it locally:
```bash
npm run build
npm run preview
```
