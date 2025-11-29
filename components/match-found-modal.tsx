"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { Player } from "@/lib/types"
import { Users } from "lucide-react"

interface MatchFoundModalProps {
  isOpen: boolean
  assignedNumber: number
  opponent: Player | null
  onContinue: () => void
}

export function MatchFoundModal({ isOpen, assignedNumber, opponent, onContinue }: MatchFoundModalProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <span className="text-3xl font-bold text-primary">{assignedNumber}</span>
          </div>
          <DialogTitle className="text-2xl">{opponent ? "Match Found!" : "Number Selected!"}</DialogTitle>
          <DialogDescription className="text-base">
            {opponent
              ? `You've been matched with ${opponent.nickname}!`
              : `You got number ${assignedNumber}. Waiting for your opponent to join.`}
          </DialogDescription>
        </DialogHeader>

        {opponent && (
          <div className="flex items-center justify-center gap-6 py-4">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-2 mx-auto">
                <Users className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-sm">You</p>
            </div>
            <div className="text-2xl font-bold text-primary">VS</div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-2 mx-auto">
                <Users className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-sm">{opponent.nickname}</p>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button onClick={onContinue} className="w-full">
            {opponent ? "Schedule Match" : "View Status"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
