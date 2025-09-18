# PARE DE APOSTAR AGORA - Full ready project

This is a fully prepared Next.js 14 landing page with:
- Tailwind CSS
- Framer Motion animations
- Stripe Payment Element (server + client)
- Modal checkout flow
- Premium CSS and components

## How to run locally

1. Copy `.env.example` to `.env.local` and fill with Stripe test keys:
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - STRIPE_SECRET_KEY
   - STRIPE_WEBHOOK_SECRET

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run dev:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

Notes:
- If you use Node 22 and see odd issues, try Node 18 or 20 (LTS).
- To deploy to Vercel, connect the repository and add env vars in project settings.


## PWA support
This project includes a basic Web App Manifest and a simple Service Worker to cache assets for offline / installable behavior.

- Manifest: `/public/manifest.json`
- Service worker: `/public/sw.js` (registered automatically by `RegisterServiceWorker` client component)

To test PWA behavior:
1. Run the app (`npm run dev`).
2. Open DevTools -> Application -> Manifest to inspect.
3. Use Lighthouse (Audits) to run PWA audit.

Notes: This service worker is intentionally simple. For production, consider using Workbox or `next-pwa` for granular control and runtime caching strategies.
