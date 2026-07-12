"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { X, Play, Skull, Trophy, Coins, Sparkles, Swords, Shield, Heart, Zap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { DifficultyBadge, MissionTypeBadge, RarityBadge } from "@/components/game/badges";
import { useGame } from "@/lib/game-store";
import { cn } from "@/lib/utils";

export interface Mission {
  id: string;
  name: string;
  description: string;
  type: string;
  difficulty: string;
  status: string;
  progress: number;
  recommendedLevel: number;
  rewardCurrency: number;
  rewardXp: number;
  location: string;
}

interface Props {
  mission: Mission | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Phase = "brief" | "running" | "reward" | "failed";

const RUN_EVENTS = [
  "Ethan scales a mossy cliff, vines tearing under his grip…",
  "Aria silences a patrol with two arrows from the dark…",
  "You wade through crocodile-infested waters, breath held…",
  "A relic fragment glows as you recover it from the altar…",
  "Mercenaries flank your position — combat erupts!",
  "A massive serpent hisses in the cavern ahead…",
  "You disarm an ancient trap just in time…",
  "Aria heals your wounds with jungle herbs…",
  "You crack a stone puzzle door open — light pours through…",
  "The Stone Guardian stirs. Steel yourself…",
];

export function MissionRunner({ mission, open, onOpenChange }: Props) {
  const completeMission = useGame((s) => s.completeMission);
  const recordRunStats = useGame((s) => s.recordRunStats);
  const startRun = useGame((s) => s.startRun);
  const endRun = useGame((s) => s.endRun);
  const level = useGame((s) => s.level);
  const completedMissions = useGame((s) => s.completedMissions);

  const isCompleted = mission ? completedMissions.includes(mission.id) : false;

  const [phase, setPhase] = useState<Phase>(isCompleted ? "reward" : "brief");
  const [runProgress, setRunProgress] = useState(0);
  const [eventIdx, setEventIdx] = useState(0);
  const [jumps, setJumps] = useState(0);
  const [kills, setKills] = useState(0);
  const [bonus, setBonus] = useState<{ bonusGold: number; bonusXp: number } | null>(null);
  const [rewards, setRewards] = useState<{ gold: number; xp: number } | null>(
    isCompleted && mission ? { gold: mission.rewardCurrency, xp: mission.rewardXp } : null,
  );
  const [leveledUp, setLeveledUp] = useState<{ leveledUp: boolean; newLevel: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // refs to track live jump/kill counts for the finishMission closure
  const jumpsRef = useRef(0);
  const killsRef = useRef(0);

  // cleanup timer on unmount
  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  // reset local run state when reopening: handled in close/claim handlers + key remount
  function close() {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunProgress(0);
    onOpenChange(false);
  }

  function startMission() {
    if (!mission) return;
    if (level < mission.recommendedLevel) {
      toast.error(`Level ${mission.recommendedLevel} recommended`, {
        description: "You can still try, but it'll be dangerous…",
      });
    }
    setPhase("running");
    setRunProgress(0);
    setJumps(0);
    setKills(0);
    jumpsRef.current = 0;
    killsRef.current = 0;
    setBonus(null);
    startRun(mission.id);

    // simulate a run ~ 6 seconds, with event updates + jump/kill tracking
    let p = 0;
    timerRef.current = setInterval(() => {
      p += 6 + Math.random() * 9;
      // accumulate jumps & kills as you traverse the jungle
      if (Math.random() > 0.55) { jumpsRef.current += 1; setJumps(jumpsRef.current); }
      if (Math.random() > 0.65) { killsRef.current += 1; setKills(killsRef.current); }
      if (p >= 100) {
        p = 100;
        if (timerRef.current) clearInterval(timerRef.current);
        finishMission(true);
      }
      setRunProgress(p);
      setEventIdx((i) => (i + 1) % RUN_EVENTS.length);
    }, 700);
  }

  async function finishMission(success: boolean) {
    if (!mission) return;
    endRun(mission.id);
    if (!success) {
      setPhase("failed");
      return;
    }
    // call API for server-validated rewards
    try {
      const res = await fetch("/api/game/mission/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionId: mission.id, missionName: mission.name, difficulty: mission.difficulty }),
      });
      const data = await res.json();
      const finalRewards = data.rewards || { gold: mission.rewardCurrency, xp: mission.rewardXp };
      // award bonus points for jumps & kills
      const bonusResult = recordRunStats(jumpsRef.current, killsRef.current);
      setBonus(bonusResult);
      setRewards(finalRewards);
      const result = completeMission(mission.id, finalRewards.gold, finalRewards.xp);
      setLeveledUp(result);
      setPhase("reward");
      if (result.leveledUp) {
        toast.success(`Level Up! → Level ${result.newLevel}`, {
          description: "Vitals restored. New abilities unlocked!",
        });
      } else {
        toast.success("Mission Complete!", {
          description: `+${finalRewards.gold} gold · +${finalRewards.xp} XP · ${jumpsRef.current} jumps · ${killsRef.current} kills`,
        });
      }
    } catch {
      // fallback to client-only
      const bonusResult = recordRunStats(jumpsRef.current, killsRef.current);
      setBonus(bonusResult);
      const result = completeMission(mission.id, mission.rewardCurrency, mission.rewardXp);
      setRewards({ gold: mission.rewardCurrency, xp: mission.rewardXp });
      setLeveledUp(result);
      setPhase("reward");
    }
  }

  function abandonRun() {
    if (!mission) return;
    if (timerRef.current) clearInterval(timerRef.current);
    endRun(mission.id);
    close();
    toast("Mission abandoned", { description: "You retreated to camp." });
  }

  if (!mission) return null;

  const tooLow = level < mission.recommendedLevel;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={() => phase !== "running" && close()}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Header banner */}
            <div className="relative h-28 overflow-hidden bg-gradient-to-br from-emerald-900/50 via-card to-amber-900/30">
              <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_120%,oklch(0.72_0.14_75/0.5),transparent_60%)]" />
              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                <MissionTypeBadge type={mission.type} />
                <DifficultyBadge difficulty={mission.difficulty} />
                {tooLow && (
                  <Badge className="border-rose-500/40 bg-rose-500/15 text-rose-300">⚠ Under-leveled</Badge>
                )}
              </div>
              {phase !== "running" && (
                <button
                  onClick={close}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background/60 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="p-6">
              {/* BRIEF */}
              {phase === "brief" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-2xl font-black">{mission.name}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">📍 {mission.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{mission.description}</p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <RewardChip icon={<Coins className="h-4 w-4 text-amber-400" />} label="Gold Reward" value={`${mission.rewardCurrency}`} />
                    <RewardChip icon={<Sparkles className="h-4 w-4 text-emerald-400" />} label="XP Reward" value={`${mission.rewardXp}`} />
                  </div>

                  <div className="mt-4 flex items-center gap-3 rounded-lg border border-border bg-background/50 p-3 text-xs">
                    <Shield className="h-4 w-4 shrink-0 text-amber-400" />
                    <span className="text-muted-foreground">
                      Recommended Level <span className="font-bold text-foreground">{mission.recommendedLevel}</span>
                      {tooLow && <span className="ml-1 text-rose-300">· You are Level {level}</span>}
                    </span>
                  </div>

                  <Button
                    onClick={startMission}
                    className="mt-5 w-full gold-gradient h-11 gap-2 text-amber-950 hover:opacity-90"
                  >
                    <Play className="h-4 w-4 fill-amber-950" />
                    {tooLow ? "Attempt Anyway" : "Start Mission"}
                  </Button>
                </motion.div>
              )}

              {/* RUNNING */}
              {phase === "running" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                  <div className="mb-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                    <motion.span
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    >
                      <Swords className="h-3.5 w-3.5" />
                    </motion.span>
                    Mission In Progress
                  </div>
                  <h2 className="text-xl font-black">{mission.name}</h2>

                  {/* Vitals */}
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <Vital icon={<Heart className="h-3 w-3" />} label="HP" value={88} color="bg-rose-500" />
                    <Vital icon={<Zap className="h-3 w-3" />} label="Energy" value={64} color="bg-amber-500" />
                    <Vital icon={<Shield className="h-3 w-3" />} label="Armor" value={72} color="bg-emerald-500" />
                  </div>

                  {/* Progress */}
                  <div className="mt-5">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-bold text-emerald-300">{Math.floor(runProgress)}%</span>
                    </div>
                    <Progress value={runProgress} className="h-2.5" />
                  </div>

                  {/* Bonus counters */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2">
                      <span className="text-lg">🦘</span>
                      <div className="text-left">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-sky-300">Jumps</div>
                        <div className="text-base font-black text-foreground">{jumps}</div>
                      </div>
                      <span className="ml-auto text-[10px] text-sky-300/70">+10 pts each</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2">
                      <span className="text-lg">💀</span>
                      <div className="text-left">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-rose-300">Kills</div>
                        <div className="text-base font-black text-foreground">{kills}</div>
                      </div>
                      <span className="ml-auto text-[10px] text-rose-300/70">+25 pts each</span>
                    </div>
                  </div>

                  {/* Live event log */}
                  <div className="mt-5 min-h-[3.5rem] rounded-lg border border-border bg-background/50 p-3">
                    <motion.p
                      key={eventIdx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm italic text-muted-foreground"
                    >
                      {RUN_EVENTS[eventIdx]}
                    </motion.p>
                  </div>

                  <Button
                    onClick={abandonRun}
                    variant="outline"
                    className="mt-5 w-full border-rose-500/40 text-rose-300 hover:bg-rose-500/10"
                  >
                    Retreat
                  </Button>
                </motion.div>
              )}

              {/* REWARD */}
              {phase === "reward" && rewards && (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full gold-gradient"
                  >
                    <Trophy className="h-8 w-8 text-amber-950" />
                  </motion.div>
                  <h2 className="mt-3 text-2xl font-black text-amber-400 text-glow-amber">Mission Complete!</h2>
                  <p className="text-sm text-muted-foreground">{mission.name}</p>

                  {leveledUp?.leveledUp && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3"
                    >
                      <div className="flex items-center justify-center gap-2 text-sm font-bold text-emerald-300">
                        <Sparkles className="h-4 w-4" />
                        LEVEL UP! → Level {leveledUp.newLevel}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">Vitals restored · New abilities unlocked</p>
                    </motion.div>
                  )}

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <RewardChip icon={<Coins className="h-4 w-4 text-amber-400" />} label="Gold Earned" value={`+${rewards.gold}`} highlight />
                    <RewardChip icon={<Sparkles className="h-4 w-4 text-emerald-400" />} label="XP Earned" value={`+${rewards.xp}`} highlight />
                  </div>

                  {bonus && (bonus.bonusGold > 0 || bonus.bonusXp > 0) && (
                    <div className="mt-3 rounded-lg border border-sky-500/30 bg-sky-500/5 p-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                        <span>🎁</span> Bonus Points — Jumps & Kills
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center justify-between rounded-md bg-background/50 px-2 py-1">
                          <span className="text-muted-foreground">🦘 {jumps} jumps</span>
                          <span className="font-bold text-sky-300">+{jumps * 10} pts</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-background/50 px-2 py-1">
                          <span className="text-muted-foreground">💀 {kills} kills</span>
                          <span className="font-bold text-rose-300">+{kills * 25} pts</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-background/50 px-2 py-1">
                          <span className="text-muted-foreground">Bonus gold</span>
                          <span className="font-bold text-amber-300">+{bonus.bonusGold}</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-background/50 px-2 py-1">
                          <span className="text-muted-foreground">Bonus XP</span>
                          <span className="font-bold text-emerald-300">+{bonus.bonusXp}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button onClick={close} className="mt-5 w-full gap-2">
                    Claim Rewards <ChevronRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              )}

              {/* FAILED */}
              {phase === "failed" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15">
                    <Skull className="h-8 w-8 text-rose-400" />
                  </div>
                  <h2 className="mt-3 text-2xl font-black text-rose-400">Mission Failed</h2>
                  <p className="text-sm text-muted-foreground">The jungle claimed you this time. Regroup and try again.</p>
                  <Button onClick={close} variant="outline" className="mt-5 w-full">
                    Return to Camp
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RewardChip({ icon, label, value, highlight }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-2.5 rounded-lg border p-3",
      highlight ? "border-amber-500/40 bg-amber-500/10" : "border-border bg-background/50",
    )}>
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-background/60">{icon}</span>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-lg font-black text-foreground">{value}</div>
      </div>
    </div>
  );
}

function Vital({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/50 p-2">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="flex items-center gap-1">{icon}{label}</span>
        <span className="font-bold text-foreground">{value}</span>
      </div>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-background">
        <div className={cn("h-full", color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
