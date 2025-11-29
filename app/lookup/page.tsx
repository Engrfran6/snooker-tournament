"use client"

import { useState, useEffect, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, AlertCircle, ArrowLeft, User } from "lucide-react"
import { getTournaments } from "@/lib/actions/tournaments"
import { findPlayerByIdentifier } from "@/lib/actions/players"
import { getMatchByPlayerId } from "@/lib/actions/matches"
import { setCurrentPlayerId } from "@/lib/store"
import { playerLookupSchema, type PlayerLookupInput } from "@/lib/validation"
import type { Tournament } from "@/lib/types"
import Link from "next/link"

export default function LookupPage() {
  const router = useRouter()
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [selectedTournament, setSelectedTournament] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlayerLookupInput>({
    resolver: zodResolver(playerLookupSchema),
  })

  useEffect(() => {
    async function loadTournaments() {
      const allTournaments = await getTournaments()
      // Show all tournaments with registered players
      const tournamentsWithPlayers = allTournaments.filter((t) => t.registered_players > 0)
      setTournaments(tournamentsWithPlayers)
      setIsLoading(false)
    }
    loadTournaments()
  }, [])

  const onSubmit = async (data: PlayerLookupInput) => {
    if (!selectedTournament) {
      setError("Please select a tournament")
      return
    }

    startTransition(async () => {
      setError(null)

      // Find player by nickname or WhatsApp number
      const player = await findPlayerByIdentifier(selectedTournament, data.identifier)

      if (!player) {
        setError("No player found with that nickname or phone number in this tournament.")
        return
      }

      // Set as current player
      setCurrentPlayerId(player.id)

      // Redirect based on player state
      if (player.payment_status !== "confirmed") {
        router.push(`/tournament/${selectedTournament}/payment?player=${player.id}`)
      } else if (player.assigned_number === undefined || player.assigned_number === null) {
        router.push(`/tournament/${selectedTournament}/select-number?player=${player.id}`)
      } else {
        // Check if match exists
        const match = await getMatchByPlayerId(player.id)
        if (match) {
          router.push(`/tournament/${selectedTournament}/match?player=${player.id}`)
        } else {
          router.push(`/tournament/${selectedTournament}/awaiting?player=${player.id}`)
        }
      }
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-md mx-auto">
            <div className="h-96 bg-muted rounded-lg animate-pulse" />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="max-w-md mx-auto space-y-6">
          {/* Back button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to tournaments
          </Link>

          <Card className="border-border/50 bg-card/50">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <User className="h-7 w-7 text-primary" />
              </div>
              <CardTitle>Find Your Match</CardTitle>
              <CardDescription>Enter your nickname or WhatsApp number to view your match status.</CardDescription>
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
                  <Label htmlFor="tournament">Tournament</Label>
                  <Select value={selectedTournament} onValueChange={setSelectedTournament}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue placeholder="Select a tournament" />
                    </SelectTrigger>
                    <SelectContent>
                      {tournaments.length === 0 ? (
                        <SelectItem value="none" disabled>
                          No tournaments with players
                        </SelectItem>
                      ) : (
                        tournaments.map((t) => (
                          <SelectItem key={t.id} value={t.id}>
                            {t.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="identifier">Nickname or WhatsApp Number</Label>
                  <Input
                    id="identifier"
                    placeholder="Enter your nickname or phone number"
                    {...register("identifier")}
                    className="bg-background/50"
                  />
                  {errors.identifier && <p className="text-sm text-destructive">{errors.identifier.message}</p>}
                </div>

                <Button type="submit" className="w-full" disabled={isPending || tournaments.length === 0}>
                  {isPending ? (
                    "Searching..."
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Find My Match
                    </>
                  )}
                </Button>
              </form>

              {/* Help text */}
              <div className="mt-6 text-center">
                <p className="text-xs text-muted-foreground">
                  Use the same nickname or phone number you registered with.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* New registration CTA */}
          <Card className="border-border/50 bg-card/30">
            <CardContent className="py-4">
              <p className="text-center text-sm text-muted-foreground mb-3">Haven't registered yet?</p>
              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Browse Tournaments
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
