"use server"

import { createClient } from "@/lib/supabase/server"
import type { Match } from "@/lib/types"

export async function getMatchByPlayerId(playerId: string): Promise<Match | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("matches")
    .select("*")
    .or(`player1_id.eq.${playerId},player2_id.eq.${playerId}`)
    .limit(1)
    .single()

  if (error) {
    // No match found
    return null
  }

  return data
}

export async function createMatch(match: Omit<Match, "id" | "created_at">): Promise<Match | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("matches")
    .insert({
      tournament_id: match.tournament_id,
      player1_id: match.player1_id,
      player2_id: match.player2_id,
      status: match.status,
    })
    .select()
    .single()

  if (error) {
    console.error("Error creating match:", error)
    return null
  }

  return data
}

export async function updateMatch(id: string, updates: Partial<Match>): Promise<Match | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("matches").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("Error updating match:", error)
    return null
  }

  return data
}
