# WorkYodha — Executive Dashboard (Next.js)

A standalone Next.js 14 (App Router, TypeScript, Tailwind) dashboard built from your schema, meant to sit in front of your existing Django backend.

## Run it

```bash
npm install
npm run dev
```

Opens on http://localhost:3000 with mock data (no backend required to preview).

## What's here

- `app/page.tsx` — the Executive Dashboard: Metrics, AI Recommendations, Digital Twin, Executive Actions
- `components/Sidebar.tsx` — nav built directly from your schema (Organization, Departments, Tasks, AI Playbooks, Workflows, Training, Executive Dashboard, Meetings, Audit Log)
- `lib/api.ts` — the Django integration layer
- `lib/mockData.ts` — fallback data so the dashboard renders before your API is wired up

## Wiring it to Django

1. **Expose DRF endpoints.** `lib/api.ts` expects (adjust to match your `urls.py`):
   - `GET /api/dashboard/metrics/`
   - `GET /api/dashboard/ai-recommendations/`
   - `GET /api/dashboard/digital-twin/`
   - `GET /api/dashboard/executive-actions/`
   - `POST /api/dashboard/executive-actions/<id>/resolve/`

2. **Install CORS support on Django:**
   ```bash
   pip install django-cors-headers
   ```
   ```python
   # settings.py
   INSTALLED_APPS += ["corsheaders"]
   MIDDLEWARE.insert(0, "corsheaders.middleware.CorsMiddleware")
   CORS_ALLOWED_ORIGINS = ["http://localhost:3000", "https://your-dashboard-domain.com"]
   ```

3. **Point the dashboard at Django.** Create `.env.local`:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```

4. **Auth.** `lib/api.ts` reads a bearer token from `localStorage["wy_access_token"]`. If you're using `djangorestframework-simplejwt`, store the access token there after login. If your existing React app already handles login, you can either:
   - Keep auth in the React app and have it write the token to `localStorage` before deep-linking into the dashboard (works if both are served from the same domain), or
   - Add a small login screen to this Next.js app that hits your existing `/api/token/` endpoint directly.

5. Once `NEXT_PUBLIC_API_BASE_URL` is set and endpoints respond, the dashboard automatically switches from mock data to live data — no code changes needed (`app/page.tsx` falls back to mocks only on fetch failure).

## Deploying alongside your Django app

Two common patterns:
- **Separate deploys** (recommended): Django on its own domain/subdomain (`api.workyodha.com`), Next.js on another (`app.workyodha.com` or Vercel). Cleanest, scales independently.
- **Same domain via reverse proxy**: put Nginx in front, route `/api/*` to Django (gunicorn/uwsgi) and everything else to `next start` (or Vercel with rewrites). Lets you share cookies/session without CORS complexity.

## Extending to the rest of the schema

This first pass covers the Executive Dashboard branch. The sidebar already lists the other modules (Tasks, Workflows, Training, Meetings, Audit Log, etc.) as placeholders — each can become its own route (`app/tasks/page.tsx`, `app/workflows/page.tsx`, ...) following the same pattern: a `lib/api.ts` function + types, a mock fallback, and a page that composes components. Happy to build any of those out next.

## Fonts

This build intentionally uses system font stacks (no external font fetch) so it builds in network-restricted environments. If you want the original design intent — Space Grotesk for display, Inter for body, IBM Plex Mono for data — swap back to `next/font/google` in `app/layout.tsx` once you're building somewhere with internet access; the Tailwind classes (`font-display`, `font-body`, `font-mono`) already reference the right slots.
