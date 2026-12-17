# Single Spoon: E-commerce Website & App UI

A front-end e-commerce UI for **Single Spoon**, built with React, TypeScript and Tailwind CSS. It is a UI prototype with demo data and no backend.

Original design: [Figma file](https://www.figma.com/design/cGnHUbRzRgflBu3RU5Eode/E-commerce-website-and-app-UI)

## Pages

- Landing page
- Shop (product listing) and product detail
- Cart drawer and checkout
- Order tracking
- Customer account dashboard
- Admin dashboard
- Wishlist, Blog, About, FAQ and Contact
- Login / sign-up modal

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 18, TypeScript, Vite 6 |
| Styling | Tailwind CSS 4, shadcn/ui (Radix UI), Material UI icons |
| Motion and charts | Motion, Recharts, canvas-confetti |
| Forms and UI helpers | React Hook Form, Sonner (toasts), Embla carousel |

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
├── main.tsx
├── app/
│   ├── App.tsx              # page switching and shared state (cart, wishlist, auth)
│   ├── data.ts              # demo products
│   └── components/
│       ├── pages/           # Landing, Shop, Checkout, Admin, ...
│       ├── ui/              # shadcn/ui components
│       ├── Navbar.tsx, Footer.tsx, CartDrawer.tsx, AuthModal.tsx, ProductCard.tsx
└── styles/                  # Tailwind and theme CSS
```

## Notes

- Products, orders and the admin data are static demo data in `src/app/data.ts` and the page components.
- Login, cart and checkout are UI only. Connect a backend (for example Firebase) to make them real.
- Product photos load from Unsplash. See `ATTRIBUTIONS.md` for licences.
