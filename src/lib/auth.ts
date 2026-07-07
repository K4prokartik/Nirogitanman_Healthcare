import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import type { UserRole } from "@/lib/roles";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      credentials: {
        email:    { label: "Email",    type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = z.object({
          email:    z.string().email(),
          password: z.string().min(6),
        }).safeParse(credentials);
        if (!parsed.success) return null;
        try {
          const { connectDB } = await import("@/lib/db");
          const { User } = await import("@/models/User");
          const bcrypt = (await import("bcryptjs")).default;
          await connectDB();
          const user = await User.findOne({ email: parsed.data.email });
          if (!user || !user.password) return null;
          const valid = await bcrypt.compare(parsed.data.password, user.password);
          if (!valid) return null;
          return { id: user._id.toString(), name: user.name, email: user.email, image: user.image, role: user.role };
        } catch { return null; }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          const { connectDB } = await import("@/lib/db");
          const { User } = await import("@/models/User");
          await connectDB();
          const existing = await User.findOne({ email: user.email });
          if (!existing) {
            await User.create({ name: user.name, email: user.email, image: user.image, role: "free_user" });
          }
        } catch { return false; }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: UserRole }).role ?? "free_user";
      }
      if (token.email && !token.role) {
        try {
          const { connectDB } = await import("@/lib/db");
          const { User } = await import("@/models/User");
          await connectDB();
          const dbUser = await User.findOne({ email: token.email });
          token.role = dbUser?.role ?? "free_user";
        } catch { token.role = "free_user"; }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { role?: UserRole }).role = (token.role as UserRole) ?? "free_user";
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
    error:  "/auth/signin",
  },
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
});
