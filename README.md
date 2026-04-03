# Madhu Prangan Store — v2.0 (Custom Backend)

A React + TypeScript e-commerce web app for honey products.
**Supabase has been fully removed.** This version connects to your own REST API.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- TanStack Query v5
- Zustand (cart state)
- React Router v6

## Quick Start

```bash
npm install
# Set your backend URL in .env
echo "VITE_API_BASE_URL=http://localhost:8000/api" > .env
npm run dev
```

## Project Structure

```
src/
├── lib/api.ts              ← API client (BASE_URL + auth headers)
├── models/                 ← TypeScript interfaces
│   ├── User.ts
│   ├── Product.ts
│   └── Order.ts
├── services/               ← All API calls
│   ├── authService.ts
│   ├── productService.ts
│   ├── categoryService.ts
│   ├── orderService.ts
│   ├── userService.ts
│   └── dashboardService.ts
├── hooks/useAuth.tsx        ← Auth context (JWT-based)
├── pages/
│   ├── admin/              ← Admin panel (13 pages)
│   └── ...                 ← Public store pages
└── store/cartStore.ts      ← Zustand cart
```

## Backend Requirements

Your backend must expose these endpoints. See `GITHUB_COPILOT_PROMPTS.md`
for complete API table and Express.js generation prompts.

**Auth:** `POST /api/auth/login` → `{ token: string, user: User }`

## Admin Panel

Visit `/admin/login` — requires a user with `role: "admin"` in your backend.

## GitHub Copilot

See `GITHUB_COPILOT_PROMPTS.md` for 20+ ready-to-use prompts covering:
- Service class generation
- Model/interface generation  
- React hooks
- Admin pages
- Backend Express routes
- Android Kotlin equivalent
