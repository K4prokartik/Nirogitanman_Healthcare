export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { listAdminUsers } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    return jsonResponse({ users: await listAdminUsers(user) });
  }, 'Admin users fetch failed');
}
