// /app/api/admin/tournament/create/route.ts
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: Request) {
  const supabase = await createClient();
  try {
    const user = await supabase.auth.getUser();
    if (!user.data.user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const {
      name,
      organizer,
      start_date,
      end_date,
      max_players,
      entry_fee,
      tournament_type,
      match_days,
    } = await req.json();

    const { data, error } = await supabase.from("tournaments").insert([
      {
        id: uuidv4(),
        name,
        organizer,
        start_date,
        end_date,
        max_players,
        registered_players: 0,
        entry_fee,
        tournament_type,
        match_days,
        status: "upcoming",
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) throw error;
    return NextResponse.json({ success: true, tournament: data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message });
  }
}
