"use server"

import { createClient } from "@/lib/supabase/server"
import type { NumberSlot } from "@/lib/types"

export async function getNumberSlots(tournamentId: string): Promise<NumberSlot[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("number_slots")
    .select("*")
    .eq("tournament_id", tournamentId)
    .order("position", { ascending: true })

  if (error) {
    console.error("Error fetching number slots:", error)
    return []
  }

  return data || []
}

export async function initializeNumberSlots(tournamentId: string, maxPlayers: number): Promise<NumberSlot[]> {
  const supabase = await createClient()

  // Check if slots already exist
  const existingSlots = await getNumberSlots(tournamentId)
  if (existingSlots.length > 0) {
    return existingSlots
  }

  const uniqueNumbers = Math.floor(maxPlayers / 2)
  const numbers: number[] = []

  // Create pairs
  for (let i = 1; i <= uniqueNumbers; i++) {
    numbers.push(i, i)
  }

  // Fisher-Yates shuffle
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[numbers[i], numbers[j]] = [numbers[j], numbers[i]]
  }

  const slots = numbers.map((num, idx) => ({
    tournament_id: tournamentId,
    number: num,
    position: idx,
    is_selected: false,
  }))

  const { data, error } = await supabase.from("number_slots").insert(slots).select()

  if (error) {
    console.error("Error initializing number slots:", error)
    return []
  }

  return data || []
}

export async function selectNumberSlot(
  tournamentId: string,
  position: number,
  playerId: string,
): Promise<NumberSlot | null> {
  const supabase = await createClient()

  // First check if slot is available
  const { data: slot, error: fetchError } = await supabase
    .from("number_slots")
    .select("*")
    .eq("tournament_id", tournamentId)
    .eq("position", position)
    .single()

  if (fetchError || !slot) {
    console.error("Error fetching slot:", fetchError)
    return null
  }

  if (slot.is_selected) {
    // Slot already taken
    return null
  }

  // Update the slot
  const { data, error } = await supabase
    .from("number_slots")
    .update({
      is_selected: true,
      selected_by: playerId,
    })
    .eq("tournament_id", tournamentId)
    .eq("position", position)
    .eq("is_selected", false) // Extra safety check
    .select()
    .single()

  if (error) {
    console.error("Error selecting number:", error)
    return null
  }

  return data
}
