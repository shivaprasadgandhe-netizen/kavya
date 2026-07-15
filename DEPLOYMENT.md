# Kavya Labs · Local Deployment Guide

**ANDP Simulator · Level 01 · Virtual Startup**
Full-stack Next.js 15 + MongoDB + NextAuth (Google OAuth + Credentials)

---

## 1. Prerequisites

Install these on your machine before you begin:

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 18.17+ or 20+ | https://nodejs.org |
| Yarn | 1.22+ | `npm install -g yarn` |
| MongoDB | 6.0+ | https://www.mongodb.com/try/download/community |
| Git | latest | https://git-scm.com |

**Verify:**
```bash
node -v      # v20.x
yarn -v      # 1.22.x
mongod --version
```

---

## 2. Get the code

```bash
git clone https://github.com/your-username/kavya-labs.git
cd kavya-labs
```

Or if you already have the code from the simulator sandbox, just `cd` into the project directory.

---

## 3. Install dependencies

```bash
yarn install
```

This installs Next.js, NextAuth, MongoDB driver, shadcn/ui, recharts, tailwind, etc.

---

## 4. Start MongoDB locally

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

**Linux (Ubuntu/Debian):**
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Windows:** Start the MongoDB service from Services panel, or run `net start MongoDB`.

**Docker (recommended cross-platform):**
```bash
docker run -d --name kavya-mongo -p 27017:27017 mongo:7
```

Verify it's running:
```bash
mongosh --eval "db.runCommand({ping:1})"
```

---

## 5. Configure environment variables

Create `.env` in the project root:

```env
# Database
MONGO_URL=mongodb://localhost:27017
DB_NAME=kavya_labs

# App URL (dev)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
CORS_ORIGINS=*

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=change_this_to_a_long_random_string_min_32_chars

# Google OAuth (optional — leave blank to disable Google button)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

**Generate a strong `NEXTAUTH_SECRET`:**
```bash
openssl rand -base64 32
```

---

## 6. (Optional) Enable Google OAuth

1. Go to https://console.cloud.google.com/apis/credentials
2. Click **Create Credentials → OAuth client ID**
3. Application type: **Web application**
4. **Authorized JavaScript origins:**
   `http://localhost:3000`
5. **Authorized redirect URIs:**
   `http://localhost:3000/api/auth/callback/google`
6. Copy the Client ID + Secret into `.env`:
   ```env
   GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=xxx
   ```
7. Restart the dev server.

---

## 7. Run the dev server

```bash
yarn dev
```

The app boots on **http://localhost:3000** with hot reload.

You should see:
```
▲ Next.js 15.5.16
- Local: http://localhost:3000
✓ Ready in 2.7s
```

---

## 8. Create your first user (auto-becomes admin)

1. Open http://localhost:3000
2. Click **Get started** → fill signup form
3. The **first** user registered is automatically promoted to **admin**
4. You'll land on `/dashboard` after signup
5. Click the **Admin** button in the nav → `/admin`

You now have a working admin dashboard with:
- KPI cards (users, admins, events, 7-day signups)
- 7-day activity line chart
- Provider pie chart
- User management table (promote/demote/delete)

---

## 9. Production build (optional)

Test a production build locally before shipping:

```bash
yarn build
yarn start
```

Runs the optimized build on `http://localhost:3000`.

---

## 10. Deploy to Vercel (for the simulator submission)

1. Push your repo to GitHub.
2. Import the repo on https://vercel.com/new
3. Add these environment variables in the Vercel dashboard:

   ```
   MONGO_URL          = <MongoDB Atlas connection string>
   DB_NAME            = kavya_labs
   NEXT_PUBLIC_BASE_URL = https://your-project.vercel.app
   NEXTAUTH_URL       = https://your-project.vercel.app
   NEXTAUTH_SECRET    = <same secret or a fresh one>
   GOOGLE_CLIENT_ID   = (optional)
   GOOGLE_CLIENT_SECRET = (optional)
   CORS_ORIGINS       = *
   ```

4. **MongoDB in production:** create a free cluster on https://cloud.mongodb.com and paste the SRV URI into `MONGO_URL`.
5. If you enabled Google OAuth, add the production URL to the OAuth client's **Authorized redirect URIs**:
   `https://your-project.vercel.app/api/auth/callback/google`
6. Click **Deploy** → you'll get a live URL in ~60 seconds.

---

## 11. Troubleshooting

| Symptom | Fix |
|---|---|
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB isn't running. See step 4. |
| `NEXTAUTH_URL is not set` | Add it to `.env` and restart `yarn dev`. |
| Google button errors | Google Client ID/Secret missing or wrong redirect URI. |
| Admin routes return 401 | You're not logged in as an admin. Sign up as the first user, or promote yourself via mongosh: `db.users.updateOne({email:"you@x.com"},{$set:{role:"admin"}})` |
| Port 3000 in use | `PORT=3001 yarn dev` or kill the other process. |
| Hot reload not working | Delete `.next/` and restart: `rm -rf .next && yarn dev` |

---

## 12. Project structure

```
kavya-labs/
├── app/
│   ├── page.js               # Landing page
│   ├── layout.js             # Root layout with SessionProvider
│   ├── providers.js          # NextAuth SessionProvider + Toaster
│   ├── login/page.js         # Sign-in page
│   ├── signup/page.js        # Sign-up page
│   ├── dashboard/page.js     # User dashboard
│   ├── admin/page.js         # Admin dashboard (charts + user mgmt)
│   ├── api/
│   │   ├── auth/[...nextauth]/route.js  # NextAuth handler
│   │   └── [[...path]]/route.js         # All other APIs
│   └── globals.css
├── components/
│   ├── Navbar.js
│   └── ui/                   # shadcn/ui components
├── lib/mongodb.js            # Mongo client singleton
├── .env
├── package.json
└── next.config.js
```

---

## 13. API reference

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET  | `/api/`                     | public | Health check |
| POST | `/api/register`             | public | Create user (first = admin) |
| POST | `/api/track`                | public | Log page view event |
| GET  | `/api/auth/session`         | public | Current NextAuth session |
| POST | `/api/auth/signin/credentials` | public | Email/password login |
| GET  | `/api/auth/signin/google`   | public | Google OAuth flow |
| GET  | `/api/admin/users`          | admin  | List all users |
| PUT  | `/api/admin/users/:id/role` | admin  | Change user role |
| DELETE | `/api/admin/users/:id`    | admin  | Delete user |
| GET  | `/api/admin/analytics`      | admin  | Aggregated stats |

---

**Made with ❤️ in Bengaluru · Kavya Labs · 2025**
