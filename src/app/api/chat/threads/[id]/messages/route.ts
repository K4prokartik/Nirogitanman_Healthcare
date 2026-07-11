export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { chatMessageSchema, idParamSchema } from '@/lib/validators';
import { createChatMessage, listChatMessages } from '@/services/platformService';

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    return jsonResponse({ messages: await listChatMessages(user, id) });
  }, 'Chat messages fetch failed');
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    const input = chatMessageSchema.parse(await req.json());
    return jsonResponse({ message: await createChatMessage(user, id, input.message) }, 201);
  }, 'Chat message create failed');
}
