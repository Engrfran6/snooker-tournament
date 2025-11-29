"use client";
import {
  deleteTournament,
  getTournaments,
  updateTournament,
} from "@/lib/actions/tournaments";
import { useEffect, useState } from "react";

import { TournamentCard } from "@/components/tournament-card";
import { Button } from "@/components/ui/button";
import { Tournament } from "@/lib/types";

export default function AdminDashboard() {
  const [tournaments, setTournaments] = useState<Tournament[] | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTournaments = async () => {
    setLoading(true);
    const res = await getTournaments();
    setTournaments(res);
    setLoading(false);
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this tournament?")) return;
    await deleteTournament(id);
    fetchTournaments();
  };

  const handleIncrementMaxPlayers = async (id: string) => {
    const newMax = prompt("Enter new max players:");
    if (!newMax) return;
    await updateTournament(id, { max_players: parseInt(newMax) });
    fetchTournaments();
  };

  if (loading) return <p>Loading tournaments...</p>;

  if (!tournaments || tournaments.length === 0)
    return <p>No tournaments found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tournaments.map((t: any) => (
        <div key={t.id}>
          <TournamentCard tournament={t} />
          <div className="flex gap-2 mt-2">
            <Button onClick={() => handleIncrementMaxPlayers(t.id)}>
              Update Max Players
            </Button>
            <Button variant="destructive" onClick={() => handleDelete(t.id)}>
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
