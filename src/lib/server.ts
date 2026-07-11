import { auth } from '@/lib/auth';
import { ApiError } from '@/lib/api';
import { canAccess, type UserRole } from '@/lib/roles';
import { getCurrentUser } from '@/services/userService';
import type { IUser } from '@/models/User';
import { redirect } from 'next/navigation';

export async function requireSession() {
  const session = await auth();
  if (!session?.user) {
    throw new ApiError('Unauthorized', 401, 'UNAUTHORIZED');
  }
  return session;
}

export async function requireCurrentUser(): Promise<IUser> {
  const session = await requireSession();
  const user = await getCurrentUser(session);
  if (!user) {
    throw new ApiError('Unauthorized', 401, 'UNAUTHORIZED');
  }
  return user;
}

export async function requireRole(roles: UserRole | UserRole[]) {
  const user = await requireCurrentUser();
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  if (!allowedRoles.includes(user.role)) {
    throw new ApiError('Forbidden', 403, 'FORBIDDEN');
  }
  return user;
}

export async function requireFeature(feature: string) {
  const user = await requireCurrentUser();
  if (!canAccess(user.role, feature)) {
    throw new ApiError('Forbidden', 403, 'FORBIDDEN');
  }
  return user;
}

export async function requirePageUser(): Promise<IUser> {
  const session = await auth();
  if (!session?.user) redirect('/auth/signin');

  const user = await getCurrentUser(session);
  if (!user) redirect('/auth/signin');

  return user;
}

export async function requirePageRole(roles: UserRole | UserRole[], fallbackPath = '/dashboard') {
  const user = await requirePageUser();
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  if (!allowedRoles.includes(user.role)) redirect(fallbackPath);
  return user;
}

export function getRequestKey(req: Request, userId?: string) {
  if (userId) return `user:${userId}`;
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const realIp = req.headers.get('x-real-ip')?.trim();
  return `ip:${forwarded || realIp || 'unknown'}`;
}
