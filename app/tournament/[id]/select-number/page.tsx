"use client";

import { Header } from "@/components/header";
import { MatchFoundModal } from "@/components/match-found-modal";
import { NumberGrid } from "@/components/number-grid";
import { SelectionModal } from "@/components/selection-modal";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createMatch, getMatchByPlayerId } from "@/lib/actions/matches";
import {
  getNumberSlots,
  initializeNumberSlots,
  selectNumberSlot,
} from "@/lib/actions/number-slots";
import {
  findMatchingPlayer,
  getPlayer,
  updatePlayer,
} from "@/lib/actions/players";
import { getTournament } from "@/lib/actions/tournaments";
import { setCurrentPlayerId } from "@/lib/store";
import type { NumberSlot, Player, Tournament } from "@/lib/types";
import { AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";

export default function SelectNumberPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const playerId = searchParams.get("player");

  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [slots, setSlots] = useState<NumberSlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Selection flow state
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [revealingPosition, setRevealingPosition] = useState<
    number | undefined
  >(undefined);

  // Match result state
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [assignedNumber, setAssignedNumber] = useState<number | null>(null);
  const [opponent, setOpponent] = useState<Player | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!playerId) {
        setIsLoading(false);
        return;
      }

      const [t, p] = await Promise.all([
        getTournament(params.id as string),
        getPlayer(playerId),
      ]);

      setTournament(t);
      setPlayer(p);

      if (t && p) {
        // Check if player already has a number
        if (p.assigned_number !== undefined && p.assigned_number !== null) {
          // Already selected, check for match
          const existingMatch = await getMatchByPlayerId(p.id);
          if (existingMatch) {
            router.push(`/tournament/${t.id}/match?player=${p.id}`);
          } else {
            router.push(`/tournament/${t.id}/awaiting?player=${p.id}`);
          }
          return;
        }

        // Check if player payment is confirmed
        if (p.payment_status !== "confirmed") {
          router.push(`/tournament/${t.id}/payment?player=${p.id}`);
          return;
        }

        // Get or initialize number slots
        let currentSlots = await getNumberSlots(t.id);
        if (currentSlots.length === 0) {
          currentSlots = await initializeNumberSlots(t.id, t.max_players);
        }
        setSlots(currentSlots);
      }

      setIsLoading(false);
    }
    loadData();
  }, [params.id, playerId, router]);

  const handleSelectSlot = (position: number) => {
    // if (!player || player.assigned_number !== undefined) return;
    if (
      !player ||
      (player.assigned_number !== null && player.assigned_number !== undefined)
    )
      return;

    setSelectedPosition(position);
    setShowConfirmModal(true);
  };

  const handleConfirmSelection = useCallback(async () => {
    if (selectedPosition === null || !player || !tournament) return;

    startTransition(async () => {
      setShowConfirmModal(false);

      // Start reveal animation
      setRevealingPosition(selectedPosition);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Select the number
      const selectedSlot = await selectNumberSlot(
        tournament.id,
        selectedPosition,
        player.id
      );

      if (!selectedSlot) {
        setError(
          "This number has already been selected. Please choose another."
        );
        setRevealingPosition(undefined);
        // Refresh slots
        const refreshedSlots = await getNumberSlots(tournament.id);
        setSlots(refreshedSlots);
        return;
      }

      // Update player with assigned number
      const updatedPlayer = await updatePlayer(player.id, {
        assigned_number: selectedSlot.number,
      });

      if (updatedPlayer) {
        setCurrentPlayerId(updatedPlayer.id);
        setPlayer(updatedPlayer);
      }

      // Check for matching player
      const matchingPlayer = await findMatchingPlayer(
        tournament.id,
        selectedSlot.number,
        player.id
      );

      // If match found, create match record
      if (matchingPlayer) {
        await createMatch({
          tournament_id: tournament.id,
          player1_id: matchingPlayer.id, // First player who selected
          player2_id: player.id, // Current player
          status: "awaiting",
        });
      }

      setAssignedNumber(selectedSlot.number);
      setOpponent(matchingPlayer);

      // Refresh slots to show updated state
      const refreshedSlots = await getNumberSlots(tournament.id);
      setSlots(refreshedSlots);
      setRevealingPosition(undefined);

      // Show result modal
      await new Promise((resolve) => setTimeout(resolve, 500));
      setShowMatchModal(true);
    });
  }, [selectedPosition, player, tournament]);

  const handleContinue = () => {
    if (!tournament || !player) return;

    if (opponent) {
      router.push(`/tournament/${tournament.id}/match?player=${player.id}`);
    } else {
      router.push(`/tournament/${tournament.id}/awaiting?player=${player.id}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-3xl mx-auto">
            <div className="h-96 bg-muted rounded-lg animate-pulse" />
          </div>
        </main>
      </div>
    );
  }

  if (!tournament || !player) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-lg mx-auto text-center space-y-4">
            <h1 className="text-2xl font-bold">Session Not Found</h1>
            <p className="text-muted-foreground">
              Your session has expired or is invalid.
            </p>
            <Link href="/">
              <Button>Back to Tournaments</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const playerHasSelected =
    player.assigned_number !== undefined && player.assigned_number !== null;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Info card */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Select Your Number</CardTitle>
              <CardDescription className="text-base">
                Each number appears twice. Players with matching numbers become
                opponents.
                <br />
                <span className="text-foreground font-medium">
                  Choose wisely - you can only select once!
                </span>
              </CardDescription>
            </CardHeader>

            <CardContent>
              {/* Player info */}
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Playing as</p>
                  <p className="font-semibold">{player.nickname}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Tournament</p>
                  <p className="font-semibold">{tournament.name}</p>
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Number grid */}
              <NumberGrid
                slots={slots}
                onSelectSlot={handleSelectSlot}
                playerHasSelected={playerHasSelected}
                revealingPosition={revealingPosition}
              />

              {/* Legend */}
              <div className="flex flex-wrap gap-4 justify-center mt-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-muted/50 border border-border/50" />
                  <span className="text-muted-foreground">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary/20 border border-primary" />
                  <span className="text-muted-foreground">Selected</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Confirmation modal */}
      <SelectionModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmSelection}
        selectedPosition={selectedPosition}
        isConfirming={isPending}
      />

      {/* Match result modal */}
      {assignedNumber !== null && (
        <MatchFoundModal
          isOpen={showMatchModal}
          assignedNumber={assignedNumber}
          opponent={opponent}
          onContinue={handleContinue}
        />
      )}
    </div>
  );
}
