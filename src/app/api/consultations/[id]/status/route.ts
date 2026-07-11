export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { consultationStatusSchema, idParamSchema } from '@/lib/validators';
import { updateConsultationStatusForUser } from '@/services/healthService';

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    const { status } = consultationStatusSchema.parse(await req.json());
    return jsonResponse({ consultation: await updateConsultationStatusForUser(user, id, status) });
  }, 'Consultation status update failed');
}
