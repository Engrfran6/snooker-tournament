"use server";

import { createClient } from "@/lib/supabase/server";
import type { Payment } from "@/lib/types";

export async function getPaymentByPlayerId(
  playerId: string
): Promise<Payment | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("payments")
    .select("*")
    .eq("player_id", playerId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error("Error fetching payment:", error);
    return null;
  }

  return data;
}

export async function createPayment(
  payment: Omit<Payment, "id" | "created_at">
): Promise<Payment | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("payments")
    .insert({
      player_id: payment.player_id,
      tournament_id: payment.tournament_id,
      amount: payment.amount,
      status: payment.status,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating payment:", error);
    return null;
  }

  return data;
}

export async function updatePayment(
  id: string,
  updates: Partial<Payment>
): Promise<Payment | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("payments")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating payment:", error);
    return null;
  }

  return data;
}

export async function getPaymentByReference(reference: string) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("payments")
    .select("*")
    .eq("opay_reference", reference)
    .single();

  return data;
}
