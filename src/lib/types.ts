// Shared types and helpers for Jungle of Destiny

export type Rarity = "common" | "rare" | "epic" | "legendary";

export const RARITY_LABEL: Record<Rarity, string> = {
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

export const RARITY_TEXT: Record<Rarity, string> = {
  common: "text-zinc-300",
  rare: "text-sky-300",
  epic: "text-fuchsia-300",
  legendary: "text-amber-300",
};

export const RARITY_BG: Record<Rarity, string> = {
  common: "bg-zinc-500/10 border-zinc-500/30",
  rare: "bg-sky-500/10 border-sky-500/30",
  epic: "bg-fuchsia-500/10 border-fuchsia-500/30",
  legendary: "bg-amber-500/10 border-amber-500/30",
};

export const DIFFICULTY_LABEL: Record<string, string> = {
  easy: "Easy",
  normal: "Normal",
  hard: "Hard",
  extreme: "Extreme",
};

export const DIFFICULTY_STYLE: Record<string, string> = {
  easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  normal: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  hard: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  extreme: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

export const MISSION_TYPE_LABEL: Record<string, string> = {
  story: "Story",
  daily: "Daily",
  side: "Side",
  boss: "Boss",
};

export const MISSION_TYPE_ICON: Record<string, string> = {
  story: "📜",
  daily: "🔁",
  side: "🌿",
  boss: "💀",
};

export const STATUS_STYLE: Record<string, string> = {
  active: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  online: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  completed: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
  resolved: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  locked: "bg-zinc-700/40 text-zinc-400 border-zinc-600/40",
  offline: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  degraded: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  banned: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  suspended: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  open: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  in_progress: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  pending: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  failed: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

export function rarityClass(r: string) {
  return `rarity-${r}`;
}

export function timeAgo(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 30) return `${days}d ago`;
  const mo = Math.floor(days / 30);
  return `${mo}mo ago`;
}

export function formatNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${n}`;
}
