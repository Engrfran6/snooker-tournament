"use client"

import { useState, useMemo } from "react"
import { TournamentCard } from "@/components/tournament-card"
import { TournamentFilters } from "@/components/tournament-filters"
import type { Tournament } from "@/lib/types"

interface TournamentListProps {
  initialTournaments: Tournament[]
}

export function TournamentList({ initialTournaments }: TournamentListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredTournaments = useMemo(() => {
    return initialTournaments.filter((t) => {
      const matchesSearch =
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.organizer.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || t.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [initialTournaments, searchQuery, statusFilter])

  return (
    <>
      {/* Filters */}
      <TournamentFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {/* Tournament grid */}
      {filteredTournaments.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No tournaments found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTournaments.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      )}
    </>
  )
}
