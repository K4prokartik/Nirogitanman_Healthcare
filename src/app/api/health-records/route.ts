export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { healthRecordSchema } from '@/lib/validators';
import { createHealthRecord, listHealthRecords } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    return jsonResponse({ records: await listHealthRecords(user) });
  }, 'Health records fetch failed');
}

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = healthRecordSchema.parse(await req.json());
    return jsonResponse({ record: await createHealthRecord(user, input) }, 201);
  }, 'Health record create failed');
}
