import axios from "axios";
import crypto from "crypto";
import { NextResponse } from "next/server";

const OPayBaseURL =
  "https://testapi.opaycheckout.com/api/v1/international/payment/create";

export async function POST(req: Request) {
  try {
    const { amount, playerId, phone, name, email } = await req.json();

    const reference =
      "REF_" +
      Date.now().toString().slice(-6) +
      "_" +
      Math.random().toString(36).substring(2, 8).toUpperCase();

    const body = {
      amount: {
        currency: "NGN",
        total: amount,
      },
      callbackUrl: process.env.OPAY_WEBHOOK_URL,
      country: "NG",
      customerName: name || "Customer",
      payMethod: "BankTransfer",
      product: {
        description: "Tournament Registration",
        name: "Entry Fee",
      },
      reference,
      userInfo: {
        userEmail: email || "none@example.com",
        userId: playerId,
        userMobile: phone || "+23400000000",
        userName: name || "Player",
      },
      userPhone: phone || "+23400000000",
    };

    // Correct signature (SHA512)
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

    return NextResponse.json({
      success: true,
      reference,
      bank: {
        accountNumber: response.data.data.nextAction.transferAccountNumber,
        bankName: response.data.data.nextAction.transferBankName,
        remarkCode: response.data.data.nextAction.remarkCode,
        expiresAt: response.data.data.nextAction.expiredTimestamp,
      },
    });
  } catch (err: any) {
    console.log("OPAY ERROR:", err.response?.data || err.message);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
