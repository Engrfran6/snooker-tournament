-- Insert sample tournaments
INSERT INTO tournaments (name, organizer, start_date, end_date, max_players, registered_players, entry_fee, tournament_type, match_days, status, opay_account_name, opay_account_number)
VALUES 
  ('Lagos Championship 2025', 'Snooker Nigeria', '2025-01-15', '2025-01-20', 16, 0, 5000, 'knockout', ARRAY['weekend'], 'upcoming', 'Snooker Nigeria Ltd', '8012345678'),
  ('Abuja Open', 'Capital Snooker Club', '2025-02-01', '2025-02-10', 32, 0, 10000, 'knockout', ARRAY['all'], 'upcoming', 'Capital Snooker Club', '9087654321'),
  ('Port Harcourt Masters', 'PH Cue Sports', '2024-12-01', '2024-12-07', 20, 0, 7500, 'round-robin', ARRAY['weekdays'], 'active', 'PH Cue Sports', '7011223344'),
  ('Ibadan Classic', 'Southwest Snooker Association', '2025-03-10', '2025-03-15', 24, 0, 3000, 'knockout', ARRAY['weekend'], 'upcoming', 'SW Snooker Assoc', '6055667788')
ON CONFLICT DO NOTHING;
