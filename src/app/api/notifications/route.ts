export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { notificationSchema } from '@/lib/validators';
import { createNotificationForUser, listNotifications } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    return jsonResponse({ notifications: await listNotifications(user) });
  }, 'Notifications fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = notificationSchema.parse(await req.json());
    return jsonResponse({ notification: await createNotificationForUser(user, input) }, 201);
  }, 'Notification create failed');
}
