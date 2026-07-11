import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;

if (!uri || uri.includes('username:password') || uri.includes('cluster0.xxxxx.mongodb.net')) {
  console.error('Set a real MONGODB_URI before running npm run seed.');
  process.exit(1);
}

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, select: false },
  image: { type: String, trim: true },
  role: { type: String, enum: ['admin', 'doctor', 'paid_user', 'free_user'], default: 'free_user', index: true },
  subscription: {
    plan: { type: String, enum: ['free', 'paid'], default: 'free' },
    expiresAt: Date,
  },
  emailVerified: Date,
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const password = await bcrypt.hash(process.env.SEED_PASSWORD || 'password123', 12);

const users = [
  { name: 'Demo Patient', email: 'patient@nirogitanman.local', role: 'paid_user', subscription: { plan: 'paid' } },
  { name: 'Admin User', email: 'admin@nirogitanman.local', role: 'admin', subscription: { plan: 'paid' } },
  { name: 'Dr. Asha Mehra', email: 'asha.mehra@nirogitanman.local', role: 'doctor', subscription: { plan: 'paid' } },
  { name: 'Dr. Rohan Sen', email: 'rohan.sen@nirogitanman.local', role: 'doctor', subscription: { plan: 'paid' } },
];

await mongoose.connect(uri, { bufferCommands: false });

for (const user of users) {
  await User.updateOne(
    { email: user.email },
    { $setOnInsert: { ...user, password } },
    { upsert: true },
  );
}

await mongoose.disconnect();

console.log(`Seeded ${users.length} users. Password: ${process.env.SEED_PASSWORD || 'password123'}`);
