# E-Shop Complete Full-Stack Architecture

This is a complete, scalable, and production-ready E-commerce platform built with modern technologies using a **Decoupled Architecture** (Separate Frontend and Backend) orchestrated by **Docker**.

## Architecture & Tech Stack
- **Frontend Container**: Next.js 15 (App Router), Tailwind CSS, Shadcn UI, Zustand State Management (Port `3000`).
- **Backend Container**: Node.js, Express.js, TypeScript, handling Prisma ORM & Business Logic (Port `4000`).
- **Database Container**: PostgreSQL 15 (Port `5432`).
- **Containerization**: Docker Compose

## Features Included
- ✅ Complete Monorepo structure with decoupled Frontend/Backend APIs.
- ✅ Custom JWT Authentication strategy integrating NextAuth with Express.
- ✅ Modern, Minimalist UI with Dark Mode support natively via Shadcn.
- ✅ Shopping Cart (persisted in local storage using Zustand)
- ✅ Product Browsing (Pagination, Categories)
- ✅ Secured Backend API with JWT Middleware and Prisma Client logic.
- ✅ Pre-configured `docker-compose.yml` and `Dockerfiles` for easy deployment.

---

## 🚀 Quick Start with Docker (Recommended)

Make sure you have [Docker](https://docs.docker.com/get-docker/) and Docker Compose installed.

### 1. Configure Environment Variables
Copy `.env.example` to `.env` in the root folder, backend, and frontend folders:

*(Root - Not strictly needed for Docker Compose, but good practice)*
```bash
cp .env.example .env
```

### 2. Build and Start the Application
Run the following command in the root folder to pull images, build the Next.js and Express servers, and start PostgreSQL:

```bash
docker-compose up --build -d
```

### 3. Initialize the Database
Once the containers are running, you need to sync the Prisma models and seed the initial data.
Open a new terminal and run migrations inside the backend container:

```bash
# Push Prisma Schema to Postgres
docker-compose exec backend npm run prisma:push

# Generate Prisma Client
docker-compose exec backend npm run prisma:generate

# Seed the Mock Data (Admin, Products, etc.)
docker-compose exec backend npx tsx prisma/seed.ts
```

**Default Admin Credentials:**
- Email: `admin@admin.com`
- Password: `password123`

### 4. Access the App
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:4000`

---

## 🛠 Manual Local Development (Without Docker)

If you prefer to run the servers on your host machine to debug:

### 1. Database
You must have PostgreSQL running locally or remotely, and update the `DATABASE_URL` in `backend/.env`.

### 2. Backend
```bash
cd backend
npm install
npx prisma db push
npx prisma generate
npx tsx prisma/seed.ts
npm start
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

Navigate to `http://localhost:3000` to see your separated, decoupled e-commerce app!

# eccomercePrueba
