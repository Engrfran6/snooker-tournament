"use server"

import { createClient } from "@/lib/supabase/server"
import type { Player } from "@/lib/types"
import { incrementRegisteredPlayers } from "./tournaments"

export async function getPlayer(id: string): Promise<Player | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("players").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching player:", error)
    return null
  }

  return data
}

export async function getPlayersByTournament(tournamentId: string): Promise<Player[]> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("players").select("*").eq("tournament_id", tournamentId)

  if (error) {
    console.error("Error fetching players:", error)
    return []
  }

  return data || []
}

export async function isNicknameTaken(tournamentId: string, nickname: string): Promise<boolean> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("players")
    .select("id")
    .eq("tournament_id", tournamentId)
    .ilike("nickname", nickname)
    .limit(1)

  if (error) {
    console.error("Error checking nickname:", error)
    return false
  }

  return (data?.length || 0) > 0
}

export async function createPlayer(player: Omit<Player, "id" | "registered_at">): Promise<Player | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("players")
    .insert({
      tournament_id: player.tournament_id,
      nickname: player.nickname,
      whatsapp_number: player.whatsapp_number,
      payment_status: player.payment_status,
    })
    .select()
    .single()

  if (error) {
    console.error("Error creating player:", error)
    return null
  }

  // Increment tournament registered players count
  await incrementRegisteredPlayers(player.tournament_id)

  return data
}

export async function updatePlayer(id: string, updates: Partial<Player>): Promise<Player | null> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("players").update(updates).eq("id", id).select().single()

  if (error) {
    console.error("Error updating player:", error)
    return null
  }

  return data
}

export async function findPlayerByIdentifier(tournamentId: string, identifier: string): Promise<Player | null> {
  const supabase = await createClient()

  // Clean up phone number for comparison
  const cleanedIdentifier = identifier.replace(/\D/g, "")

  // Try to find by nickname first (case insensitive)
  const { data: byNickname } = await supabase
    .from("players")
    .select("*")
    .eq("tournament_id", tournamentId)
    .ilike("nickname", identifier)
    .limit(1)
    .single()

  if (byNickname) return byNickname

  // Try to find by phone number
  const { data: byPhone } = await supabase.from("players").select("*").eq("tournament_id", tournamentId)

  // Check phone numbers (cleaned)
  const player = byPhone?.find((p) => p.whatsapp_number.replace(/\D/g, "") === cleanedIdentifier)

  return player || null
}

export async function findMatchingPlayer(
  tournamentId: string,
  number: number,
  excludePlayerId: string,
): Promise<Player | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("players")
    .select("*")
    .eq("tournament_id", tournamentId)
    .eq("assigned_number", number)
    .eq("payment_status", "confirmed")
    .neq("id", excludePlayerId)
    .limit(1)
    .single()

  if (error) {
    // No matching player found
    return null
  }

  return data
}
