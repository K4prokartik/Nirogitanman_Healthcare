import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import { isGoogleAuthConfigured } from '@/lib/googleAuth';
import { createLocalUser, isLocalAuthFallbackEnabled, LOCAL_AUTH_PASSWORD } from '@/lib/localAuth';
import { logError } from '@/lib/logger';
import { normalizeRole } from '@/lib/roles';
import { credentialsSchema } from '@/lib/validators';

const googleProvider =
  isGoogleAuthConfigured()
    ? [
        Google({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
      ]
    : [];

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    ...googleProvider,
    Credentials({
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        if (isLocalAuthFallbackEnabled() && parsed.data.password === LOCAL_AUTH_PASSWORD) {
          const user = createLocalUser(parsed.data.email);
          return { id: user._id.toString(), name: user.name, email: user.email, image: user.image, role: normalizeRole(user.role) };
        }

        try {
          const bcrypt = (await import('bcryptjs')).default;
          const { getUserByEmail } = await import('@/services/userService');
          const user = await getUserByEmail(parsed.data.email);
          if (!user || !user.password) return null;

          const valid = await bcrypt.compare(parsed.data.password, user.password);
          if (!valid) return null;

          return { id: user._id.toString(), name: user.name, email: user.email, image: user.image, role: normalizeRole(user.role) };
        } catch (error) {
          logError('Credentials authorize failed', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        if (!user.email) return false;
        try {
          const { getUserByEmail } = await import('@/services/userService');
          const existing = await getUserByEmail(user.email);
          if (!existing) {
            const { connectDB } = await import('@/lib/db');
            const { User } = await import('@/models/User');
            await connectDB();
            await User.create({
              name: user.name || user.email.split('@')[0],
              email: user.email,
              image: user.image,
              role: 'free_user',
              subscription: { plan: 'free' },
            });
          }
        } catch (error) {
          logError('Google signIn callback failed', error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = normalizeRole(user.role);
      }

      if (token.email && (!token.id || !token.role)) {
        try {
          const { getUserByEmail } = await import('@/services/userService');
          const dbUser = await getUserByEmail(token.email as string);
          token.id = dbUser?._id.toString() ?? token.id;
          token.role = normalizeRole(dbUser?.role);
        } catch (error) {
          logError('JWT callback failed to resolve role', error);
          token.role = 'free_user';
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        if (typeof token.id === 'string') {
          session.user.id = token.id;
        }
        session.user.role = normalizeRole(token.role);
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
    error:  '/auth/signin',
  },
  session: { strategy: 'jwt', maxAge: 30 * 24 * 60 * 60, updateAge: 24 * 60 * 60 },
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
});
