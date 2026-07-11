export const runtime = 'nodejs';

import bcrypt from 'bcryptjs';
import { ApiError, jsonResponse, withApiHandler } from '@/lib/api';
import { connectDB } from '@/lib/db';
import { registerSchema } from '@/lib/validators';
import { User } from '@/models/User';

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const input = registerSchema.parse(await req.json());

    await connectDB();
    const existing = await User.findOne({ email: input.email }).lean().exec();
    if (existing) {
      throw new ApiError('An account with this email already exists', 409, 'BAD_REQUEST');
    }

    const password = await bcrypt.hash(input.password, 12);
    const user = await User.create({
      name: input.name,
      email: input.email,
      password,
      role: 'free_user',
      subscription: { plan: 'free' },
    });

    return jsonResponse({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    }, 201);
  }, 'Registration failed');
}
