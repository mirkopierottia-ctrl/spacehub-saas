# SpaceHub SaaS

SpaceHub is a multi-tenant platform I built to handle coworking spaces and shared office administration. The core focus of this project is demonstrating a robust full-stack architecture with strict data isolation between tenants, leveraging Next.js 14 and the App Router for server-side rendering.

The system features a complete Role-Based Access Control (RBAC) implementation. By integrating NextAuth for secure session management and Prisma ORM for relational database modeling, the application ensures that Users, Admins, and SuperAdmins have strictly defined boundaries. In this prototype, I used SQLite to quickly validate the data schema, though the design is completely prepared for a PostgreSQL migration in a production environment. 

For the financial side of the platform, I integrated a simulated Stripe Checkout flow to demonstrate how space bookings and transactions would be handled in a real-world scenario. The entire dashboard and private routing system relies heavily on React Server Components (RSC) to minimize client-side JavaScript, which significantly improves load times and guarantees that unauthorized users cannot access protected routes.

To run the application locally, you can clone the repository, run `npm install`, and then execute `npx prisma generate` followed by `npx prisma db push` to initialize the local database. Finally, running `npm run dev` will start the server on localhost:3000.
