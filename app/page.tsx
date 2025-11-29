import { Header } from "@/components/header"
import { TournamentList } from "@/components/tournament-list"
import { getTournaments } from "@/lib/actions/tournaments"

export default async function HomePage() {
  const tournaments = await getTournaments()

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8 space-y-8">
        {/* Hero section */}
        <section className="text-center space-y-4 py-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
            Snooker <span className="text-primary">Tournaments</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join competitive snooker tournaments, get matched with opponents, and showcase your skills on the green
            baize.
          </p>
        </section>

        <TournamentList initialTournaments={tournaments} />
      </main>
    </div>
  )
}
