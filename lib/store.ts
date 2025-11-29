// Storage keys
const STORAGE_KEYS = {
  TOURNAMENTS: "snooker_tournaments",
  PLAYERS: "snooker_players",
  MATCHES: "snooker_matches",
  PAYMENTS: "snooker_payments",
  NUMBER_SLOTS: "snooker_number_slots",
}

// Session storage for current player (client-side only)
const CURRENT_PLAYER_KEY = "snooker_current_player_id"

export function setCurrentPlayerId(playerId: string | null) {
  if (typeof window === "undefined") return
  if (playerId) {
    sessionStorage.setItem(CURRENT_PLAYER_KEY, playerId)
  } else {
    sessionStorage.removeItem(CURRENT_PLAYER_KEY)
  }
}

export function getCurrentPlayerId(): string | null {
  if (typeof window === "undefined") return null
  return sessionStorage.getItem(CURRENT_PLAYER_KEY)
}

// Generate unique ID (client-side utility - though Supabase generates UUIDs)
export function generateId(): string {
  return crypto.randomUUID()
}
