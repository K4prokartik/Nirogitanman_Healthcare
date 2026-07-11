export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { reviewSchema } from '@/lib/validators';
import { listReviewsForDoctor, upsertDoctorReview } from '@/services/platformService';

export async function GET(req: Request) {
  return withApiHandler(async () => {
    await requireCurrentUser();
    const doctorId = new URL(req.url).searchParams.get('doctorId');
    if (!doctorId) return jsonResponse({ reviews: [] });
    return jsonResponse({ reviews: await listReviewsForDoctor(doctorId) });
  }, 'Reviews fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = reviewSchema.parse(await req.json());
    return jsonResponse({ review: await upsertDoctorReview(user, input) }, 201);
  }, 'Review save failed');
}
