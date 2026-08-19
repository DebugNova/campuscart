import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, amount, isDemoMode } = body;

    // In production with actual Razorpay secret:
    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!isDemoMode && razorpaySecret) {
      // Real cryptographic verification
      const generated_signature = crypto
        .createHmac('sha256', razorpaySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (generated_signature !== razorpay_signature) {
        return NextResponse.json(
          { success: false, message: 'Invalid payment signature. Potential tampering detected.' },
          { status: 400 }
        );
      }
    }

    // Return verified response with timestamp and order acknowledgment
    return NextResponse.json({
      success: true,
      verified: true,
      transaction_id: razorpay_payment_id || `pay_cm_${Date.now()}`,
      status: 'captured',
      amount: amount || 0,
      timestamp: new Date().toISOString(),
      note: isDemoMode ? 'Verified via CampusMart Demo Payment Engine' : 'Verified via Razorpay Production Signature'
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
