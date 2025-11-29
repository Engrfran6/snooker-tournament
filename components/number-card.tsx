"use client";

import type { NumberSlot } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface NumberCardProps {
  slot: NumberSlot;
  isSelectable: boolean;
  onSelect: () => void;
  revealedNumber?: number;
  isRevealing?: boolean;
}

export function NumberCard({
  slot,
  isSelectable,
  onSelect,
  revealedNumber,
  isRevealing,
}: NumberCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isSelected = slot.is_selected;
  const showNumber =
    isSelected ||
    (revealedNumber !== undefined && slot.position === revealedNumber);

  return (
    <button
      onClick={onSelect}
      disabled={!isSelectable || isSelected}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative aspect-square rounded-xl transition-all duration-300 transform",
        "flex items-center justify-center text-2xl sm:text-3xl font-bold",
        "border-2 overflow-hidden",
        isSelectable &&
          !isSelected &&
          "cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-primary/20",
        isSelected && "cursor-default",
        !isSelectable && !isSelected && "cursor-not-allowed opacity-50",
        // Card face styles
        showNumber
          ? "bg-primary/20 border-primary text-primary"
          : isHovered && isSelectable
          ? "bg-muted/80 border-primary/50"
          : "bg-muted/50 border-border/50",
        // Reveal animation
        isRevealing && "animate-pulse"
      )}
    >
      {/* Hidden card back design */}
      {!showNumber && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-border/50 flex items-center justify-center">
            <span className="text-muted-foreground text-lg">?</span>
          </div>
        </div>
      )}

      {/* Revealed number */}
      {showNumber && (
        <div
          className={cn(
            "transition-all duration-500",
            isRevealing ? "scale-150 opacity-0" : "scale-100 opacity-100"
          )}
        >
          {slot.number}
        </div>
      )}

      {/* Selection indicator */}
      {isSelected && slot.selected_by && (
        <div className="absolute bottom-1 left-1 right-1">
          <div className="bg-primary/30 rounded-md px-1.5 py-0.5">
            <span className="text-[10px] text-primary truncate block">
              Selected
            </span>
          </div>
        </div>
      )}
    </button>
  );
}
