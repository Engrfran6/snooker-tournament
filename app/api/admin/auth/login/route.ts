import { createClient } from "@/lib/supabase/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const supabase = await createClient();

  const { data: admin } = await supabase
    .from("admins")
    .select("*")
    .eq("email", email)
    .single();

  if (!admin)
    return NextResponse.json({ success: false, error: "Invalid credentials" });

  const match = await bcrypt.compare(password, admin.password_hash);
  if (!match)
    return NextResponse.json({ success: false, error: "Invalid credentials" });

  // Create admin token
  const token = jwt.sign(
    { id: admin.id, email: admin.email },
    process.env.ADMIN_JWT_SECRET!,
    { expiresIn: "7d" }
  );

  // Save to cookie
  const cookieStore = await cookies();
  cookieStore.set("admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return NextResponse.json({ success: true });
}
