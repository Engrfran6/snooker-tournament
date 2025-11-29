import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Trophy, Banknote } from "lucide-react"
import type { Tournament } from "@/lib/types"
import Link from "next/link"

interface TournamentCardProps {
  tournament: Tournament
}

export function TournamentCard({ tournament }: TournamentCardProps) {
  const spotsLeft = tournament.max_players - tournament.registered_players
  const isFull = spotsLeft === 0

  const statusColors = {
    upcoming: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    active: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    completed: "bg-muted text-muted-foreground border-border",
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-NG", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Card className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <h3 className="font-semibold text-lg leading-tight text-foreground group-hover:text-primary transition-colors">
              {tournament.name}
            </h3>
            <p className="text-sm text-muted-foreground">by {tournament.organizer}</p>
          </div>
          <Badge variant="outline" className={statusColors[tournament.status]}>
            {tournament.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4 text-primary/70" />
            <span>{formatDate(tournament.start_date)}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trophy className="h-4 w-4 text-primary/70" />
            <span className="capitalize">{tournament.tournament_type}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4 text-primary/70" />
            <span>
              {tournament.registered_players}/{tournament.max_players} players
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Banknote className="h-4 w-4 text-primary/70" />
            <span>{formatCurrency(tournament.entry_fee)}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Registration</span>
            <span className={isFull ? "text-destructive" : "text-primary"}>
              {isFull ? "Full" : `${spotsLeft} spots left`}
            </span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isFull ? "bg-destructive" : "bg-primary"}`}
              style={{ width: `${(tournament.registered_players / tournament.max_players) * 100}%` }}
            />
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Link href={`/tournament/${tournament.id}`} className="w-full">
          <Button
            className="w-full"
            disabled={isFull || tournament.status === "completed"}
            variant={isFull ? "secondary" : "default"}
          >
            {isFull ? "Tournament Full" : tournament.status === "completed" ? "Completed" : "Register Now"}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
