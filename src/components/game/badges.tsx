"use client";

import { cn } from "@/lib/utils";
import {
  RARITY_LABEL,
  RARITY_TEXT,
  RARITY_BG,
  DIFFICULTY_LABEL,
  DIFFICULTY_STYLE,
  MISSION_TYPE_LABEL,
  MISSION_TYPE_ICON,
  STATUS_STYLE,
} from "@/lib/types";

export function RarityBadge({ rarity, className }: { rarity: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        RARITY_BG[rarity as keyof typeof RARITY_BG] || RARITY_BG.common,
        RARITY_TEXT[rarity as keyof typeof RARITY_TEXT] || RARITY_TEXT.common,
        className,
      )}
    >
      {RARITY_LABEL[rarity as keyof typeof RARITY_LABEL] || rarity}
    </span>
  );
}

export function DifficultyBadge({ difficulty, className }: { difficulty: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        DIFFICULTY_STYLE[difficulty] || DIFFICULTY_STYLE.normal,
        className,
      )}
    >
      {DIFFICULTY_LABEL[difficulty] || difficulty}
    </span>
  );
}

export function MissionTypeBadge({ type, className }: { type: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary", className)}>
      <span>{MISSION_TYPE_ICON[type] || "❓"}</span>
      {MISSION_TYPE_LABEL[type] || type}
    </span>
  );
}

export function StatusBadge({ status, className, label }: { status: string; className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        STATUS_STYLE[status] || STATUS_STYLE.active,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full bg-current", status === "online" && "animate-pulse-glow")} />
      {label || status}
    </span>
  );
}

export function GoldDivider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-gradient-to-r from-transparent via-amber-500/40 to-transparent", className)} />;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {eyebrow && (
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400/80">{eyebrow}</span>
      )}
      <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>}
    </div>
  );
}
