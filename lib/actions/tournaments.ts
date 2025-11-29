"use server";
import { createClient } from "@/lib/supabase/server";
import type { Tournament } from "@/lib/types";

// Fetch all tournaments
export async function getTournaments(): Promise<Tournament[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tournaments")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Error fetching tournaments:", error);
    return [];
  }
  return data || [];
}

// Fetch a single tournament
export async function getTournament(id: string): Promise<Tournament | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tournaments")
    .select("*")
    .eq("id", id)
    .single();
  if (error) {
    console.error("Error fetching tournament:", error);
    return null;
  }
  return data;
}

// Create a new tournament
export async function createTournament(tournament: Partial<Tournament>) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tournaments")
    .insert([tournament]);
  if (error) throw new Error(error.message);
  return data;
}

// Update a tournament
export async function updateTournament(
  id: string,
  updates: Partial<Tournament>
) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tournaments")
    .update(updates)
    .eq("id", id);
  if (error) throw new Error(error.message);
  return data;
}

// Delete a tournament
export async function deleteTournament(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("tournaments").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return true;
}

// Increment registered players
export async function incrementRegisteredPlayers(tournamentId: string) {
  const supabase = await createClient();
  const { error } = await supabase.rpc("increment_registered_players", {
    tournament_id: tournamentId,
  });
  if (error) {
    const tournament = await getTournament(tournamentId);
    if (tournament) {
      await supabase
        .from("tournaments")
        .update({ registered_players: tournament.registered_players + 1 })
        .eq("id", tournamentId);
    }
  }
}
