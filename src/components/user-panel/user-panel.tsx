"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Swords,
  Trophy,
  Users,
  MessageCircle,
  Package,
  Hammer,
  Flame,
  Coins,
  Gem,
  Lock,
  MapPin,
  Send,
  Crown,
  Star,
  Target,
  Clock,
  Globe,
  TrendingUp,
  Award,
  Play,
  Map as MapIcon,
  Crosshair,
  Route,
  Heart,
  Zap,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  RarityBadge,
  DifficultyBadge,
  MissionTypeBadge,
  StatusBadge,
  GoldDivider,
} from "@/components/game/badges";
import {
  RARITY_TEXT,
  timeAgo,
  formatNumber,
  rarityClass,
  type Rarity,
} from "@/lib/types";
import { useGame } from "@/lib/game-store";
import { ShoppingBag, Bot } from "lucide-react";
import { MissionRunner, type Mission } from "@/components/user-panel/mission-runner";
import { ShopTab } from "@/components/user-panel/shop-tab";
import { AutoBotTab } from "@/components/user-panel/autobot-tab";
import { PaymentModal } from "@/components/user-panel/payment-modal";
import { AdBanner } from "@/components/game/ad-banner";

/* ------------------------------------------------------------------ */
/*  Player identity (hard-coded)                                       */
/* ------------------------------------------------------------------ */

const PLAYER = {
  username: "EthanPrime",
  avatar: "🧭",
  level: 14,
  xp: 7820,
  xpToNext: 9000,
  rank: 7,
  country: "USA",
  playtimeHours: 87.4,
  currency: 18450,
  gems: 320,
  health: 92,
  stamina: 78,
  joinedAt: "2024-09-12",
};

const TABS = [
  { id: "overview", label: "Overview", icon: TrendingUp },
  { id: "missions", label: "Missions", icon: Swords },
  { id: "shop", label: "Shop", icon: ShoppingBag },
  { id: "autobot", label: "Auto-Bot", icon: Bot },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "map", label: "Map", icon: MapIcon },
  { id: "crafting", label: "Crafting", icon: Hammer },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "friends", label: "Friends", icon: Users },
  { id: "chat", label: "Chat", icon: MessageCircle },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Local helpers                                                      */
/* ------------------------------------------------------------------ */

const RARITY_TINT: Record<Rarity, string> = {
  common: "bg-zinc-500/10 border-zinc-500/25",
  rare: "bg-sky-500/10 border-sky-500/30",
  epic: "bg-fuchsia-500/10 border-fuchsia-500/30",
  legendary: "bg-amber-500/10 border-amber-500/40",
};

function formatCraftTime(sec: number) {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return remM ? `${h}h ${remM}m` : `${h}h`;
}

const CARD_BASE =
  "rounded-xl border border-border bg-card/60 backdrop-blur-sm";

/* ------------------------------------------------------------------ */
/*  Profile header                                                     */
/* ------------------------------------------------------------------ */

function StatChip({
  icon,
  label,
  value,
  accent = "amber",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: "amber" | "emerald";
}) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-2.5 py-1 text-xs">
      <span
        className={cn(
          accent === "amber" ? "text-amber-400" : "text-emerald-400",
        )}
      >
        {icon}
      </span>
      <span className="text-muted-foreground">{label}</span>
      <span className="font-bold text-foreground">{value}</span>
    </div>
  );
}

