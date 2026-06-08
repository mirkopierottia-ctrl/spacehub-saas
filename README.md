# SpaceHub - Multi-Tenant Coworking SaaS 🚀

SpaceHub is a modern, multi-tenant SaaS platform built for coworking spaces and shared offices. This project demonstrates advanced **Full-Stack architecture** focusing on robust Access Control (RBAC), database relationships, and financial integrations.

## ✨ Key Features
- **Multi-tenant Architecture:** Data isolation between different workspaces.
- **Role-Based Access Control (RBAC):** Strict permissions dividing Users, Admins, and SuperAdmins.
- **Authentication & Security:** Secure session management using NextAuth.
- **Database Modeling:** Relational entities managed with Prisma ORM.
- **Financial Integration:** Simulated Stripe Checkout flow for booking spaces.
- **Server-Side Rendering:** Utilizing Next.js 14 App Router for optimal SEO and performance.

## 🛠️ Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database ORM:** Prisma
- **Authentication:** NextAuth.js
- **Styling:** Tailwind CSS + Lucide Icons
- **Deployment:** Ready for Vercel

## ⚙️ Technical Decisions & Architecture
* **Why Prisma?** Selected for its type-safety and seamless integration with TypeScript. In this demo, SQLite is used for rapid prototyping, but the schema is perfectly structured to migrate to PostgreSQL.
* **Why NextAuth?** It provides a highly secure, cookie-based session management system that easily integrates with our Prisma database to validate user roles on every restricted route.
* **Why Server Components?** Dashboards and private routes are heavily reliant on React Server Components (RSC) to minimize client-side JavaScript, ensuring fast load times and impenetrable route protection.

## 🚀 Getting Started

To run this project locally:

```bash
# 1. Clone the repository
git clone https://github.com/mirkopierottia-ctrl/spacehub-saas.git

# 2. Install dependencies
npm install

# 3. Setup the database
npx prisma generate
npx prisma db push

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👨‍💻 Author
**Mirko Pierotti** - *Senior Frontend Engineer*
[LinkedIn](https://www.linkedin.com) | [Portfolio](https://mirkopierottia-ctrl.github.io/Portfolio)
