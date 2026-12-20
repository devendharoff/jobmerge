import { NextResponse } from 'next/server';
import { processRazorpayWebhook } from '../../../../../services/billingService';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signatureHeader = request.headers.get('x-razorpay-signature');
    const eventIdHeader = request.headers.get('x-razorpay-event-id');

    const result = await processRazorpayWebhook({
      rawBody,
      signatureHeader,
      eventIdHeader,
    });

    return NextResponse.json(result.body, { status: result.status });
  } catch (err) {
    console.error('[BillingWebhook] Next.js route error:', (err as Error)?.message);
    return NextResponse.json(
      { received: false, outcome: 'rejected', error: 'Webhook processing error.' },
      { status: 500 }
    );
  }
}
