# 🛒 Minutes — Ultra‑Fast Grocery Delivery

> Fresh groceries and essentials, delivered in minutes. A tasteful Next.js storefront demo with a focus on speed, UI components and a delightful developer experience.

---

**Quick summary:**
- **What:** A Next.js (App Router) TypeScript storefront showcasing product browsing, a cart, checkout flow and theme support.
- **Purpose:** Demo / starter for an ultra-fast grocery delivery UI, focused on composable UI primitives and a pleasant UX.

---

**Highlights & Features**
- ⚡ Built with Next.js 16 (App Router) + React 19
- 🎨 Tailwind CSS for utility-first styling and a custom theme provider
- 🧩 Radix UI primitives and a set of small UI components in `components/ui/`
- 🛍️ Product listing, cart state (localStorage), and a simple checkout route
- 📈 Vercel Analytics included (placeholder) for quick telemetry

---

**Architecture (at-a-glance)**

The app follows a minimal, component-driven architecture suitable for small teams and demos:

- `app/` — Next.js App Router pages and layouts
  - `layout.tsx` — global layout, theme provider and analytics
  - `page.tsx` — home page with product data and cart logic (client component)
  - `cart/`, `checkout/`, `login/`, `register/`, etc. — route-level pages

- `components/` — top-level components used by pages
  - `header.tsx`, `footer.tsx`, `product-card.tsx`, `cart.tsx`, `theme-provider.tsx`
  - `ui/` — small reusable UI primitives (button, card, input, dialog, toast, etc.)

- `hooks/` — small hooks (e.g., `use-mobile`, `use-toast`)
- `lib/` — utilities
- `public/` — static assets (product images, icons)
- `styles/` — global stylesheet(s) and Tailwind integration

Data & state:
- Cart and user state are stored in `localStorage` (see `app/page.tsx`) — lightweight and perfect for demo flows.

Deployment model:
- Designed for Vercel but works with any platform that supports Next.js (Node.js). Static and server-rendered pages are handled by Next.js automatically.

---

**Tech Stack**
- Framework: Next.js 16 (App Router)
- Language: TypeScript + React 19
- Styling: Tailwind CSS (+ `tailwindcss-animate`, `tailwind-merge`)
- UI primitives: Radix UI + custom components in `components/ui/`
- State & forms: `react-hook-form`, `zod` (validation helpers available)
- Analytics: `@vercel/analytics`
- Package manager: pnpm (repo contains `pnpm-lock.yaml`)

---

**File map (key files)**
- `package.json` — scripts and deps
- `app/layout.tsx` — global app layout & theme
- `app/page.tsx` — home UI, product lists and cart logic
- `components/` — app UI
- `components/ui/` — reusable primitives
- `public/` — product images and static assets

---

**Local Development**

Recommended: use `pnpm` (preferred), but `npm`/`yarn` also work.

1. Install deps (PowerShell example):

```powershell
pnpm install
```

2. Run development server:

```powershell
pnpm dev
```

3. Open http://localhost:3000 in your browser.

Build and start (production):

```powershell
pnpm build
pnpm start
```

---

**Notes & Tips**
- The home page (`app/page.tsx`) contains in-file product fixtures used to render the product grid.
- Cart persistence: Local state is synced to `localStorage` — convenient for demos but replace with a backend or remote store for production.
- Theme support is provided via `components/theme-provider.tsx`.
- UI primitives are under `components/ui/` and can be reused to expand the app quickly.

---

**Suggested Next Steps**
- Add unit / integration tests (Jest + React Testing Library or Vitest)
- Add CI (GitHub Actions) and automated linting/formatting
- Replace localStorage with a small backend (e.g., serverless functions) to demo auth + order persistence
- Add typed API routes or a simple mock API to fetch product data dynamically

---

**Contribution**
Contributions welcome! Open an issue or PR and describe the change you want to make.

---

Enjoy exploring the project — drop a note if you'd like me to add CI, tests, or convert the product fixtures into a simple API. 🚀
