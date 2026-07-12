"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Crown, Swords, Shield, Heart, Zap, Star, Play, Lock, ChevronRight,
  Sparkles, Skull, Bot, Users, Volume2, Settings, Gift, Crosshair,
  ArrowLeft, Flame, Trophy, Eye, Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

/* ------------------------------------------------------------------ */
/*  Character roster — Badshah/Sultan triggers (unlocks) all          */
/* ------------------------------------------------------------------ */

interface LiveChar {
  id: string;
  name: string;
  role: string;
  img: string;
  level: number;
  maxLevel: boolean;
  rank: string;
  guild: string;
  title: string;
  playerId: string;
  stats: { power: number; defense: number; survival: number; speed: number; luck: number };
  skills: { icon: string; name: string }[];
  accent: "amber" | "emerald" | "rose" | "sky";
  locked: boolean;
  unlockBy: string;
}

const ROSTER: LiveChar[] = [
  {
    id: "badshah", name: "Badshah", role: "The Sultan · Ultimate King",
    img: "/game/sultan-avatar.png", level: 100, maxLevel: true,
    rank: "CONQUEROR", guild: "ROYAL BLOOD", title: "The Conqueror", playerId: "SULTAN_01",
    stats: { power: 98, defense: 94, survival: 92, speed: 90, luck: 88 },
    skills: [
      { icon: "👑", name: "Royal Decree" },
      { icon: "⚔️", name: "Sultan Scimitar" },
      { icon: "🐲", name: "Dragon Wrath" },
      { icon: "💎", name: "Relic Power" },
    ],
    accent: "amber", locked: false, unlockBy: "self",
  },
  {
    id: "badshah_dragon", name: "Badshah Ω", role: "The Dragon Sultan",
    img: "/game/sultan-dragon.png", level: 100, maxLevel: true,
    rank: "DRAGON LORD", guild: "ROYAL BLOOD", title: "The Ultimate", playerId: "SULTAN_Ω",
    stats: { power: 100, defense: 98, survival: 96, speed: 85, luck: 90 },
    skills: [
      { icon: "🐉", name: "Dragon Form" },
      { icon: "🔥", name: "Inferno" },
      { icon: "⚡", name: "Storm Call" },
      { icon: "👑", name: "Apex Rule" },
    ],
    accent: "rose", locked: false, unlockBy: "badshah",
  },
  {
    id: "rani", name: "Rani", role: "The Exotic Dancer-Fighter",
    img: "/game/exotic-fighter.png", level: 78, maxLevel: false,
    rank: "Blade Dancer", guild: "Temple Guard", title: "The Exotic", playerId: "RANI_77",
    stats: { power: 82, defense: 68, survival: 74, speed: 95, luck: 80 },
    skills: [
      { icon: "🗡️", name: "Twin Daggers" },
      { icon: "💃", name: "Exotic Dance" },
      { icon: "✨", name: "Charm" },
      { icon: "🌀", name: "Evasion" },
    ],
    accent: "amber", locked: true, unlockBy: "badshah",
  },
  {
    id: "ethan", name: "Ethan", role: "The Adventurer",
    img: "/game/ethan.png", level: 84, maxLevel: false,
    rank: "Trailblazer", guild: "Explorer's League", title: "The Survivor", playerId: "ETHAN_01",
    stats: { power: 76, defense: 72, survival: 88, speed: 82, luck: 75 },
    skills: [
      { icon: "🔫", name: "Rifles & Pistols" },
      { icon: "🏹", name: "Bow" },
      { icon: "🧗", name: "Parkour" },
      { icon: "🪢", name: "Survival Tools" },
    ],
    accent: "emerald", locked: true, unlockBy: "badshah",
  },
  {
    id: "aria", name: "Aria", role: "The Jungle Guardian",
    img: "/game/aria.png", level: 81, maxLevel: false,
    rank: "Guardian", guild: "Jungle Council", title: "The Protector", playerId: "ARIA_42",
    stats: { power: 80, defense: 84, survival: 86, speed: 88, luck: 70 },
    skills: [
      { icon: "🏹", name: "Master Bow" },
      { icon: "🗡️", name: "Spear" },
      { icon: "👤", name: "Stealth" },
      { icon: "🌿", name: "Jungle Lore" },
    ],
    accent: "emerald", locked: true, unlockBy: "badshah",
  },
  {
    id: "k2", name: "K2 Yellow", role: "The Yellow Bandit",
    img: "/game/k2-yellow.jpg", level: 73, maxLevel: false,
    rank: "Gun-Runner", guild: "Daku's Crew", title: "The Yellow", playerId: "K2_YEL",
    stats: { power: 78, defense: 60, survival: 70, speed: 90, luck: 85 },
    skills: [
      { icon: "🔫", name: "K2 Rifle" },
      { icon: "💛", name: "Yellow Swagger" },
      { icon: "🚗", name: "Getaway" },
      { icon: "⚡", name: "Quick Draw" },
    ],
    accent: "amber", locked: true, unlockBy: "badshah",
  },
  {
    id: "mowgli", name: "Mowgli", role: "The Jungle Boy",
    img: "/game/mowgli.jpg", level: 65, maxLevel: false,
    rank: "Wolf-Brother", guild: "Wild Pack", title: "The Wild One", playerId: "MOWGLI_9",
    stats: { power: 64, defense: 66, survival: 92, speed: 88, luck: 78 },
    skills: [
      { icon: "🪵", name: "Jungle Staff" },
      { icon: "🐺", name: "Wolf Ally" },
      { icon: "🐾", name: "Beast Tongue" },
      { icon: "🍃", name: "Camouflage" },
    ],
    accent: "emerald", locked: true, unlockBy: "badshah",
  },
  {
    id: "daku", name: "Daku", role: "The Robber",
    img: "/game/daku.png", level: 70, maxLevel: false,
    rank: "Highwayman", guild: "River Bandits", title: "The Robber", playerId: "DAKU_13",
    stats: { power: 72, defense: 64, survival: 76, speed: 84, luck: 88 },
    skills: [
      { icon: "🔫", name: "Revolver" },
      { icon: "🚚", name: "Getaway" },
      { icon: "💰", name: "Loot" },
      { icon: "🕶️", name: "Intimidate" },
    ],
    accent: "rose", locked: true, unlockBy: "badshah",
  },
];

