export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { createMedicineForUser, fetchMedicinesForUser } from '@/services/healthService';
import { medicineSchema } from '@/lib/validators';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const medicines = await fetchMedicinesForUser(user);
    return jsonResponse({ medicines });
  }, 'Medicines fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = medicineSchema.parse(await req.json());
    const medicine = await createMedicineForUser(user, input);
    return jsonResponse({ medicine }, 201);
  }, 'Medicine create failed');
}
