# SpaceHub SaaS

SpaceHub is a multi-tenant SaaS platform built for coworking spaces and shared offices. This project focuses on demonstrating full-stack architecture, including Role-Based Access Control (RBAC), database relationships, and financial integrations.

## Key Features
- Multi-tenant Architecture: Data isolation between different workspaces.
- Role-Based Access Control (RBAC): Strict permissions dividing Users, Admins, and SuperAdmins.
- Authentication & Security: Secure session management using NextAuth.
- Database Modeling: Relational entities managed with Prisma ORM.
- Financial Integration: Simulated Stripe Checkout flow for booking spaces.
- Server-Side Rendering: Utilizing Next.js 14 App Router for optimal SEO and performance.

## Tech Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript
- Database ORM: Prisma
- Authentication: NextAuth.js
- Styling: Tailwind CSS
- Deployment: Vercel

## Architecture
- Prisma: Selected for its type-safety and seamless integration with TypeScript. SQLite is used for rapid prototyping, but the schema is structured to migrate to PostgreSQL easily.
- NextAuth: Provides a highly secure, cookie-based session management system that integrates with the Prisma database to validate user roles on restricted routes.
- Server Components: Dashboards and private routes rely on React Server Components (RSC) to minimize client-side JavaScript, ensuring fast load times and route protection.

## Setup Instructions

To run this project locally:

```bash
git clone https://github.com/mirkopierottia-ctrl/spacehub-saas.git
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open http://localhost:3000 in your browser.

## Author
Mirko Pierotti - Senior Frontend Engineer
