import type { IUser } from '@/models/User';
import type { UserRole } from '@/lib/roles';

const PLACEHOLDER_MONGO_PARTS = [
  'username:password',
  'cluster0.xxxxx.mongodb.net',
];

export const LOCAL_AUTH_PASSWORD = process.env.DEV_LOGIN_PASSWORD || 'password123';

export function isLocalAuthFallbackEnabled() {
  const mongoUri = process.env.MONGODB_URI || '';
  return process.env.NODE_ENV !== 'production' && PLACEHOLDER_MONGO_PARTS.some((part) => mongoUri.includes(part));
}

export function createLocalUser(email: string): IUser {
  const now = new Date();
  const normalizedEmail = email.trim().toLowerCase();
  const name = normalizedEmail.split('@')[0] || 'Local User';
  const role = (process.env.DEV_LOGIN_ROLE as UserRole | undefined) || 'paid_user';

  return {
    _id: { toString: () => 'local-dev-user' },
    id: 'local-dev-user',
    name,
    email: normalizedEmail,
    role,
    subscription: { plan: role === 'free_user' ? 'free' : 'paid' },
    createdAt: now,
    updatedAt: now,
  } as unknown as IUser;
}

export function isLocalUserId(id: string | undefined) {
  return isLocalAuthFallbackEnabled() && id === 'local-dev-user';
}
