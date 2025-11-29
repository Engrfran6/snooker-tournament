"use client";

import { Header } from "@/components/header";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPaymentByPlayerId } from "@/lib/actions/payments";
import { getPlayer } from "@/lib/actions/players";
import { getTournament } from "@/lib/actions/tournaments";
import type { Payment, Player, Tournament } from "@/lib/types";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Check,
  Copy,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";

export default function PaymentPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const playerId = searchParams.get("player");

  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!playerId) {
        setIsLoading(false);
        return;
      }

      const [t, p, pay] = await Promise.all([
        getTournament(params.id as string),
        getPlayer(playerId),
        getPaymentByPlayerId(playerId),
      ]);

      setTournament(t);
      setPlayer(p);
      setPayment(pay);
      setIsLoading(false);

      // If payment already confirmed, redirect to number selection
      if (p?.payment_status === "confirmed") {
        router.push(
          `/tournament/${params.id}/select-number?player=${playerId}`
        );
      }
    }
    loadData();
  }, [params.id, playerId, router]);

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  // const handleConfirmPayment = useCallback(async () => {
  //   if (!payment || !player) return

  //   startTransition(async () => {
  //     setError(null)

  //     // Update payment status to confirming
  //     await updatePayment(payment.id, { status: "confirming" })
  //     setPayment({ ...payment, status: "confirming" })

  //     // Simulate payment verification (in real app, this would poll backend)
  //     await new Promise((resolve) => setTimeout(resolve, 3000))

  //     // For demo, randomly confirm (80% success rate)
  //     const isSuccess = Math.random() > 0.2

  //     if (isSuccess) {
  //       const now = new Date().toISOString()
  //       await updatePayment(payment.id, {
  //         status: "confirmed",
  //         confirmed_at: now,
  //       })

  //       const updatedPlayer = await updatePlayer(player.id, {
  //         payment_status: "confirmed",
  //         payment_confirmed_at: now,
  //       })

  //       if (updatedPlayer) {
  //         setCurrentPlayerId(updatedPlayer.id)
  //       }

  //       // Redirect to number selection
  //       router.push(`/tournament/${params.id}/select-number?player=${player.id}`)
  //     } else {
  //       await updatePayment(payment.id, { status: "failed" })
  //       setPayment({ ...payment, status: "failed" })
  //       setError("Payment verification failed. Please ensure you have made the transfer and try again.")
  //     }
  //   })
  // }, [payment, player, params.id, router])

  const handleConfirmPayment = useCallback(async () => {
    if (!payment) return;

    startTransition(async () => {
      setError(null);

      const res = await fetch("/api/opay/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: payment.opay_reference,
        }),
      }).then((r) => r.json());

      if (res.success) {
        router.push(
          `/tournament/${params.id}/select-number?player=${player?.id}`
        );
      } else {
        setError("Payment not yet successful. Please try again in 20 seconds.");
      }
    });
  }, [payment, player, params.id, router]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-lg mx-auto">
            <div className="h-96 bg-muted rounded-lg animate-pulse" />
          </div>
        </main>
      </div>
    );
  }

  if (!tournament || !player || !payment) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-lg mx-auto text-center space-y-4">
            <h1 className="text-2xl font-bold">Session Not Found</h1>
            <p className="text-muted-foreground">
              Your registration session has expired or is invalid.
            </p>
            <Link href="/">
              <Button>Back to Tournaments</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="max-w-lg mx-auto space-y-6">
          {/* Back button */}
          <Link
            href={`/tournament/${tournament.id}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to tournament
          </Link>

          {/* Payment card */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Complete Payment</CardTitle>
              <CardDescription>
                Transfer {formatCurrency(tournament.entry_fee)} to complete your
                registration for {tournament.name}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Player info */}
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground mb-1">
                  Registering as
                </p>
                <p className="font-semibold">{player.nickname}</p>
                <p className="text-sm text-muted-foreground">
                  {player.whatsapp_number}
                </p>
              </div>

              {/* Bank details */}
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white text-xs font-bold">
                    O
                  </span>
                  OPay Account Details
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Account Name
                      </p>
                      <p className="font-medium">
                        {tournament.opay_account_name}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        copyToClipboard(tournament.opay_account_name, "name")
                      }
                    >
                      {copied === "name" ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Account Number
                      </p>
                      <p className="font-mono font-medium text-lg">
                        {payment.opay_account_number}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        copyToClipboard(payment.opay_account_number!, "number")
                      }
                    >
                      {copied === "number" ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Bank</p>
                      <p className="font-medium">OPay</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-primary/50 bg-primary/5 p-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Amount</p>
                      <p className="font-bold text-xl text-primary">
                        {formatCurrency(tournament.entry_fee)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        copyToClipboard(
                          tournament.entry_fee.toString(),
                          "amount"
                        )
                      }
                    >
                      {copied === "amount" ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Confirm button */}
              <div className="space-y-3">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleConfirmPayment}
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying Payment...
                    </>
                  ) : payment.status === "failed" ? (
                    "Retry Payment Verification"
                  ) : (
                    "I've Made the Transfer"
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Click the button above after you have completed the bank
                  transfer. Your payment will be verified automatically.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
