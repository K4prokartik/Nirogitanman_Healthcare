export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { vitalSchema } from '@/lib/validators';
import { createVital, listVitals } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    return jsonResponse({ vitals: await listVitals(user) });
  }, 'Vitals fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = vitalSchema.parse(await req.json());
    return jsonResponse({ vital: await createVital(user, input) }, 201);
  }, 'Vital create failed');
}
