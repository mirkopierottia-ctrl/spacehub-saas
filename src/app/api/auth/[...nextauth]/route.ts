import NextAuth, { DefaultSession, DefaultUser } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
    } & DefaultSession["user"]
  }
  interface User extends DefaultUser {
    role: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string
  }
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Demo Login',
      credentials: {
        username: { label: "Role", type: "text", placeholder: "admin | user" },
        password: { label: "Password (any)", type: "password" }
      },
      async authorize(credentials, req) {
        // Autenticación simulada para la demo
        if (credentials?.username === "admin") {
          return { id: "tenant-1", name: "Coworking Admin", email: "admin@spacehub.com", role: "TENANT_ADMIN" }
        }
        if (credentials?.username === "user") {
          return { id: "user-1", name: "Cliente VIP", email: "cliente@vip.com", role: "USER" }
        }
        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role
        session.user.id = token.sub as string
      }
      return session
    }
  },
  pages: {
    signIn: '/login', // Ruta personalizada opcional
  }
})

export { handler as GET, handler as POST }
