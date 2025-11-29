"use client"

import { useEffect, useState, useTransition } from "react"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, RefreshCw, Home } from "lucide-react"
import { getTournament } from "@/lib/actions/tournaments"
import { getPlayer, findMatchingPlayer } from "@/lib/actions/players"
import { createMatch, getMatchByPlayerId } from "@/lib/actions/matches"
import type { Tournament, Player } from "@/lib/types"
import Link from "next/link"

export default function AwaitingMatchPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const playerId = searchParams.get("player")

  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [player, setPlayer] = useState<Player | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    async function loadData() {
      if (!playerId) {
        setIsLoading(false)
        return
      }

      const [t, p] = await Promise.all([getTournament(params.id as string), getPlayer(playerId)])

      setTournament(t)
      setPlayer(p)
      setIsLoading(false)

      // Check if match already exists
      if (p) {
        const existingMatch = await getMatchByPlayerId(p.id)
        if (existingMatch) {
          router.push(`/tournament/${params.id}/match?player=${p.id}`)
        }
      }
    }
    loadData()
  }, [params.id, playerId, router])

  const checkForOpponent = async () => {
    if (!tournament || !player || player.assigned_number === undefined || player.assigned_number === null) return

    startTransition(async () => {
      // Check for matching player
      const matchingPlayer = await findMatchingPlayer(tournament.id, player.assigned_number!, player.id)

      if (matchingPlayer) {
        // Create match
        await createMatch({
          tournament_id: tournament.id,
          player1_id: player.id,
          player2_id: matchingPlayer.id,
          status: "awaiting",
        })

        // Redirect to match page
        router.push(`/tournament/${tournament.id}/match?player=${player.id}`)
      }
    })
  }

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
    )
  }

  if (!tournament || !player) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-lg mx-auto text-center space-y-4">
            <h1 className="text-2xl font-bold">Session Not Found</h1>
            <p className="text-muted-foreground">Your session has expired or is invalid.</p>
            <Link href="/">
              <Button>Back to Tournaments</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="max-w-lg mx-auto space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10">
                <Clock className="h-10 w-10 text-amber-500 animate-pulse" />
              </div>
              <CardTitle className="text-2xl">Awaiting Opponent</CardTitle>
              <CardDescription className="text-base">
                You've selected number <span className="font-bold text-primary">{player.assigned_number}</span>. Waiting
                for another player to select the same number.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Player info */}
              <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Player</span>
                  <span className="font-medium">{player.nickname}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tournament</span>
                  <span className="font-medium">{tournament.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Your Number</span>
                  <span className="font-bold text-primary text-lg">{player.assigned_number}</span>
                </div>
              </div>

              {/* Info text */}
              <div className="text-center text-sm text-muted-foreground">
                <p>
                  Once your opponent registers and selects the same number, you'll be notified and can schedule your
                  match.
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <Button onClick={checkForOpponent} disabled={isPending} className="w-full">
                  {isPending ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Check for Opponent
                    </>
                  )}
                </Button>

                <Link href="/" className="w-full">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Home className="mr-2 h-4 w-4" />
                    Back to Home
                  </Button>
                </Link>
              </div>

              {/* Tip */}
              <p className="text-xs text-center text-muted-foreground">
                Tip: You can find your match status anytime using the "My Match" button in the header.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
