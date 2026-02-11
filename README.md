# Inventory & Billing Web Application

A full-stack, deployment-ready Inventory and Billing system built with **Next.js (TypeScript, App Router)** + **Node.js/Express** + **MongoDB (Mongoose)**.

## Features
- JWT authentication with refresh token rotation via HttpOnly cookies.
- Role-based access control (`admin`, `staff`) and route protection.
- Dashboard with KPI cards, low-stock alerts, recent transactions, and sales chart.
- CRUD modules for Products, Customers, Purchases, Expenses, Suppliers.
- Billing/Sales invoice creation with GST, discounts, stock deduction, and print-ready flow.
- Reports API for daily/weekly/monthly sales, expense summary, and profit/loss.
- Secure middleware: helmet, CORS, rate limit, mongo sanitize, XSS clean, HPP.
- Validation via Zod and centralized API response format.

## Structure

- Frontend (Next.js)
  - `app/` routes for dashboard, products, customers, sales, purchases, expenses, reports, login, register
  - `components/`, `lib/`, `hooks/`, `types/`
- Backend (Express)
  - `server/config`
  - `server/controllers`
  - `server/models`
  - `server/routes`
  - `server/middlewares`
  - `server/utils`
  - `server/validations`

## Setup

1. Copy env file:
   ```bash
   cp .env.example .env
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Install backend dependencies:
   ```bash
   npm install --prefix server
   ```
4. Start backend:
   ```bash
   npm run server:dev
   ```
5. Start frontend:
   ```bash
   npm run dev
   ```

## Deployment
- Frontend can be deployed to Vercel.
- Backend can be deployed on Render/Railway/EC2.
- MongoDB Atlas recommended for production DB.
- Configure secure production env vars and `CLIENT_ORIGIN`.
