# E-Shop (Next.js 15, Prisma, NextAuth)

This is a complete, scalable, and production-ready E-commerce platform built with modern technologies.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), Tailwind CSS, Shadcn UI, Zustand
- **Backend**: Next.js Server Actions, NextAuth.js (v5 Beta)
- **Database**: PostgreSQL (via Prisma ORM)
- **Payments**: Stripe (configured for Checkout)

## Features Included
- ✅ Modern, Minimalist UI with Dark Mode support natively via Shadcn.
- ✅ Full Authentication (Credentials, Google OAuth)
- ✅ Shopping Cart (persisted in local storage using Zustand)
- ✅ Product Browsing (Pagination, Categories)
- ✅ Checkout Flow with Stripe
- ✅ Admin Dashboard (Protected Route)
- ✅ Order History & User Profile

---

## 🚀 Installation & Setup

### 1. Install Dependencies
Make sure you have Node.js 18+ installed.

```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

You need a PostgreSQL database. If you don't have one, you can use Vercel Postgres, Supabase, or Neon.

### 3. Setup Prisma Database
Push the schema to your database and generate the Prisma Client:

```bash
npx prisma db push
npx prisma generate
```

### 4. Seed the Database
Populate the database with sample categories, products, and an admin user:

```bash
npx tsx prisma/seed.ts
```
**Default Admin Credentials:**
- Email: `admin@admin.com`
- Password: `password123`

### 5. Run the Application
Start the development server:

```bash
npm run dev
```
Navigate to `http://localhost:3000` to see your beautiful e-commerce app!

---

## 🔐 Environment Variables Detail
- `DATABASE_URL`: Connection string to your Postgres DB.
- `NEXTAUTH_SECRET`: Random string for encrypting sessions. Generate one with `openssl rand -base64 32`.
- `NEXTAUTH_URL`: Your app's base URL (e.g., `http://localhost:3000`).
- `GOOGLE_CLIENT_ID` / `SECRET`: Obtain from Google Cloud Console for OAuth.
- `STRIPE_SECRET_KEY`: Get your test key from the Stripe Dashboard.
