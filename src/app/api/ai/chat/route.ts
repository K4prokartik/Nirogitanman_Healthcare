export const runtime = 'nodejs';

import { ApiError, jsonResponse, withApiHandler } from '@/lib/api';
import { aiChatSchema } from '@/lib/validators';
import { rateLimit } from '@/lib/rateLimiter';
import { sendAIMessage } from '@/services/ai/client';
import { getRequestKey, requireCurrentUser } from '@/lib/server';
import { AIInteraction } from '@/models/AIInteraction';
import { isLocalUserId } from '@/lib/localAuth';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    if (isLocalUserId(user._id.toString())) {
      return jsonResponse({ interactions: [] });
    }

    const interactions = await AIInteraction.find({ userId: user._id.toString(), type: 'chat' })
      .sort({ createdAt: 1 })
      .limit(100)
      .lean()
      .exec();

    return jsonResponse({
      interactions: interactions.map((interaction) => ({
        id: interaction._id.toString(),
        input: interaction.input,
        output: interaction.output,
        status: interaction.status,
        createdAt: interaction.createdAt.toISOString(),
      })),
    });
  }, 'AI chat history fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();

    const key = getRequestKey(req, user._id.toString());
    const limiter = await rateLimit(key);
    if (!limiter.allowed) {
      throw new ApiError(`Rate limit exceeded. Try again in ${limiter.retryAfter ?? 60} seconds.`, 429, 'RATE_LIMITED');
    }

    const body = await req.json();
    const input = aiChatSchema.parse(body);

    try {
      const aiResponse = await sendAIMessage({ ...input, userId: user._id.toString() });
      if (!isLocalUserId(user._id.toString())) {
        try {
          await AIInteraction.create({
            userId: user._id.toString(),
            type: 'chat',
            status: 'completed',
            input,
            output: aiResponse,
          });
        } catch {
          // Response delivery should not fail because analytics persistence failed.
        }
      }
      return jsonResponse({ reply: aiResponse.reply });
    } catch (error) {
      if (!isLocalUserId(user._id.toString())) {
        try {
          await AIInteraction.create({
            userId: user._id.toString(),
            type: 'chat',
            status: 'failed',
            input,
            errorMessage: error instanceof Error ? error.message : 'Unknown AI provider error',
          });
        } catch {
          // Preserve the original AI error.
        }
      }
      throw error;
    }
  }, 'AI chat request failed');
}
