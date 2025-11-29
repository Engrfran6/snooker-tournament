import crypto from "crypto";
import { NextResponse } from "next/server";

import { getPaymentByReference, updatePayment } from "@/lib/actions/payments";
import { updatePlayer } from "@/lib/actions/players";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const body = JSON.parse(rawBody);

  const signature = req.headers.get("x-opay-signature");

  // Validate signature
  const expectedSig = crypto
    .createHmac("sha512", process.env.OPAY_SECRET_KEY!)
    .update(rawBody)
    .digest("hex");

  if (expectedSig !== signature) {
    return new NextResponse("Invalid Signature", { status: 400 });
  }

  const { reference, status } = body;

  // Only process successful payments
  if (status === "SUCCESS") {
    const payment = await getPaymentByReference(reference);
    if (!payment) return new NextResponse("Payment Not Found", { status: 404 });

    const now = new Date().toISOString();

    // Update payment table
    await updatePayment(payment.id, {
      status: "confirmed",
      confirmed_at: now,
    });

    // Update player's status
    await updatePlayer(payment.player_id, {
      payment_status: "confirmed",
      payment_confirmed_at: now,
    });
  }

  return new NextResponse("OK", { status: 200 });
}
