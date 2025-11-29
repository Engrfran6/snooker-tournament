-- Tournaments table
CREATE TABLE IF NOT EXISTS tournaments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  organizer TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  max_players INTEGER NOT NULL,
  registered_players INTEGER DEFAULT 0,
  entry_fee INTEGER NOT NULL,
  tournament_type TEXT NOT NULL CHECK (tournament_type IN ('knockout', 'round-robin')),
  match_days TEXT[] NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'completed')),
  opay_account_name TEXT NOT NULL,
  opay_account_number TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Players table
CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  assigned_number INTEGER,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'confirmed', 'failed')),
  payment_confirmed_at TIMESTAMPTZ,
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(tournament_id, nickname)
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirming', 'confirmed', 'failed')),
  opay_reference TEXT,
  confirmed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  player1_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  player2_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  scheduled_date TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'awaiting' CHECK (status IN ('awaiting', 'scheduled', 'completed', 'cancelled')),
  winner_id UUID REFERENCES players(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Number slots table (for the number selection game)
CREATE TABLE IF NOT EXISTS number_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id UUID NOT NULL REFERENCES tournaments(id) ON DELETE CASCADE,
  number INTEGER NOT NULL,
  position INTEGER NOT NULL,
  is_selected BOOLEAN DEFAULT FALSE,
  selected_by UUID REFERENCES players(id),
  UNIQUE(tournament_id, position)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_players_tournament ON players(tournament_id);
CREATE INDEX IF NOT EXISTS idx_players_assigned_number ON players(tournament_id, assigned_number);
CREATE INDEX IF NOT EXISTS idx_payments_player ON payments(player_id);
CREATE INDEX IF NOT EXISTS idx_matches_tournament ON matches(tournament_id);
CREATE INDEX IF NOT EXISTS idx_matches_players ON matches(player1_id, player2_id);
CREATE INDEX IF NOT EXISTS idx_number_slots_tournament ON number_slots(tournament_id);

-- Enable Row Level Security
ALTER TABLE tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE number_slots ENABLE ROW LEVEL SECURITY;

-- RLS Policies (public read, admin write - simplified for this app)
-- Tournaments: public read
CREATE POLICY "Tournaments are viewable by everyone" ON tournaments FOR SELECT USING (true);

-- Players: public read (for match lookups), public insert (registration)
CREATE POLICY "Players are viewable by everyone" ON players FOR SELECT USING (true);
CREATE POLICY "Anyone can register as a player" ON players FOR INSERT WITH CHECK (true);
CREATE POLICY "Players can be updated" ON players FOR UPDATE USING (true);

-- Payments: viewable and insertable
CREATE POLICY "Payments are viewable by everyone" ON payments FOR SELECT USING (true);
CREATE POLICY "Anyone can create a payment" ON payments FOR INSERT WITH CHECK (true);
CREATE POLICY "Payments can be updated" ON payments FOR UPDATE USING (true);

-- Matches: public read and write
CREATE POLICY "Matches are viewable by everyone" ON matches FOR SELECT USING (true);
CREATE POLICY "Matches can be created" ON matches FOR INSERT WITH CHECK (true);
CREATE POLICY "Matches can be updated" ON matches FOR UPDATE USING (true);

-- Number slots: public read and write
CREATE POLICY "Number slots are viewable by everyone" ON number_slots FOR SELECT USING (true);
CREATE POLICY "Number slots can be created" ON number_slots FOR INSERT WITH CHECK (true);
CREATE POLICY "Number slots can be updated" ON number_slots FOR UPDATE USING (true);
