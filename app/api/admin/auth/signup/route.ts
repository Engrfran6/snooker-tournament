import { createClient } from "@/lib/supabase/server";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password)
      return NextResponse.json({ success: false, error: "Missing fields" });

    const supabase = await createClient();

    const hashed = await bcrypt.hash(password, 10);

    const { error } = await supabase
      .from("admins")
      .insert({ email, password_hash: hashed });

    if (error)
      return NextResponse.json({ success: false, error: error.message });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
