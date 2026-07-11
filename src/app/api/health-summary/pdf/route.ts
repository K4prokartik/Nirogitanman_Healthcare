export const runtime = 'nodejs';

import { withApiHandler } from '@/lib/api';
import { requireCurrentUser } from '@/lib/server';
import { generateHealthSummaryPdf } from '@/services/platformService';

export async function GET() {
  return withApiHandler(async () => {
    const user = await requireCurrentUser();
    const pdf = await generateHealthSummaryPdf(user);
    return new Response(pdf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="health-summary.pdf"',
        'Cache-Control': 'no-store',
      },
    });
  }, 'Health summary generation failed');
}
