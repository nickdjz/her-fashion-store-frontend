# Her's Fashion Store

A modern, responsive fashion e-commerce front-end built with React.js, React Router, and plain CSS.

## Features
- Home, Products, Cart, Payment, and Account pages
- Instant search, category filters, and sorting (price / name)
- Global cart with quantity controls, persisted to localStorage
- "Buy Now" flow straight to a fake checkout, and full cart checkout
- Fully responsive: desktop, tablet, and mobile (with a hamburger menu)
- Glassmorphism navbar, gradient buttons, ripple effects, fade-in animations, back-to-top button, loading screen

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173) in your browser.

To build for production:

```bash
npm run build
npm run preview
```

## Tech Stack
- React 18 (functional components + hooks: `useState`, `useEffect`, `useMemo`, `useContext`)
- React Router v6
- Plain CSS (no Tailwind/Bootstrap) — custom design system in `src/style.css`
- Font Awesome (icons) + Google Fonts (Poppins)

## Project Structure
```
src/
├── components/     Reusable UI pieces (Navbar, Hero, ProductCard, etc.)
├── pages/          Route-level pages (Home, Products, Cart, Payment, Account)
├── context/         CartContext — shared cart state across the app
├── data/           products.js — the 20-item product catalog
├── App.jsx
├── main.jsx
└── style.css
```

## Notes
- Payment and login are simulated for demo purposes — no real transactions or authentication occur.
- Product images are placeholder photos (picsum.photos); swap the `image` URLs in `src/data/products.js` for your own product photography.
