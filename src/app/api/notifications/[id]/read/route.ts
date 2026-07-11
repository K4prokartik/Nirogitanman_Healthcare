export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { idParamSchema } from '@/lib/validators';
import { markNotificationRead } from '@/services/platformService';

export async function POST(_req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    return jsonResponse({ notification: await markNotificationRead(user, id) });
  }, 'Notification update failed');
}
