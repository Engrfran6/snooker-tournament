"use client";

import { Header } from "@/components/header";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createPayment, updatePayment } from "@/lib/actions/payments";
import { createPlayer, isNicknameTaken } from "@/lib/actions/players";
import { getTournament } from "@/lib/actions/tournaments";
import { setCurrentPlayerId } from "@/lib/store";
import type { Tournament } from "@/lib/types";
import { registrationSchema, type RegistrationInput } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  Calendar,
  Clock,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";

export default function TournamentPage() {
  const params = useParams();
  const router = useRouter();
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError: setFormError,
  } = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
  });

  useEffect(() => {
    async function loadTournament() {
      const t = await getTournament(params.id as string);
      setTournament(t);
      setIsLoading(false);
    }
    loadTournament();
  }, [params.id]);

  // const onSubmit = async (data: RegistrationInput) => {
  //   if (!tournament) return;

  //   startTransition(async () => {
  //     setError(null);

  //     // Check if nickname is taken
  //     const nicknameTaken = await isNicknameTaken(tournament.id, data.nickname);
  //     if (nicknameTaken) {
  //       setFormError("nickname", {
  //         message: "This nickname is already taken in this tournament",
  //       });
  //       return;
  //     }

  //     // Check if tournament is full
  //     if (tournament.registered_players >= tournament.max_players) {
  //       setError("This tournament is now full");
  //       return;
  //     }

  //     // Create player
  //     const player = await createPlayer({
  //       tournament_id: tournament.id,
  //       nickname: data.nickname,
  //       whatsapp_number: data.whatsappNumber,
  //       payment_status: "pending",
  //     });

  //     if (!player) {
  //       setError("Failed to register. Please try again.");
  //       return;
  //     }

  //     await fetch("/api/opay/create", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         amount: tournament.entry_fee,
  //         playerId: player.id,
  //       }),
  //     });

  //     // Create payment record
  //     await createPayment({
  //       player_id: player.id,
  //       tournament_id: tournament.id,
  //       amount: tournament.entry_fee,
  //       status: "pending",
  //     });

  //     // Store player ID in session
  //     setCurrentPlayerId(player.id);

  //     // Redirect to payment page
  //     router.push(`/tournament/${tournament.id}/payment?player=${player.id}`);
  //   });
  // };
  const onSubmit = async (data: RegistrationInput) => {
    if (!tournament) return;

    startTransition(async () => {
      setError(null);

      // Check nickname
      const nicknameTaken = await isNicknameTaken(tournament.id, data.nickname);
      if (nicknameTaken) {
        setFormError("nickname", {
          message: "This nickname is already taken in this tournament",
        });
        return;
      }

      // Check if full
      if (tournament.registered_players >= tournament.max_players) {
        setError("This tournament is now full");
        return;
      }

      // 1️⃣ Create player
      const player = await createPlayer({
        tournament_id: tournament.id,
        nickname: data.nickname,
        whatsapp_number: data.whatsappNumber,
        payment_status: "pending",
      });

      if (!player) {
        setError("Failed to register. Please try again.");
        return;
      }

      // 2️⃣ Create payment record in DB (pending, no reference yet)
      const payment = await createPayment({
        player_id: player.id,
        tournament_id: tournament.id,
        amount: tournament.entry_fee,
        status: "pending",
      });

      if (!payment) {
        setError("Failed to start payment. Try again.");
        return;
      }

      // 3️⃣ Call OPay to create payment
      const res = await fetch("/api/opay/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: tournament.entry_fee,
          playerId: player.id,
        }),
      });

      const opay = await res.json();

      console.log("opay response", opay);

      if (!opay.success) {
        setError("Unable to initialize payment.");
        return;
      }

      // 4️⃣ Save OPay reference inside payment record
      await updatePayment(payment.id, {
        opay_reference: opay.reference,
        opay_account_number: opay.bank.accountNumber,
        opay_bank_name: opay.bank.bankName,
        opay_remark_code: opay.bank.remarkCode, // Add this!
        opay_expires_at: new Date(opay.bank.expiresAt * 1000).toISOString(),
      });

      // 5️⃣ Store player ID
      setCurrentPlayerId(player.id);

      // 6️⃣ Redirect to payment page
      router.push(`/tournament/${tournament.id}/payment?player=${player.id}`);
    });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-NG", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getMatchDaysLabel = (days: string[]) => {
    if (days.includes("all")) return "Any day";
    return days.map((d) => d.charAt(0).toUpperCase() + d.slice(1)).join(", ");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="h-8 w-48 bg-muted rounded animate-pulse" />
            <div className="h-64 bg-muted rounded-lg animate-pulse" />
          </div>
        </main>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h1 className="text-2xl font-bold">Tournament Not Found</h1>
            <p className="text-muted-foreground">
              The tournament you're looking for doesn't exist.
            </p>
            <Link href="/">
              <Button>Back to Tournaments</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const spotsLeft = tournament.max_players - tournament.registered_players;
  const isFull = spotsLeft === 0;
  const isRegistrationClosed = tournament.status === "completed" || isFull;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Back button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to tournaments
          </Link>

          {/* Tournament details */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl">{tournament.name}</CardTitle>
                  <CardDescription className="text-base mt-1">
                    by {tournament.organizer}
                  </CardDescription>
                </div>
                <Badge
                  variant="outline"
                  className={
                    tournament.status === "upcoming"
                      ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                      : tournament.status === "active"
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                      : "bg-muted text-muted-foreground"
                  }
                >
                  {tournament.status}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Dates</p>
                    <p className="font-medium text-sm">
                      {formatDate(tournament.start_date)} -{" "}
                      {formatDate(tournament.end_date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Trophy className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Format</p>
                    <p className="font-medium text-sm capitalize">
                      {tournament.tournament_type}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Players</p>
                    <p className="font-medium text-sm">
                      {tournament.registered_players}/{tournament.max_players}{" "}
                      registered
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Banknote className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Entry Fee</p>
                    <p className="font-medium text-sm">
                      {formatCurrency(tournament.entry_fee)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 col-span-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Match Days</p>
                    <p className="font-medium text-sm">
                      {getMatchDaysLabel(tournament.match_days)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Spots indicator */}
              <div className="rounded-lg bg-muted/50 p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    Registration Progress
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      isFull ? "text-destructive" : "text-primary"
                    }`}
                  >
                    {isFull
                      ? "Tournament Full"
                      : `${spotsLeft} spots remaining`}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isFull ? "bg-destructive" : "bg-primary"
                    }`}
                    style={{
                      width: `${
                        (tournament.registered_players /
                          tournament.max_players) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Registration form */}
          {isRegistrationClosed ? (
            <Card className="border-border/50 bg-card/50">
              <CardContent className="py-8 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Registration Closed
                </h3>
                <p className="text-muted-foreground">
                  {isFull
                    ? "This tournament has reached maximum capacity."
                    : "This tournament has ended."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle>Register for Tournament</CardTitle>
                <CardDescription>
                  Enter your details to register. You'll be asked to pay after
                  registration.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="nickname">Nickname</Label>
                    <Input
                      id="nickname"
                      placeholder="Enter your player nickname"
                      {...register("nickname")}
                      className="bg-background/50"
                    />
                    {errors.nickname && (
                      <p className="text-sm text-destructive">
                        {errors.nickname.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                    <Input
                      id="whatsappNumber"
                      placeholder="+234 801 234 5678"
                      {...register("whatsappNumber")}
                      className="bg-background/50"
                    />
                    {errors.whatsappNumber && (
                      <p className="text-sm text-destructive">
                        {errors.whatsappNumber.message}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Used to contact you about your match
                    </p>
                  </div>

                  <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending
                      ? "Processing..."
                      : `Continue to Payment (${formatCurrency(
                          tournament.entry_fee
                        )})`}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
