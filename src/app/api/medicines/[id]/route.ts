export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { idParamSchema, medicineSchema } from '@/lib/validators';
import { deleteMedicineForUser, updateMedicineForUser } from '@/services/healthService';

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    const input = medicineSchema.partial().parse(await req.json());
    return jsonResponse({ medicine: await updateMedicineForUser(user, id, input) });
  }, 'Medicine update failed');
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const { id } = idParamSchema.parse(await context.params);
    await deleteMedicineForUser(user, id);
    return jsonResponse({ deleted: true });
  }, 'Medicine delete failed');
}
