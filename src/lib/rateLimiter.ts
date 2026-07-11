import { connectDB } from '@/lib/db';
import { isLocalAuthFallbackEnabled } from '@/lib/localAuth';
import { RateLimit } from '@/models/RateLimit';

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 30;

interface RateEntry {
  count: number;
  expiresAt: number;
}

declare global {
  var rateLimitStore: Map<string, RateEntry> | undefined;
}

const store = global.rateLimitStore ||= new Map();

function memoryRateLimit(key: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || entry.expiresAt <= now) {
    store.set(key, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, retryAfter: Math.ceil((entry.expiresAt - now) / 1000) };
  }

  entry.count += 1;
  store.set(key, entry);
  return { allowed: true };
}

export async function rateLimit(key: string): Promise<{ allowed: boolean; retryAfter?: number }> {
  if (isLocalAuthFallbackEnabled()) {
    return memoryRateLimit(key);
  }

  await connectDB();
  const now = Date.now();
  const entry = await RateLimit.findOne({ key }).exec();

  if (!entry || entry.expiresAt.getTime() <= now) {
    await RateLimit.updateOne(
      { key },
      { $set: { count: 1, expiresAt: new Date(now + RATE_LIMIT_WINDOW_MS) } },
      { upsert: true },
    ).exec();
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, retryAfter: Math.ceil((entry.expiresAt.getTime() - now) / 1000) };
  }

  await RateLimit.updateOne({ key }, { $inc: { count: 1 } }).exec();
  return { allowed: true };
}
