import { connectDB } from '@/lib/db';
import { createLocalUser, isLocalUserId } from '@/lib/localAuth';
import { User } from '@/models/User';
import type { IUser } from '@/models/User';
import type { Session } from 'next-auth';

export async function getUserByEmail(email: string): Promise<IUser | null> {
  await connectDB();
  return User.findOne({ email: email.toLowerCase() }).select('+password').exec();
}

export async function getUserById(id: string): Promise<IUser | null> {
  await connectDB();
  return User.findById(id).exec();
}

export async function getCurrentUser(session: Session | { user?: { id?: string; email?: string } }): Promise<IUser | null> {
  if (isLocalUserId(session.user?.id) && session.user?.email) {
    return createLocalUser(session.user.email);
  }

  if (session.user?.id) {
    const user = await getUserById(session.user.id);
    if (user) return user;
  }

  const email = session.user?.email;
  if (!email) return null;
  return getUserByEmail(email);
}
