# Kavya Labs

> **ANDP Simulator · Level 01 · Virtual Startup**
> A fictional Bengaluru-based AI startup — landing page + auth + admin dashboard, built in one shot.

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![MongoDB](https://img.shields.io/badge/MongoDB-7-green) ![NextAuth](https://img.shields.io/badge/NextAuth-v4-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3-06b6d4)

---

## What's inside

| Week | Feature | Route |
|------|---------|-------|
| **1** | Landing page (hero, features, products, team, footer) | `/` |
| **2** | Auth — NextAuth v4 + Google OAuth + Email/Password | `/login`, `/signup` |
| **3** | Admin dashboard — user mgmt + real-time analytics | `/admin` |

Bonus: user dashboard at `/dashboard`, animated gradient UI, recharts, sonner toasts.

---

## Quick start (60 seconds)

```bash
# 1. Install deps
yarn install

# 2. Start MongoDB (Docker is easiest)
docker run -d --name kavya-mongo -p 27017:27017 mongo:7

# 3. Configure .env
cp .env.example .env    # or create manually — see DEPLOYMENT.md

# 4. Run
yarn dev

# 5. Open http://localhost:3000 → sign up → first user = admin 🎉
```

📖 **Full deployment guide:** [`DEPLOYMENT.md`](./DEPLOYMENT.md) or [`Kavya-Labs-Local-Deployment.pdf`](./Kavya-Labs-Local-Deployment.pdf)

---

## Environment variables

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=kavya_labs
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<openssl rand -base64 32>
GOOGLE_CLIENT_ID=            # optional
GOOGLE_CLIENT_SECRET=        # optional
CORS_ORIGINS=*
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Import on [vercel.com/new](https://vercel.com/new)
3. Add all env vars (use MongoDB Atlas for `MONGO_URL`)
4. Update Google OAuth redirect URI to `https://<your-app>.vercel.app/api/auth/callback/google`
5. Deploy → get your live URL

Submit both URLs to the ANDP Simulator for AI evaluation.

---

## Tech stack

- **Framework:** Next.js 15 (App Router)
- **Auth:** NextAuth v4 (JWT sessions, Google + Credentials providers)
- **Database:** MongoDB 7 (native driver, no ORM overhead)
- **UI:** shadcn/ui + Tailwind CSS 3 + lucide-react icons
- **Charts:** recharts
- **Notifications:** sonner
- **Password hashing:** bcryptjs

---

## API reference

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/api/` | public | Health check |
| POST | `/api/register` | public | Create user (1st = admin) |
| POST | `/api/track` | public | Log analytics event |
| GET | `/api/admin/users` | admin | List users |
| PUT | `/api/admin/users/:id/role` | admin | Promote/demote |
| DELETE | `/api/admin/users/:id` | admin | Remove user |
| GET | `/api/admin/analytics` | admin | Aggregate stats |

---

## Project structure

```
app/
├── page.js                        # Landing
├── login/page.js  signup/page.js
├── dashboard/page.js
├── admin/page.js                  # Charts + user mgmt
└── api/
    ├── auth/[...nextauth]/route.js
    └── [[...path]]/route.js       # All other REST endpoints
components/
├── Navbar.js
└── ui/                            # shadcn/ui
lib/mongodb.js                     # Mongo singleton
```

---

Made with ❤️ in Bengaluru · **Rohan Mehta** & the Kavya Labs team
