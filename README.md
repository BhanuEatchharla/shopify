# SHOPIFY — Modern E-commerce Demo

A JavaScript/JSX Next.js App Router storefront with Redux Toolkit, RTK Query, Tailwind CSS, Framer Motion, React Hook Form, Zod, Recharts, Lucide icons and Sonner notifications.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Demo accounts
- Customer: `customer@shopify.demo` / any password of 6+ characters
- Admin: `admin@shopify.demo` / any password of 6+ characters

Authentication and payment are intentionally simulated. This project is a frontend portfolio/demo foundation; it does not provide production authentication, payment processing, inventory concurrency, or a secure backend.

## Main routes
- `/` storefront
- `/products` catalog
- `/products/[slug]` product details
- `/categories` and `/categories/[slug]`
- `/search`
- `/cart`, `/wishlist`, `/offers`, `/checkout`
- `/account`, `/account/profile`, `/account/orders`, `/account/addresses`, `/account/settings`
- `/login`, `/register`, `/forgot-password`
- `/admin` and admin management routes

## Notes
- Cart, wishlist, notifications, and demo session are persisted in LocalStorage.
- RTK Query is configured with a mock base query to demonstrate query/mutation caching and invalidation.
- Product and order data are seeded from `data/`.
- No TypeScript or TSX files are used.
- Replace mock services with authenticated server-side APIs before production use.
