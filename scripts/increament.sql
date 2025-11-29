


-- Create Trigger Function to Increment Registered Players
create or replace function increment_registered_players()
returns trigger as $$
begin
  -- Only increment when a payment becomes "confirmed"
  if NEW.status = 'confirmed' and (OLD.status is distinct from NEW.status) then
    update tournaments
    set registered_players = registered_players + 1
    where id = NEW.tournament_id;
  end if;

  return NEW;
end;
$$ language plpgsql;


create trigger update_tournament_registered_players
after update on payments
for each row
execute function increment_registered_players();



-- Function to Decrement (for refunds/cancellations)

create or replace function decrement_registered_players()
returns trigger as $$
begin
  if OLD.status = 'confirmed' and NEW.status != 'confirmed' then
    update tournaments
    set registered_players = registered_players - 1
    where id = OLD.tournament_id;
  end if;

  return NEW;
end;
$$ language plpgsql;


create trigger reduce_tournament_players
after update on payments
for each row
execute function decrement_registered_players();
