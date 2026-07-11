export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { idParamSchema, userRoleSchema } from '@/lib/validators';
import { updateAdminUserRole } from '@/services/platformService';

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    const role = userRoleSchema.parse((await req.json()).role);
    return jsonResponse({ user: await updateAdminUserRole(user, id, role) });
  }, 'Admin role update failed');
}
