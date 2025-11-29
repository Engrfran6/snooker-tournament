"use client"

import { useEffect, useState, useTransition } from "react"
import { useParams, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Users, Calendar, MessageCircle, Check, Trophy, AlertCircle, Home } from "lucide-react"
import { getTournament } from "@/lib/actions/tournaments"
import { getPlayer } from "@/lib/actions/players"
import { getMatchByPlayerId, updateMatch } from "@/lib/actions/matches"
import { matchScheduleSchema, type MatchScheduleInput } from "@/lib/validation"
import type { Tournament, Player, Match } from "@/lib/types"
import Link from "next/link"

export default function MatchPage() {
  const params = useParams()
  const searchParams = useSearchParams()

  const playerId = searchParams.get("player")

  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [player, setPlayer] = useState<Player | null>(null)
  const [opponent, setOpponent] = useState<Player | null>(null)
  const [match, setMatch] = useState<Match | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [scheduleSuccess, setScheduleSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MatchScheduleInput>({
    resolver: zodResolver(matchScheduleSchema),
  })

  useEffect(() => {
    async function loadData() {
      if (!playerId) {
        setIsLoading(false)
        return
      }

      const [t, p, m] = await Promise.all([
        getTournament(params.id as string),
        getPlayer(playerId),
        getMatchByPlayerId(playerId),
      ])

      setTournament(t)
      setPlayer(p)
      setMatch(m)

      // Get opponent
      if (m && p) {
        const opponentId = m.player1_id === p.id ? m.player2_id : m.player1_id
        const opp = await getPlayer(opponentId)
        setOpponent(opp)
      }

      setIsLoading(false)
    }
    loadData()
  }, [params.id, playerId])

  const onSchedule = async (data: MatchScheduleInput) => {
    if (!match) return

    startTransition(async () => {
      const scheduledDate = `${data.proposedDate}T${data.proposedTime}:00`

      const updatedMatch = await updateMatch(match.id, {
        scheduled_date: scheduledDate,
        status: "scheduled",
      })

      if (updatedMatch) {
        setMatch(updatedMatch)
      }

      setShowScheduleModal(false)
      setScheduleSuccess(true)
      setTimeout(() => setScheduleSuccess(false), 5000)
    })
  }

  const openWhatsApp = () => {
    if (!opponent) return
    const phoneNumber = opponent.whatsapp_number.replace(/\D/g, "")
    const message = encodeURIComponent(
      `Hi ${opponent.nickname}! We've been matched in the ${tournament?.name} tournament. Let's discuss when to play our match!`,
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-NG", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split("T")[0]
  }

  const getMaxDate = () => {
    if (!tournament) return ""
    return tournament.end_date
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

  if (!tournament || !player || !match || !opponent) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="max-w-lg mx-auto text-center space-y-4">
            <h1 className="text-2xl font-bold">Match Not Found</h1>
            <p className="text-muted-foreground">No match found for your session.</p>
            <Link href="/">
              <Button>Back to Tournaments</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const statusColors = {
    awaiting: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    scheduled: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="max-w-lg mx-auto space-y-6">
          {scheduleSuccess && (
            <Alert className="bg-emerald-500/10 border-emerald-500/20 text-emerald-500">
              <Check className="h-4 w-4" />
              <AlertDescription>Match scheduled successfully! Contact your opponent to confirm.</AlertDescription>
            </Alert>
          )}

          <Card className="border-border/50 bg-card/50">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-2">
                <Badge variant="outline" className={statusColors[match.status]}>
                  {match.status === "awaiting" ? "Pending Schedule" : match.status}
                </Badge>
              </div>
              <CardTitle className="text-2xl">Your Match</CardTitle>
              <CardDescription>{tournament.name}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* VS display */}
              <div className="flex items-center justify-center gap-4 py-4">
                <div className="text-center flex-1">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2 mx-auto">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <p className="font-semibold">{player.nickname}</p>
                  <p className="text-xs text-muted-foreground">You</p>
                </div>

                <div className="flex flex-col items-center">
                  <Trophy className="h-6 w-6 text-amber-500 mb-1" />
                  <span className="text-2xl font-bold text-muted-foreground">VS</span>
                </div>

                <div className="text-center flex-1">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2 mx-auto">
                    <Users className="h-7 w-7 text-muted-foreground" />
                  </div>
                  <p className="font-semibold">{opponent.nickname}</p>
                  <p className="text-xs text-muted-foreground">Opponent</p>
                </div>
              </div>

              {/* Match details */}
              <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Match Number</span>
                  <span className="font-bold text-primary text-lg">{player.assigned_number}</span>
                </div>

                {match.scheduled_date && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Scheduled</span>
                    <span className="font-medium text-sm">{formatDate(match.scheduled_date)}</span>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Format</span>
                  <span className="font-medium capitalize">{tournament.tournament_type}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <Button onClick={openWhatsApp} variant="outline" className="w-full bg-transparent">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Message on WhatsApp
                </Button>

                {match.status === "awaiting" && (
                  <Button onClick={() => setShowScheduleModal(true)} className="w-full">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Match
                  </Button>
                )}

                <Link href="/" className="w-full">
                  <Button variant="ghost" className="w-full">
                    <Home className="mr-2 h-4 w-4" />
                    Back to Home
                  </Button>
                </Link>
              </div>

              {/* Match days info */}
              <div className="text-center text-xs text-muted-foreground border-t border-border/50 pt-4">
                <AlertCircle className="h-3 w-3 inline mr-1" />
                Matches must be played on: {tournament.match_days.map((d) => (d === "all" ? "Any day" : d)).join(", ")}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Schedule modal */}
      <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule Match</DialogTitle>
            <DialogDescription>
              Choose a date and time within the tournament period to play your match.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSchedule)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="proposedDate">Date</Label>
              <Input
                id="proposedDate"
                type="date"
                min={getMinDate()}
                max={getMaxDate()}
                {...register("proposedDate")}
                className="bg-background/50"
              />
              {errors.proposedDate && <p className="text-sm text-destructive">{errors.proposedDate.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="proposedTime">Time</Label>
              <Input id="proposedTime" type="time" {...register("proposedTime")} className="bg-background/50" />
              {errors.proposedTime && <p className="text-sm text-destructive">{errors.proposedTime.message}</p>}
            </div>

            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button type="button" variant="outline" onClick={() => setShowScheduleModal(false)} disabled={isPending}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Scheduling..." : "Confirm Schedule"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
