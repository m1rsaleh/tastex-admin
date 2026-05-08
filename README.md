# TASTEX Admin

Admin panel for TASTEX QR Menu SaaS platform.

## Tech Stack

- React 19
- Vite
- React Router
- Zustand (state management)
- React Hook Form + Zod (forms & validation)
- Tailwind CSS
- Lucide React (icons)
- @dnd-kit (drag & drop)

## Setup

```bash
npm install --legacy-peer-deps
cp .env.example .env
# Edit .env with API URL
npm run dev
```

## Environment Variables

```
VITE_API_URL=http://localhost:3000/api
```

## Features

- ✅ Authentication (JWT)
- ✅ Dashboard with stats
- ✅ Menu item management
- ✅ Category management
- ✅ Image upload to S3
- ✅ QR code generation
- ✅ Multilingual forms (DE/TR/EN/AR)
- ✅ Drag & drop reordering
- ✅ Stripe billing integration

## Build

```bash
npm run build
```

Output: `dist/`

## License

Proprietary