const ACCENT_RING: Record<string, string> = {
  amber: "ring-amber-500/50 shadow-amber-900/40",
  emerald: "ring-emerald-500/50 shadow-emerald-900/40",
  rose: "ring-rose-500/50 shadow-rose-900/40",
  sky: "ring-sky-500/50 shadow-sky-900/40",
};
const ACCENT_TEXT: Record<string, string> = {
  amber: "text-amber-400",
  emerald: "text-emerald-400",
  rose: "text-rose-400",
  sky: "text-sky-400",
};
const ACCENT_GLOW: Record<string, string> = {
  amber: "shadow-[0_0_30px_-5px_rgba(251,191,36,0.5)]",
  emerald: "shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]",
  rose: "shadow-[0_0_30px_-5px_rgba(244,63,94,0.5)]",
  sky: "shadow-[0_0_30px_-5px_rgba(14,165,233,0.5)]",
};

/* ------------------------------------------------------------------ */
/*  Main Live Mode component                                           */
/* ------------------------------------------------------------------ */

type View = "select" | "profile" | "battle";

export function LiveMode() {
  const [view, setView] = useState<View>("select");
  const [selected, setSelected] = useState<LiveChar>(ROSTER[0]);
  const [allTriggered, setAllTriggered] = useState(false);
  const [battleLog, setBattleLog] = useState<string[]>([]);

  const triggerAll = useCallback(() => {
    setAllTriggered(true);
    toast.success("👑 BADSHAH HAS TRIGGERED ALL CHARACTERS", {
      description: "The Sultan's royal decree unlocks the full roster. All characters are now live.",
    });
  }, []);

  const isUnlocked = (c: LiveChar) => !c.locked || allTriggered || c.id === "badshah" || c.id === "badshah_dragon";

  function selectChar(c: LiveChar) {
    if (!isUnlocked(c)) {
      toast.error(`${c.name} is locked`, {
        description: "Trigger all characters via Badshah to unlock.",
        action: { label: "Trigger All", onClick: triggerAll },
      });
      return;
    }
    setSelected(c);
    setView("profile");
  }

  function startBattle() {
    setView("battle");
    setBattleLog([]);
    const events = [
      `⚔️ ${selected.name} enters the jungle arena…`,
      `${selected.skills[0].icon} ${selected.name} unleashes ${selected.skills[0].name}!`,
      `💥 Power ${selected.stats.power} strikes the enemy line!`,
      `${selected.skills[1]?.icon || ""} ${selected.skills[1]?.name || "Combo"} chains for massive damage!`,
      `🛡️ Defense ${selected.stats.defense} holds against the counter-attack!`,
      `${selected.skills[2]?.icon || ""} ${selected.skills[2]?.name || "Special"} — critical hit!`,
      `🏆 ${selected.name} (${selected.rank}) claims victory! +500 gold · +800 XP`,
    ];
    events.forEach((e, i) => {
      setTimeout(() => setBattleLog((prev) => [...prev, e]), i * 900);
    });
  }

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[40rem] w-[40rem] rounded-full bg-amber-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[36rem] w-[36rem] rounded-full bg-emerald-700/10 blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        {view === "select" && (
          <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SelectScreen
              allTriggered={allTriggered}
              isUnlocked={isUnlocked}
              onSelect={selectChar}
              onTriggerAll={triggerAll}
            />
          </motion.div>
        )}
        {view === "profile" && (
          <motion.div key="profile" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
            <ProfileScreen char={selected} onBack={() => setView("select")} onPlay={startBattle} />
          </motion.div>
        )}
        {view === "battle" && (
          <motion.div key="battle" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <BattleScreen char={selected} log={battleLog} onExit={() => setView("profile")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SELECT — character grid + Badshah trigger                         */
/* ------------------------------------------------------------------ */

function SelectScreen({
  allTriggered, isUnlocked, onSelect, onTriggerAll,
}: {
  allTriggered: boolean;
  isUnlocked: (c: LiveChar) => boolean;
  onSelect: (c: LiveChar) => void;
  onTriggerAll: () => void;
}) {
  const badshah = ROSTER[0];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
          <Flame className="h-3.5 w-3.5" /> Game Live Mode
        </span>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          Choose Your <span className="text-amber-400 text-glow-amber">Champion</span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          Badshah the Sultan rules the roster. Trigger his royal decree to unlock every character and enter live combat.
        </p>
      </motion.div>

      {/* Badshah trigger banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative mb-8 overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-card/60 to-emerald-950/30 p-5 sm:p-6"
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/game/sultan-avatar.png" alt="" className="h-full w-full object-cover object-top" />
        </div>
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-amber-500/50 shadow-lg shadow-amber-900/40"
            >
              <img src={badshah.img} alt={badshah.name} className="h-full w-full object-cover object-top" />
            </motion.div>
            <div>
              <div className="flex items-center gap-2">
                <Crown className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">The Sultan Commands</span>
              </div>
              <h2 className="mt-1 text-2xl font-black">Trigger All Characters</h2>
              <p className="text-sm text-muted-foreground">
                {allTriggered ? "✓ All characters unlocked. The full roster is live." : "Unlock Rani, Ethan, Aria, K2 Yellow, Mowgli & Daku."}
              </p>
            </div>
          </div>
          <Button
            onClick={onTriggerAll}
            disabled={allTriggered}
            size="lg"
            className={cn(
              "gap-2",
              allTriggered
                ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "gold-gradient text-amber-950 hover:opacity-90",
            )}
          >
            {allTriggered ? (
              <>
                <Sparkles className="h-4 w-4" /> All Triggered
              </>
            ) : (
              <>
                <Crown className="h-4 w-4" /> Trigger All
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Character grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {ROSTER.map((c, i) => {
          const unlocked = isUnlocked(c);
          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(c)}
              className={cn(
                "group relative overflow-hidden rounded-xl border bg-card/60 text-left transition-all hover:scale-[1.02]",
                unlocked
                  ? cn("border-border hover:ring-2", ACCENT_RING[c.accent], ACCENT_GLOW[c.accent])
                  : "border-border/50 opacity-70 hover:opacity-100",
              )}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.name}
                  className={cn(
                    "h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105",
                    !unlocked && "grayscale brightness-50",
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                <div className="absolute right-2 top-2">
                  <span className={cn(
                    "rounded-md border px-1.5 py-0.5 text-[10px] font-black backdrop-blur-sm",
                    c.maxLevel ? "border-amber-500/50 bg-amber-500/20 text-amber-300" : "border-border bg-background/60 text-foreground",
                  )}>
                    {c.maxLevel ? "MAX" : `Lv ${c.level}`}
                  </span>
                </div>

                {!unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-sm"
                    >
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className={cn("text-sm font-black", ACCENT_TEXT[c.accent])}>{c.name}</h3>
                  <p className="truncate text-[10px] text-muted-foreground">{c.role}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PROFILE — Sultan-style avatar screen (from uploaded images)        */
/* ------------------------------------------------------------------ */

function ProfileScreen({ char, onBack, onPlay }: { char: LiveChar; onBack: () => void; onPlay: () => void }) {
  const menuItems = [
    { id: "overview", label: "Overview", icon: Eye, active: true },
    { id: "loadout", label: "Loadout", icon: Swords, active: false },
    { id: "achievements", label: "Achievements", icon: Trophy, active: false },
    { id: "stats", label: "Stats", icon: Cpu, active: false },
    { id: "customize", label: "Customize", icon: Sparkles, active: false },
  ];
  const [menu, setMenu] = useState("overview");

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-3 py-2 text-sm font-semibold hover:bg-card/80"
        >
          <ArrowLeft className="h-4 w-4" /> Roster
        </button>
        <div className="flex items-center gap-2">
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-foreground">
            <Gift className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-foreground">
            <Users className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-foreground">
            <Volume2 className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-foreground">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main layout: left menu | center portrait | right stats */}
      <div className="grid gap-4 lg:grid-cols-[180px_1fr_280px]">
        {/* Left: title + menu */}
        <div className="space-y-4">
          <Card className="rounded-xl border-amber-500/30 bg-card/60 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-amber-400" />
              <div>
                <h2 className="text-lg font-black leading-none text-amber-400">{char.name.toUpperCase()}</h2>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Game Avatar</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[10px] font-bold">
                <span className="text-muted-foreground">LEVEL {char.level}</span>
                <span className={cn(char.maxLevel && "text-amber-400")}>{char.maxLevel ? "MAX" : ""}</span>
              </div>
              <Progress
                value={char.maxLevel ? 100 : (char.level / 100) * 100}
                className="mt-1 h-1.5 bg-amber-500/15 [&_[data-slot=progress-indicator]]:gold-gradient"
              />
            </div>
          </Card>

          <nav className="space-y-1 rounded-xl border border-border bg-card/40 p-2">
            {menuItems.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setMenu(m.id)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors",
                    menu === m.id
                      ? "bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-500/30"
                      : "text-muted-foreground hover:bg-accent/40 hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" /> {m.label}
                </button>
              );
            })}
          </nav>

          <Card className="rounded-xl border-border bg-card/40 p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Rank</span>
            <div className="mt-2 flex items-center gap-2">
              <span className={cn("flex h-10 w-10 items-center justify-center rounded-lg border-2", ACCENT_RING[char.accent], "bg-background/60")}>
                <Crown className={cn("h-5 w-5", ACCENT_TEXT[char.accent])} />
              </span>
              <div>
                <p className={cn("text-sm font-black", ACCENT_TEXT[char.accent])}>{char.rank}</p>
                <p className="text-[10px] text-muted-foreground">{char.title}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Center: portrait */}
        <motion.div
          key={char.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden rounded-2xl border border-border bg-card/40"
        >
          <div className="relative aspect-[4/5] sm:aspect-[16/10]">
            <img src={char.img} alt={char.name} className="h-full w-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={cn("absolute inset-0", ACCENT_GLOW[char.accent])}
            />

            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
              <div>
                <span className={cn("text-xs font-bold uppercase tracking-[0.2em]", ACCENT_TEXT[char.accent])}>{char.role}</span>
                <h1 className="text-3xl font-black sm:text-4xl">{char.name}</h1>
                <p className="text-sm text-muted-foreground">{char.title} · {char.guild}</p>
              </div>
              <Button
                onClick={onPlay}
                size="lg"
                className="gap-2 gold-gradient text-amber-950 hover:opacity-90"
              >
                <Play className="h-5 w-5 fill-amber-950" /> PLAY
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Right: profile + stats + skills */}
        <div className="space-y-4">
          <Card className="rounded-xl border-border bg-card/50 p-4">
            <div className="flex items-center gap-3">
              <div className={cn("h-12 w-12 overflow-hidden rounded-full border-2", ACCENT_RING[char.accent])}>
                <img src={char.img} alt="" className="h-full w-full object-cover object-top" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Profile</span>
                <p className="truncate text-sm font-bold">{char.name}</p>
              </div>
            </div>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between"><span className="text-muted-foreground">Player ID</span><span className="font-mono font-bold">{char.playerId}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Guild</span><span className="font-bold">{char.guild}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Title</span><span className="font-bold">{char.title}</span></div>
            </div>
          </Card>

          <Card className="rounded-xl border-border bg-card/50 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Cpu className="h-3.5 w-3.5" /> Stats
            </h3>
            <div className="mt-3 space-y-2.5">
              {Object.entries(char.stats).map(([key, val]) => (
                <div key={key}>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="capitalize text-muted-foreground">{key}</span>
                    <span className="font-bold text-foreground">{val}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-background">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${val}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={cn("h-full", ACCENT_TEXT[char.accent], "bg-current")}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-xl border-border bg-card/50 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Sparkles className="h-3.5 w-3.5" /> Skills
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {char.skills.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center gap-1 rounded-lg border border-border bg-background/40 p-2 text-center"
                >
                  <span className="text-2xl">{s.icon}</span>
                  <span className="text-[10px] font-bold">{s.name}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  BATTLE — live combat simulation                                    */
/* ------------------------------------------------------------------ */

function BattleScreen({ char, log, onExit }: { char: LiveChar; log: string[]; onExit: () => void }) {
  const done = log.length >= 7;
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50">
        <div className="relative h-64 overflow-hidden sm:h-80">
          <img src={char.img} alt={char.name} className="absolute inset-0 h-full w-full object-cover object-top opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={cn("absolute inset-0", ACCENT_GLOW[char.accent])}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="text-center"
            >
              <span className="text-6xl font-black text-foreground text-glow-amber sm:text-8xl">LIVE</span>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">Combat Mode</p>
            </motion.div>
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-border bg-background/70 p-2 backdrop-blur-sm">
            <div className={cn("h-8 w-8 overflow-hidden rounded-full border", ACCENT_RING[char.accent])}>
              <img src={char.img} alt="" className="h-full w-full object-cover object-top" />
            </div>
            <div>
              <p className="text-xs font-bold">{char.name}</p>
              <p className="text-[10px] text-muted-foreground">Lv {char.level} · {char.rank}</p>
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Swords className="h-3.5 w-3.5" /> Battle Log
            </span>
            <span className="text-[10px] text-muted-foreground">{log.length}/7</span>
          </div>
          <div className="min-h-[14rem] space-y-2 rounded-lg border border-border bg-background/40 p-3">
            <AnimatePresence>
              {log.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm",
                    i === log.length - 1 ? "bg-amber-500/10 text-amber-200" : "text-muted-foreground",
                  )}
                >
                  {line}
                </motion.div>
              ))}
            </AnimatePresence>
            {!done && (
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="px-3 py-1.5 text-sm text-muted-foreground"
              >
                ⚔️ fighting…
              </motion.div>
            )}
          </div>

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <Trophy className="h-8 w-8 text-amber-400" />
                <div>
                  <p className="font-black text-amber-400">VICTORY!</p>
                  <p className="text-xs text-muted-foreground">+500 gold · +800 XP · +25 bonus pts</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={onExit} className="gap-1.5">
                  <ArrowLeft className="h-4 w-4" /> Profile
                </Button>
                <Button className="gap-1.5 gold-gradient text-amber-950 hover:opacity-90">
                  <Swords className="h-4 w-4" /> Next Battle
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
