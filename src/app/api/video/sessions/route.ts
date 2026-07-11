export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { videoSessionSchema } from '@/lib/validators';
import { createVideoSession } from '@/services/platformService';

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = videoSessionSchema.parse(await req.json());
    return jsonResponse({ session: await createVideoSession(user, input.consultationId) }, 201);
  }, 'Video session create failed');
}
