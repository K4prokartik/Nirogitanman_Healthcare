export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { familyProfileSchema } from '@/lib/validators';
import { createFamilyProfile, listFamilyProfiles } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    return jsonResponse({ profiles: await listFamilyProfiles(user) });
  }, 'Family profiles fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = familyProfileSchema.parse(await req.json());
    return jsonResponse({ profile: await createFamilyProfile(user, input) }, 201);
  }, 'Family profile create failed');
}
