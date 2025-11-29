export interface Tournament {
  id: string;
  name: string;
  organizer: string;
  start_date: string;
  end_date: string;
  max_players: number;
  registered_players: number;
  entry_fee: number;
  tournament_type: "knockout" | "round-robin";
  match_days: string[];
  status: "upcoming" | "active" | "completed";
  opay_account_name: string;
  created_at: string;
}

export interface Player {
  id: string;
  tournament_id: string;
  nickname: string;
  whatsapp_number: string;
  assigned_number?: number | null;
  payment_status: "pending" | "confirmed" | "failed";
  payment_confirmed_at?: string | null;
  registered_at: string;
}

export interface Match {
  id: string;
  tournament_id: string;
  player1_id: string;
  player2_id: string;
  scheduled_date?: string | null;
  status: "awaiting" | "scheduled" | "completed" | "cancelled";
  winner_id?: string | null;
  created_at: string;
}

// export interface Payment {
//   id: string
//   player_id: string
//   tournament_id: string
//   amount: number
//   status: "pending" | "confirming" | "confirmed" | "failed"
//   opay_reference?: string | null
//   confirmed_at?: string | null
//   created_at: string
// }

export interface Payment {
  id: string;
  player_id: string;
  tournament_id: string;
  amount: number;

  status: "pending" | "confirming" | "confirmed" | "failed";

  // OPay dynamic fields
  opay_reference?: string | null;
  opay_account_number?: string | null;
  opay_bank_name?: string | null;
  opay_remark_code?: string | null; // sometimes needed for bank description field
  opay_expires_at?: string | null; // timestamp from OPay

  confirmed_at?: string | null;
  created_at: string;
}

export interface NumberSlot {
  id?: string;
  tournament_id?: string;
  number: number;
  position: number;
  is_selected: boolean;
  selected_by?: string | null;
}
