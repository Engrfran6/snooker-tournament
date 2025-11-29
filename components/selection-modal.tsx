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
import { Loader2 } from "lucide-react"

interface SelectionModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  selectedPosition: number | null
  isConfirming: boolean
}

export function SelectionModal({ isOpen, onClose, onConfirm, selectedPosition, isConfirming }: SelectionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm Your Selection</DialogTitle>
          <DialogDescription>
            You are about to reveal card #{selectedPosition !== null ? selectedPosition + 1 : "?"}. This action cannot
            be undone. Your opponent will be determined by this number.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center py-6">
          <div className="w-24 h-24 rounded-xl bg-primary/10 border-2 border-primary flex items-center justify-center">
            <span className="text-4xl font-bold text-primary">?</span>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isConfirming}
            className="w-full sm:w-auto bg-transparent"
          >
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={isConfirming} className="w-full sm:w-auto">
            {isConfirming ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Revealing...
              </>
            ) : (
              "Reveal My Number"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
