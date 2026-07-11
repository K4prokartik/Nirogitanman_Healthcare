export const runtime = 'nodejs';

import { jsonResponse, withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { paymentOrderSchema } from '@/lib/validators';
import { createPaymentOrder } from '@/services/platformService';

export async function POST(req: Request) {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const input = paymentOrderSchema.parse(await req.json());
    return jsonResponse({ order: await createPaymentOrder(user, input) }, 201);
  }, 'Payment order create failed');
}
