export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { createConsultationForUser, fetchConsultationsForUser } from '@/services/healthService';
import { consultationSchema } from '@/lib/validators';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const consultations = await fetchConsultationsForUser(user);
    return jsonResponse({ consultations });
  }, 'Consultations fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = consultationSchema.parse(await req.json());
    const consultation = await createConsultationForUser(user, input);
    return jsonResponse({ consultation }, 201);
  }, 'Consultation create failed');
}
