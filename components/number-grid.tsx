"use client";

import type { NumberSlot } from "@/lib/types";
import { NumberCard } from "./number-card";

interface NumberGridProps {
  slots: NumberSlot[];
  onSelectSlot: (position: number) => void;
  playerHasSelected: boolean;
  revealingPosition?: number;
}

export function NumberGrid({
  slots,
  onSelectSlot,
  playerHasSelected,
  revealingPosition,
}: NumberGridProps) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3 sm:gap-4">
      {slots.map((slot) => (
        <NumberCard
          key={slot.position}
          slot={slot}
          isSelectable={!playerHasSelected && !slot.is_selected}
          onSelect={() => onSelectSlot(slot.position)}
          revealedNumber={revealingPosition}
          isRevealing={revealingPosition === slot.position}
        />
      ))}
    </div>
  );
}
