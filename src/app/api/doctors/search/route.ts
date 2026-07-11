export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { doctorSearchSchema } from '@/lib/validators';
import { searchDoctors } from '@/services/platformService';

export async function GET(req: Request) {
  return withApiHandler(async () => {
    await requireCurrentUser();
    const url = new URL(req.url);
    const input = doctorSearchSchema.parse({
      q: url.searchParams.get('q') ?? '',
      specialty: url.searchParams.get('specialty') ?? undefined,
    });
    const doctors = await searchDoctors(input.q, input.specialty);
    return jsonResponse({ doctors });
  }, 'Doctor search failed');
}
