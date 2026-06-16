# Azure Pearl Resort — Frontend

Virtual Resort guest journey built with Next.js 15, Tailwind CSS v4, Framer Motion, and next-intl (EN/RU).

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/en/butler-selection`.

## Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend Worker URL (default `http://localhost:8787`) |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | PayPal sandbox client ID for VIP payments |

## Journey Routes

`/en/butler-selection` → welcome → flight → arrival → resort-hub → (room, restaurant, fitness, spa, pool, room-service) → checkout → goodbye

## Deploy (Cloudflare Pages)

```bash
npm run pages:build
npx wrangler pages deploy .open-next/assets --project-name=virtual-resort
```

Set `NEXT_PUBLIC_API_URL` to your deployed Worker URL in Cloudflare Pages environment variables.

## Images

Place Figma exports in `public/images/` (backgrounds, rooms, butler, scenes). Currently uses Unsplash placeholders.
