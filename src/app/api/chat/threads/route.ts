export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { chatThreadSchema } from '@/lib/validators';
import { createOrFindChatThread, listChatThreads } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    return jsonResponse({ threads: await listChatThreads(user) });
  }, 'Chat threads fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = chatThreadSchema.parse(await req.json());
    return jsonResponse({ thread: await createOrFindChatThread(user, input.participantId) }, 201);
  }, 'Chat thread create failed');
}