function ProfileHeader({ onBuyGems }: { onBuyGems: () => void }) {
  const level = useGame((s) => s.level);
  const xp = useGame((s) => s.xp);
  const xpToNext = useGame((s) => s.xpToNext);
  const gold = useGame((s) => s.gold);
  const gems = useGame((s) => s.gems);
  const health = useGame((s) => s.health);
  const stamina = useGame((s) => s.stamina);
  const username = useGame((s) => s.username);
  const avatar = useGame((s) => s.avatar);
  const rank = useGame((s) => s.rank);
  const country = useGame((s) => s.country);
  const playtimeHours = useGame((s) => s.playtimeHours);
  const joinedAt = useGame((s) => s.joinedAt);
  const bonusPoints = useGame((s) => s.bonusPoints);
  const xpPct = (xp / xpToNext) * 100;
  return (
    <Card className={cn(CARD_BASE, "overflow-hidden")}>
      <div className="relative">
        {/* ambient banner */}
        <div className="h-20 w-full bg-gradient-to-r from-emerald-900/40 via-emerald-800/30 to-amber-900/30" />
        <span className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_120%,oklch(0.72_0.14_75/0.4),transparent_60%)]" />
      </div>
      <CardContent className="relative -mt-12 px-4 pb-6 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          {/* identity */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-full emerald-gradient text-5xl shadow-lg shadow-emerald-900/50 ring-2 ring-emerald-400/50">
                {avatar}
                <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
              </div>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full gold-gradient px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-950 shadow">
                Lv {level}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-sans text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  {username}
                </h1>
                <Badge className="gold-gradient border-amber-500/40 font-bold text-amber-950">
                  <Star className="mr-1 h-3 w-3" />
                  Level {level}
                </Badge>
                <StatusBadge status="online" label="Online" />
              </div>
              <p className="text-xs text-muted-foreground">
                Jungle Adventurer · Joined{" "}
                {new Date(joinedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              {/* XP bar */}
              <div className="mt-1 w-full max-w-md">
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-amber-300">
                    XP {formatNumber(xp)} / {formatNumber(xpToNext)}
                  </span>
                  <span className="text-muted-foreground">
                    {Math.round(xpPct)}% to Lv {level + 1}
                  </span>
                </div>
                <Progress
                  value={xpPct}
                  className="h-2.5 bg-amber-500/15 [&_[data-slot=progress-indicator]]:bg-gradient-to-r [&_[data-slot=progress-indicator]]:from-amber-500 [&_[data-slot=progress-indicator]]:to-amber-300"
                />
              </div>
            </div>
          </div>

          {/* continue button */}
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Button
              onClick={() => toast.success("Resuming your journey, Ethan…")}
              className="gold-gradient border-amber-500/40 text-amber-950 hover:opacity-90"
            >
              <Play className="mr-1.5 h-4 w-4" />
              Continue Game
            </Button>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Heart className="h-3.5 w-3.5 text-rose-400" />
              <span className="font-semibold text-foreground">{health}</span>
              <span>/ 100 HP</span>
              <span className="mx-1">·</span>
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              <span className="font-semibold text-foreground">{stamina}</span>
              <span>/ 100</span>
            </div>
          </div>
        </div>

        <GoldDivider className="my-5" />

        {/* stat chips */}
        <div className="flex flex-wrap items-center gap-2">
          <StatChip
            icon={<Crown className="h-3.5 w-3.5" />}
            label="Rank"
            value={`#${rank}`}
            accent="emerald"
          />
          <StatChip
            icon={<Globe className="h-3.5 w-3.5" />}
            label=""
            value={country}
          />
          <StatChip
            icon={<Clock className="h-3.5 w-3.5" />}
            label="Played"
            value={`${playtimeHours}h`}
            accent="emerald"
          />
          <button onClick={onBuyGems} className="transition-transform hover:scale-105">
            <StatChip
              icon={<Coins className="h-3.5 w-3.5" />}
              label=""
              value={`${formatNumber(gold)} gold`}
            />
          </button>
          <button onClick={onBuyGems} className="transition-transform hover:scale-105">
            <StatChip
              icon={<Gem className="h-3.5 w-3.5" />}
              label=""
              value={`${formatNumber(gems)} gems`}
              accent="emerald"
            />
          </button>
          <StatChip
            icon={<Trophy className="h-3.5 w-3.5" />}
            label="Bonus"
            value={`${formatNumber(bonusPoints)} pts`}
            accent="emerald"
          />
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Loading skeleton helper                                            */
/* ------------------------------------------------------------------ */

function GridSkeleton({ count = 6, cols = 3 }: { count?: number; cols?: number }) {
  return (
    <div
      className={cn(
        "grid gap-4",
        cols === 2 && "grid-cols-1 sm:grid-cols-2",
        cols === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        cols === 4 && "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
      )}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-36 w-full rounded-xl" />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Overview tab                                                       */
/* ------------------------------------------------------------------ */

const PLAYER_STATS = [
  { icon: Swords, label: "Missions Completed", value: "23" },
  { icon: Crosshair, label: "Enemies Defeated", value: "1,847" },
  { icon: Gem, label: "Relics Found", value: "6" },
  { icon: Target, label: "Headshots", value: "342" },
  { icon: Route, label: "Distance Traveled", value: "142km" },
  { icon: Hammer, label: "Crafting", value: "31" },
];

function StoryTimeline({ missions }: { missions: any[] }) {
  const story = missions.filter((m: any) => m.type === "story");
  return (
    <div className="relative">
      <span className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/40 via-amber-500/30 to-zinc-700/30" />
      <ul className="space-y-4">
        {story.map((m: any) => {
          const done = m.status === "completed";
          const active = m.status === "active";
          const locked = m.status === "locked";
          return (
            <li key={m.id} className="relative flex gap-3">
              <span
                className={cn(
                  "relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px]",
                  done && "border-emerald-500/50 bg-emerald-500/20 text-emerald-300",
                  active && "border-amber-500/60 bg-amber-500/20 text-amber-300",
                  locked && "border-zinc-700 bg-zinc-800/60 text-zinc-500",
                )}
              >
                {done ? "✓" : active ? "●" : <Lock className="h-3 w-3" />}
                {active && (
                  <span className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping" />
                )}
              </span>
              <div
                className={cn(
                  "flex-1 rounded-lg border border-border bg-background/40 p-3",
                  locked && "opacity-60",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">{m.name}</p>
                  <StatusBadge status={m.status} label={m.status} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  {m.description}
                </p>
                {active && (
                  <div className="mt-2">
                    <Progress value={m.progress} className="h-1.5" />
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {m.progress}% complete · 📍 {m.location}
                    </p>
                  </div>
                )}
                {(done || locked) && (
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    📍 {m.location} · Lv {m.recommendedLevel}+
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function OverviewTab() {
  const [missions, setMissions] = useState<any[] | null>(null);
  const [data, setData] = useState<{
    achievements: any[];
  } | null>(null);

  useEffect(() => {
    fetch("/api/missions")
      .then((r) => r.json())
      .then((d) => setMissions(d.missions || []))
      .catch(() => setMissions([]));
    fetch("/api/inventory")
      .then((r) => r.json())
      .then((d) => setData({ achievements: d.achievements || [] }))
      .catch(() => setData({ achievements: [] }));
  }, []);

  const unlocked = data?.achievements?.filter((a: any) => a.unlocked) ?? [];
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Story progress */}
        <Card className={CARD_BASE}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Swords className="h-4 w-4 text-emerald-400" />
              Story Progress
            </CardTitle>
            <CardDescription>Your journey through the jungle</CardDescription>
          </CardHeader>
          <CardContent>
            {!missions ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : (
              <StoryTimeline missions={missions} />
            )}
          </CardContent>
        </Card>

        {/* Achievements + daily streak */}
        <div className="flex flex-col gap-6">
          <Card className={CARD_BASE}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Award className="h-4 w-4 text-amber-400" />
                Recent Achievements
              </CardTitle>
              <CardDescription>Latest unlocked accolades</CardDescription>
            </CardHeader>
            <CardContent>
              {!data ? (
                <div className="space-y-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full rounded-lg" />
                  ))}
                </div>
              ) : unlocked.length === 0 ? (
                <p className="text-sm text-muted-foreground">No achievements yet.</p>
              ) : (
                <ul className="space-y-2">
                  {unlocked.slice(0, 5).map((a: any) => (
                    <li
                      key={a.id}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border border-border bg-background/40 p-2.5",
                        rarityClass(a.rarity),
                        a.rarity === "legendary" && "rarity-glow",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-md border text-lg",
                          RARITY_TINT[a.rarity as Rarity],
                        )}
                      >
                        🏆
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {a.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {a.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <RarityBadge rarity={a.rarity} />
                        <span className="text-[10px] text-muted-foreground">
                          {a.unlockedAt ? timeAgo(a.unlockedAt) : ""}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Daily streak */}
          <Card className={cn(CARD_BASE, "overflow-hidden")}>
            <div className="relative">
              <CardContent className="flex items-center gap-4 p-4 sm:p-5">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 ring-2 ring-amber-500/40">
                  <Flame className="h-7 w-7 text-amber-400" />
                  <span className="absolute inset-0 rounded-full bg-amber-400/30 animate-ping" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-foreground">7-Day Streak!</p>
                  <p className="text-xs text-muted-foreground">
                    Log in tomorrow for +200 gems
                  </p>
                </div>
                <div className="flex gap-1">
                  {days.map((d, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex h-7 w-7 flex-col items-center justify-center rounded-md border text-[9px] font-bold",
                        i < 6
                          ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                          : "border-amber-500/60 bg-amber-500/25 text-amber-200",
                      )}
                    >
                      <span className="text-[8px] opacity-70">{d}</span>
                      <span>✓</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>

      {/* Player stats grid */}
      <Card className={CARD_BASE}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-4 w-4 text-emerald-400" />
            Player Stats
          </CardTitle>
          <CardDescription>Lifetime statistics across all sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PLAYER_STATS.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col gap-2 rounded-xl border border-border bg-background/40 p-4 text-center",
                  )}
                >
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-xl font-black text-foreground">{s.value}</p>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Missions tab                                                       */
/* ------------------------------------------------------------------ */

const MISSION_FILTERS = ["all", "story", "daily", "side", "boss"] as const;

function MissionsTab() {
  const [missions, setMissions] = useState<Mission[] | null>(null);
  const [filter, setFilter] = useState<(typeof MISSION_FILTERS)[number]>("all");
  const [runnerOpen, setRunnerOpen] = useState(false);
  const [selected, setSelected] = useState<Mission | null>(null);
  const completedMissions = useGame((s) => s.completedMissions);
  const level = useGame((s) => s.level);

  useEffect(() => {
    fetch("/api/missions")
      .then((r) => r.json())
      .then((d) => setMissions(d.missions || []))
      .catch(() => setMissions([]));
  }, []);

  const filtered =
    missions?.filter((m) => filter === "all" || m.type === filter) ?? [];

  function openMission(m: Mission) {
    setSelected(m);
    setRunnerOpen(true);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* filter row */}
      <div className="flex flex-wrap items-center gap-2">
        {MISSION_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold capitalize transition-colors",
              filter === f
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border bg-background/40 text-muted-foreground hover:text-foreground",
            )}
          >
            {f === "all" ? "All" : f}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground">
          {filtered.length} mission{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      {!missions ? (
        <GridSkeleton count={6} cols={3} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m, i) => {
            const locked = m.status === "locked";
            const completed = completedMissions.includes(m.id);
            const tooLow = level < m.recommendedLevel;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.4) }}
                className={cn(
                  CARD_BASE,
                  "flex flex-col gap-3 p-4 transition-shadow hover:shadow-lg hover:shadow-emerald-900/20",
                  locked && "opacity-60",
                  completed && "border-emerald-500/40",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <MissionTypeBadge type={m.type} />
                    <DifficultyBadge difficulty={m.difficulty} />
                  </div>
                  {locked ? (
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  ) : completed ? (
                    <Badge variant="outline" className="gap-1 border-emerald-500/40 text-emerald-300">
                      <Check className="h-3 w-3" /> Done
                    </Badge>
                  ) : tooLow ? (
                    <Badge variant="outline" className="border-rose-500/40 text-rose-300">⚠ Lv {m.recommendedLevel}</Badge>
                  ) : null}
                </div>
                <div>
                  <p className="font-bold text-foreground">{m.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                    {m.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    {m.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400" />
                    Lv {m.recommendedLevel}+
                  </span>
                </div>
                <Progress
                  value={completed ? 100 : m.progress}
                  className="h-1.5"
                />
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">{completed ? "100%" : `${m.progress}%`}</span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <Coins className="h-3 w-3" />
                      {formatNumber(m.rewardCurrency)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      ✨ {formatNumber(m.rewardXp)} xp
                    </span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={locked ? "outline" : "default"}
                  disabled={locked}
                  onClick={() => locked ? undefined : openMission(m)}
                  className={cn(
                    !locked &&
                      "emerald-gradient border-emerald-500/40 text-emerald-950 hover:opacity-90",
                  )}
                >
                  {locked ? "Locked" : completed ? "Replay Mission" : "Play Mission"}
                </Button>
              </motion.div>
            );
          })}
        </div>
      )}
      <MissionRunner key={selected?.id || "none"} mission={selected} open={runnerOpen} onOpenChange={setRunnerOpen} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Inventory tab                                                      */
/* ------------------------------------------------------------------ */

const INV_FILTERS = [
  { id: "all", label: "All" },
  { id: "weapon", label: "Weapons" },
  { id: "tool", label: "Tools" },
  { id: "material", label: "Materials" },
  { id: "consumable", label: "Consumables" },
  { id: "skin", label: "Skins" },
] as const;

function InventoryTab() {
  const [items, setItems] = useState<any[] | null>(null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    fetch("/api/inventory")
      .then((r) => r.json())
      .then((d) => setItems(d.inventory || []))
      .catch(() => setItems([]));
  }, []);

  const filtered = items?.filter((it) => filter === "all" || it.type === filter) ?? [];
  const totalValue = items?.reduce((sum: number, it: any) => sum + it.value * it.quantity, 0) ?? 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {INV_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                filter === f.id
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border bg-background/40 text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs">
          <Coins className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-muted-foreground">Total value</span>
          <span className="font-bold text-amber-300">
            {formatNumber(totalValue)} 🪙
          </span>
        </div>
      </div>

      {!items ? (
        <GridSkeleton count={8} cols={4} />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((it: any, i: number) => (
            <motion.div
              key={it.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className={cn(
                CARD_BASE,
                "relative flex flex-col gap-2 p-3 transition-transform hover:-translate-y-0.5",
                rarityClass(it.rarity as Rarity),
                it.rarity === "legendary" && "rarity-glow",
              )}
            >
              {it.equipped && (
                <span className="absolute right-0 top-0 rounded-bl-lg bg-amber-500/90 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-950">
                  Equipped
                </span>
              )}
              <div
                className={cn(
                  "flex h-14 w-full items-center justify-center rounded-lg border text-3xl",
                  RARITY_TINT[it.rarity as Rarity],
                )}
              >
                {it.icon}
              </div>
              <div className="flex flex-col gap-1">
                <p className="truncate text-sm font-bold text-foreground">{it.name}</p>
                <div className="flex items-center gap-1.5">
                  <RarityBadge rarity={it.rarity} />
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground line-clamp-2">
                {it.description}
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-2 text-[11px]">
                <span className="capitalize text-muted-foreground">{it.type}</span>
                <span className="font-semibold text-amber-300">
                  {it.quantity > 1 ? `${it.quantity} × ` : ""}
                  {formatNumber(it.value)} 🪙
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Map tab                                                            */
/* ------------------------------------------------------------------ */

const MAP_MARKERS = [
  { label: "Crash Site", top: "24%", left: "18%", icon: "🔥" },
  { label: "Guardian Camp", top: "32%", left: "68%", icon: "🏕️" },
  { label: "Temple of Whispers", top: "50%", left: "44%", icon: "🗿" },
  { label: "Mercenary Ridge", top: "70%", left: "26%", icon: "⚔️" },
  { label: "Sacred Falls", top: "74%", left: "74%", icon: "💧" },
];

const MAP_TRAVEL = [
  "Crash Site",
  "Guardian Camp",
  "Temple of Whispers",
  "Mercenary Ridge",
  "Sacred Falls",
];

function MapTab() {
  const [travel, setTravel] = useState<string>("");
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
      <Card className={cn(CARD_BASE, "overflow-hidden")}>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapIcon className="h-4 w-4 text-emerald-400" />
                Jungle Map
              </CardTitle>
              <CardDescription>Discovered regions of the jungle</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
                5 locations unlocked
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-hidden rounded-lg border-2 border-amber-700/40 bg-gradient-to-br from-emerald-950/60 to-amber-950/40 p-1">
            {/* parchment/emerald frame */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md">
              <img
                src="/game/map.png"
                alt="Jungle of Destiny world map"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-transparent to-amber-950/30" />
              {MAP_MARKERS.map((mk) => (
                <div
                  key={mk.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: mk.top, left: mk.left }}
                >
                  <div className="group relative flex flex-col items-center">
                    <span className="absolute h-5 w-5 rounded-full bg-emerald-400/40 animate-ping" />
                    <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[9px] ring-2 ring-emerald-950/80">
                      {mk.icon}
                    </span>
                    <span className="mt-1 whitespace-nowrap rounded border border-amber-700/50 bg-background/85 px-1.5 py-0.5 text-[9px] font-bold text-foreground backdrop-blur-sm">
                      {mk.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* sidebar: legend + fast travel */}
      <div className="flex flex-col gap-4">
        <Card className={CARD_BASE}>
          <CardHeader>
            <CardTitle className="text-base">Fast Travel</CardTitle>
            <CardDescription>Choose a destination waypoint</CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              value={travel}
              onValueChange={(v) => {
                setTravel(v);
                toast.success(`Fast traveling to ${v}…`, {
                  description: "Loading region",
                });
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select destination…" />
              </SelectTrigger>
              <SelectContent>
                {MAP_TRAVEL.map((m) => (
                  <SelectItem key={m} value={m}>
                    📍 {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className={CARD_BASE}>
          <CardHeader>
            <CardTitle className="text-base">Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-xs">
              {MAP_MARKERS.map((m) => (
                <li key={m.label} className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-sm ring-1 ring-emerald-500/40">
                    {m.icon}
                  </span>
                  <span className="text-foreground">{m.label}</span>
                </li>
              ))}
              <li className="flex items-center gap-2 border-t border-border/60 pt-2">
                <span className="h-3 w-3 rounded-full bg-zinc-600" />
                <span className="text-muted-foreground">Undiscovered region</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className={cn(CARD_BASE, "bg-emerald-950/30")}>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              <Flame className="mr-1 inline h-3.5 w-3.5 text-amber-400" />
              Tip: Use the Relic Compass to reveal hidden relic fragments near temples.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Crafting tab                                                       */
/* ------------------------------------------------------------------ */

function CraftingTab() {
  const [recipes, setRecipes] = useState<any[] | null>(null);
  useEffect(() => {
    fetch("/api/inventory")
      .then((r) => r.json())
      .then((d) => setRecipes(d.recipes || []))
      .catch(() => setRecipes([]));
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {!recipes ? (
        <GridSkeleton count={6} cols={3} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r: any, i: number) => {
            let ingredients: { name: string; qty: number }[] = [];
            try {
              ingredients = JSON.parse(r.ingredients || "[]");
            } catch {
              ingredients = [];
            }
            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.4) }}
                className={cn(
                  CARD_BASE,
                  "flex flex-col gap-3 p-4 transition-shadow hover:shadow-lg hover:shadow-amber-900/20",
                  rarityClass(r.rarity as Rarity),
                  r.rarity === "legendary" && "rarity-glow",
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-lg border text-2xl",
                      RARITY_TINT[r.rarity as Rarity],
                    )}
                  >
                    {r.outputIcon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-foreground">
                      {r.output}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <RarityBadge rarity={r.rarity} />
                      <span className="rounded-full border border-border bg-background/50 px-2 py-0.5 text-[10px] capitalize text-muted-foreground">
                        {r.category}
                      </span>
                    </div>
                  </div>
                  {!r.unlocked && <Lock className="h-4 w-4 text-muted-foreground" />}
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Ingredients
                  </p>
                  <ul className="space-y-1">
                    {ingredients.map((ing, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="text-muted-foreground">{ing.name}</span>
                        <span className="font-semibold text-foreground">×{ing.qty}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatCraftTime(r.craftTime)}
                  </span>
                  <span className="capitalize">{r.category}</span>
                </div>

                <Button
                  size="sm"
                  disabled={!r.unlocked}
                  onClick={() =>
                    toast.success(`Crafting ${r.output}…`, {
                      description: `Takes ${formatCraftTime(r.craftTime)} to complete`,
                    })
                  }
                  className={cn(
                    r.unlocked &&
                      "emerald-gradient border-emerald-500/40 text-emerald-950 hover:opacity-90",
                  )}
                >
                  {r.unlocked ? (
                    <>
                      <Hammer className="mr-1 h-3.5 w-3.5" /> Craft
                    </>
                  ) : (
                    <>
                      <Lock className="mr-1 h-3.5 w-3.5" /> Locked
                    </>
                  )}
                </Button>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Leaderboard tab                                                    */
/* ------------------------------------------------------------------ */

const RANK_MEDAL: Record<number, string> = {
  1: "🥇",
  2: "🥈",
  3: "🥉",
};

const RANK_ROW: Record<number, string> = {
  1: "bg-amber-500/10 border-l-2 border-amber-400",
  2: "bg-zinc-300/10 border-l-2 border-zinc-300",
  3: "bg-amber-700/10 border-l-2 border-amber-700",
};

function LeaderboardTab() {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => {
    fetch("/api/leaderboard")
      .then((r) => r.json())
      .then((d) => setRows(d.leaderboard || []))
      .catch(() => setRows([]));
  }, []);

  return (
    <Card className={CARD_BASE}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="h-4 w-4 text-amber-400" />
          Global Leaderboard
        </CardTitle>
        <CardDescription>Top 50 jungle adventurers by score</CardDescription>
      </CardHeader>
      <CardContent>
        {!rows ? (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-md" />
            ))}
          </div>
        ) : (
          <div className="max-h-[28rem] overflow-y-auto rounded-lg border border-border/60">
            <Table>
              <TableHeader className="sticky top-0 z-10 bg-card">
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="w-14">Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead className="hidden sm:table-cell">Country</TableHead>
                  <TableHead className="text-right">Level</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                  <TableHead className="hidden text-right md:table-cell">Playtime</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((p: any) => {
                  const isEthan = p.username === PLAYER.username;
                  return (
                    <TableRow
                      key={p.id}
                      className={cn(
                        "border-border/60",
                        RANK_ROW[p.rank as number],
                        isEthan && "bg-emerald-500/10 border-l-2 border-emerald-400",
                      )}
                    >
                      <TableCell className="font-bold">
                        <span className="flex items-center gap-1">
                          {RANK_MEDAL[p.rank as number] || (
                            <span className="text-muted-foreground">#{p.rank}</span>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background/60 text-base ring-1 ring-border">
                            {p.avatar}
                          </span>
                          <span
                            className={cn(
                              "font-semibold",
                              isEthan && "text-emerald-300",
                            )}
                          >
                            {p.username}
                            {isEthan && (
                              <span className="ml-1 text-[10px] text-emerald-400">
                                (you)
                              </span>
                            )}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">
                        🌍 {p.country}
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {p.level}
                      </TableCell>
                      <TableCell className="text-right font-bold text-amber-300">
                        {formatNumber(p.totalScore)}
                      </TableCell>
                      <TableCell className="hidden text-right text-muted-foreground md:table-cell">
                        {p.playtimeHours.toFixed(1)}h
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={cn(
                            "inline-flex h-2.5 w-2.5 rounded-full",
                            p.online
                              ? "bg-emerald-400 animate-pulse-glow"
                              : "bg-zinc-600",
                          )}
                          title={p.online ? "Online" : "Offline"}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Friends tab                                                        */
/* ------------------------------------------------------------------ */

function FriendCard({
  p,
  isFriend,
}: {
  p: any;
  isFriend: boolean;
}) {
  return (
    <div
      className={cn(
        CARD_BASE,
        "flex items-center gap-3 p-3 transition-shadow hover:shadow-md hover:shadow-emerald-900/20",
      )}
    >
      <div className="relative">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background/60 text-xl ring-1 ring-border">
          {p.avatar}
        </span>
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card",
            p.online ? "bg-emerald-400" : "bg-zinc-600",
          )}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-foreground">{p.username}</p>
        <p className="text-[11px] text-muted-foreground">
          Lv {p.level} · 🌍 {p.country} · {p.online ? "Online" : timeAgo(p.lastActive)}
        </p>
      </div>
      {isFriend ? (
        <div className="flex flex-col gap-1">
          <Button
            size="sm"
            variant="outline"
            className="h-7 px-2 text-[11px]"
            onClick={() => toast.success(`Opening chat with ${p.username}…`)}
          >
            <MessageCircle className="mr-1 h-3 w-3" />
            Message
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-7 px-2 text-[11px] text-rose-300 hover:text-rose-200"
            onClick={() =>
              toast.error(`Removed ${p.username} from friends`, {
                description: "You can re-add them anytime",
              })
            }
          >
            Remove
          </Button>
        </div>
      ) : (
        <Button
          size="sm"
          className="h-7 px-2 text-[11px] emerald-gradient border-emerald-500/40 text-emerald-950 hover:opacity-90"
          onClick={() => toast.success(`Friend request sent to ${p.username}!`)}
        >
          <Users className="mr-1 h-3 w-3" />
          Add Friend
        </Button>
      )}
    </div>
  );
}

function FriendsTab() {
  const [players, setPlayers] = useState<any[] | null>(null);
  useEffect(() => {
    fetch("/api/players")
      .then((r) => r.json())
      .then((d) => setPlayers(d.players || []))
      .catch(() => setPlayers([]));
  }, []);

  const friends = players?.filter((p) => p.isFriend) ?? [];
  const suggested =
    players?.filter((p) => !p.isFriend && p.online && p.username !== PLAYER.username).slice(0, 6) ?? [];
  const onlineFriends = friends.filter((p) => p.online).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className={cn(CARD_BASE, "p-4")}>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Friends</p>
          <p className="mt-1 text-2xl font-black text-foreground">{friends.length}</p>
        </Card>
        <Card className={cn(CARD_BASE, "p-4")}>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Online now</p>
          <p className="mt-1 text-2xl font-black text-emerald-300">{onlineFriends}</p>
        </Card>
        <Card className={cn(CARD_BASE, "p-4")}>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Suggested</p>
          <p className="mt-1 text-2xl font-black text-amber-300">{suggested.length}</p>
        </Card>
      </div>

      <Card className={CARD_BASE}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="h-4 w-4 text-emerald-400" />
            Your Friends
            <span className="text-sm font-normal text-muted-foreground">
              ({friends.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!players ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : friends.length === 0 ? (
            <p className="text-sm text-muted-foreground">No friends yet.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {friends.map((p) => (
                <FriendCard key={p.id} p={p} isFriend />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className={CARD_BASE}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-4 w-4 text-amber-400" />
            Suggested Players
          </CardTitle>
          <CardDescription>Online adventurers you might know</CardDescription>
        </CardHeader>
        <CardContent>
          {!players ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : suggested.length === 0 ? (
            <p className="text-sm text-muted-foreground">No suggestions available.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {suggested.map((p) => (
                <FriendCard key={p.id} p={p} isFriend={false} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Chat tab                                                           */
/* ------------------------------------------------------------------ */

const CHAT_CHANNELS = [
  { id: "global", label: "Global" },
  { id: "team", label: "Team" },
  { id: "trade", label: "Trade" },
] as const;

function ChatTab() {
  const [messages, setMessages] = useState<any[] | null>(null);
  const [channel, setChannel] = useState<(typeof CHAT_CHANNELS)[number]["id"]>("global");
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/chat")
      .then((r) => r.json())
      .then((d) => setMessages(d.messages || []))
      .catch(() => setMessages([]));
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, channel]);

  const filtered = (messages ?? []).filter((m) => m.channel === channel);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerName: PLAYER.username,
          avatar: PLAYER.avatar,
          message: text,
          channel,
        }),
      });
      if (!res.ok) throw new Error("send failed");
      const data = await res.json();
      setMessages((prev) => [...(prev ?? []), data.message]);
      setInput("");
      toast.success("Message sent");
    } catch {
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <Card className={CARD_BASE}>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Jungle Chat
            </CardTitle>
            <CardDescription>Talk with the community in real time</CardDescription>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
            1,247 online now
          </span>
        </div>
      </CardHeader>
      <CardContent>
        {/* channel filter */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {CHAT_CHANNELS.map((c) => (
            <button
              key={c.id}
              onClick={() => setChannel(c.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                channel === c.id
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border bg-background/40 text-muted-foreground hover:text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* messages */}
        <div
          ref={scrollRef}
          className="max-h-[28rem] min-h-[20rem] space-y-3 overflow-y-auto rounded-lg border border-border/60 bg-background/30 p-3"
        >
          {!messages ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
              No messages in #{channel} yet. Be the first!
            </div>
          ) : (
            filtered.map((m: any) => {
              const isMe = m.playerName === PLAYER.username;
              return (
                <div key={m.id} className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background/60 text-base ring-1 ring-border">
                    {m.avatar}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={cn(
                          "text-xs font-bold",
                          isMe ? "text-emerald-300" : "text-foreground",
                        )}
                      >
                        {m.playerName}
                        {isMe && (
                          <span className="ml-1 text-[9px] text-emerald-500">
                            (you)
                          </span>
                        )}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {timeAgo(m.timestamp)}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "mt-1 inline-block max-w-full rounded-lg border px-3 py-1.5 text-sm",
                        isMe
                          ? "border-emerald-500/30 bg-emerald-500/10 text-foreground"
                          : "border-border bg-card/60 text-foreground",
                      )}
                    >
                      {m.message}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* input */}
        <div className="mt-3 flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !sending) send();
            }}
            placeholder={`Message #${channel}…`}
            maxLength={280}
            className="flex-1"
          />
          <span className="hidden text-[10px] text-muted-foreground sm:inline">
            {input.length}/280
          </span>
          <Button
            onClick={send}
            disabled={sending || !input.trim()}
            className="emerald-gradient border-emerald-500/40 text-emerald-950 hover:opacity-90"
          >
            <Send className="mr-1.5 h-4 w-4" />
            Send
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Main UserPanel                                                     */
/* ------------------------------------------------------------------ */

export function UserPanel() {
  const [tab, setTab] = useState<TabId>("overview");
  const [payOpen, setPayOpen] = useState(false);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <ProfileHeader onBuyGems={() => setPayOpen(true)} />
      </motion.div>

      <div className="mt-4">
        <AdBanner slot="3333333333" format="horizontal" />
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as TabId)} className="mt-6">
        <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">
          <TabsList className="flex w-max gap-1 bg-card/60 backdrop-blur-sm">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className="gap-1.5 data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{t.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        <TabsContent value="overview" className="mt-6">
          <OverviewTab />
        </TabsContent>
        <TabsContent value="missions" className="mt-6">
          <MissionsTab />
        </TabsContent>
        <TabsContent value="shop" className="mt-6">
          <ShopTab onBuyGems={() => setPayOpen(true)} />
        </TabsContent>
        <TabsContent value="autobot" className="mt-6">
          <AutoBotTab />
        </TabsContent>
        <TabsContent value="inventory" className="mt-6">
          <InventoryTab />
        </TabsContent>
        <TabsContent value="map" className="mt-6">
          <MapTab />
        </TabsContent>
        <TabsContent value="crafting" className="mt-6">
          <CraftingTab />
        </TabsContent>
        <TabsContent value="leaderboard" className="mt-6">
          <LeaderboardTab />
        </TabsContent>
        <TabsContent value="friends" className="mt-6">
          <FriendsTab />
        </TabsContent>
        <TabsContent value="chat" className="mt-6">
          <ChatTab />
        </TabsContent>
      </Tabs>

      <PaymentModal open={payOpen} onOpenChange={setPayOpen} />
    </div>
  );
}
