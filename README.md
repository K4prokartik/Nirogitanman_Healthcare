# Nirogitanman Healthcare

Nirogitanman is a Next.js healthcare platform for patient dashboards, doctor consultations, medicine tracking, and AI-assisted wellness workflows.

## Current Stack

- Next.js 16 App Router
- React 19
- NextAuth v5
- MongoDB with Mongoose
- Zod validation
- External AI provider API

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment values:

```bash
copy .env.example .env.local
```

3. For quick local testing, the app can run with placeholder MongoDB and the local fallback login:

```text
Email: any valid email
Password: password123
```

4. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Setup

Before deployment, replace every placeholder in `.env.local` or your hosting provider env settings:

```env
AUTH_SECRET=
MONGODB_URI=
NEXTAUTH_URL=
NEXT_PUBLIC_APP_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
AI_PROVIDER_URL=
AI_PROVIDER_API_KEY=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
VIDEO_PROVIDER_URL=
VIDEO_PROVIDER_API_KEY=
EMAIL_PROVIDER_URL=
EMAIL_PROVIDER_API_KEY=
EMAIL_FROM=
```

Validate env values:

```bash
npm run check-env
```

Seed a real MongoDB database with admin, patient, and doctor accounts:

```bash
npm run seed
```

Default seeded password is `password123`. Override it with `SEED_PASSWORD`.

## Google OAuth

Create an OAuth web client in Google Cloud Console and add these redirect URIs:

```text
http://localhost:3000/api/auth/callback/google
https://your-production-domain.com/api/auth/callback/google
```

Then set:

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

## AI Provider Contract

The app expects an external AI service:

- `POST /chat` returns `{ "reply": "..." }`
- `POST /diet` returns `{ "plan": { "totalCalories": 2000, "macros": ..., "meals": ... } }`

If `AI_PROVIDER_URL` is empty, AI routes return a service-unavailable response until the provider is configured.

## Security Notes

- Security headers are configured in `next.config.ts`.
- API responses are no-store by default.
- Production must use HTTPS, strong secrets, secured MongoDB access, backups, monitoring, and least-privilege admin accounts.
- Local fallback auth is disabled automatically in production, but real deployments should still set a real `MONGODB_URI`.

## Healthcare Safety

The app includes privacy, terms, and medical disclaimer pages. AI responses are general wellness information and must not be treated as diagnosis or emergency care.

## Quality Commands

```bash
npm run type-check
npm run lint
npm run build
npm run verify
```

## Known Next Steps

- Add automated tests for auth, API routes, role access, and AI responses.
- Move rate limiting to Redis or Vercel KV if you deploy across many regions or need centralized quota analytics.
- Add account email verification and password reset.
- Add appointment cancellation/rescheduling.
- Add audit logs for sensitive health data access.
