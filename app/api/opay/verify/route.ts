import { getPaymentByReference, updatePayment } from "@/lib/actions/payments";
import { updatePlayer } from "@/lib/actions/players";
import axios from "axios";
import crypto from "crypto";
import { NextResponse } from "next/server";

const OPayBaseURL =
  "https://testapi.opaycheckout.com/api/v1/international/cashier/status";

export async function POST(req: Request) {
  try {
    const { reference } = await req.json();

    // ✅ Dev mode: mock success to avoid OPay test environment issues
    if (process.env.NODE_ENV === "development") {
      const payment = await getPaymentByReference(reference);
      if (!payment) return NextResponse.json({ success: false });

      const now = new Date().toISOString();

      await updatePayment(payment.id, {
        status: "confirmed",
        confirmed_at: now,
      });

      await updatePlayer(payment.player_id, {
        payment_status: "confirmed",
        payment_confirmed_at: now,
      });

      return NextResponse.json({ success: true });
    }

    // Prod mode: call OPay API
    const body = { country: "NG", reference };

    const signature = crypto
      .createHmac("sha512", process.env.OPAY_SECRET_KEY!)
      .update(JSON.stringify(body))
      .digest("hex");

    const response = await axios.post(OPayBaseURL, body, {
      headers: {
        Authorization: `Bearer ${signature}`,
        MerchantId: process.env.OPAY_MERCHANT_ID!,
        "Content-Type": "application/json",
      },
    });

    const status = response.data?.data?.status;

    if (status === "SUCCESS") {
      const payment = await getPaymentByReference(reference);
      if (!payment) return NextResponse.json({ success: false });

      const now = new Date().toISOString();

      await updatePayment(payment.id, {
        status: "confirmed",
        confirmed_at: now,
      });

      await updatePlayer(payment.player_id, {
        payment_status: "confirmed",
        payment_confirmed_at: now,
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false });
  } catch (error: any) {
    console.log("VERIFY ERROR:", error.response?.data || error.message);
    return NextResponse.json({ success: false, error: error.message });
  }
}
