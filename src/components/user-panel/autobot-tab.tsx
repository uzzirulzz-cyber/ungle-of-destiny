"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Bot, Coins, Sparkles, Plus, ArrowUpCircle, Trash2, Play, Pause, Clock, Zap, Gem } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGame, getBotMeta, botAccumulated, BotType, DeployedBot } from "@/lib/game-store";
import { cn } from "@/lib/utils";

const BOT_TYPES: { type: BotType; cost: number; desc: string; rate: string }[] = [
  { type: "forager", cost: 20, desc: "Gathers herbs, vines, and basic materials. Low yield, steady.", rate: "8/min" },
  { type: "scout", cost: 25, desc: "Explores and maps. Finds relic fragments occasionally.", rate: "10/min" },
  { type: "hunter", cost: 40, desc: "Hunts beasts for pelts, meat, and combat XP.", rate: "14/min" },
  { type: "miner", cost: 50, desc: "Mines ancient coins and spirit stones. High yield.", rate: "18/min" },
  { type: "warlord", cost: 90, desc: "Auto-runs combat missions. Highest gold + XP yield.", rate: "26/min" },
];

export function AutoBotTab() {
  const bots = useGame((s) => s.bots);
  const botSlotsUsed = useGame((s) => s.botSlotsUsed);
  const botSlotsTotal = useGame((s) => s.botSlotsTotal);
  const gems = useGame((s) => s.gems);
  const deployBot = useGame((s) => s.deployBot);
  const collectBot = useGame((s) => s.collectBot);
  const upgradeBot = useGame((s) => s.upgradeBot);
  const toggleBotMissions = useGame((s) => s.toggleBotMissions);
  const removeBot = useGame((s) => s.removeBot);
  const gold = useGame((s) => s.gold);

  const [deployOpen, setDeployOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<BotType>("forager");
  const [botName, setBotName] = useState("");
  const [tick, setTick] = useState(0); // force re-render for live accumulation

  // live update every 2s
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 2000);
    return () => clearInterval(t);
  }, []);

  function handleDeploy() {
    const meta = getBotMeta(selectedType);
    const cost = BOT_TYPES.find((b) => b.type === selectedType)!.cost;
    fetch("/api/game/bot/deploy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ botType: selectedType, name: botName || meta.name }),
    })
      .then((r) => r.json())
      .then(() => {
        const ok = deployBot(selectedType, botName || meta.name, cost);
        if (ok) {
          toast.success(`${meta.name} deployed!`, { description: `Spent ${cost} gems. Now auto-operating.` });
          setDeployOpen(false);
          setBotName("");
        } else {
          if (botSlotsUsed >= botSlotsTotal) {
            toast.error("All bot slots full", { description: "Remove a bot or upgrade slots." });
          } else {
            toast.error("Not enough gems", { description: `Need ${cost} gems to deploy.` });
          }
        }
      });
  }

  function handleCollect(bot: DeployedBot) {
    const { gold: g, xp } = botAccumulated(bot);
    if (g <= 0 && xp <= 0) {
      toast("Nothing to collect yet", { description: "Wait a moment for resources to accumulate." });
      return;
    }
    fetch("/api/game/bot/collect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ botId: bot.id, gold: g, xp }),
    });
    const result = collectBot(bot.id);
    toast.success(`Collected from ${bot.name}!`, {
      description: `+${result.gold} gold · +${result.xp} XP`,
    });
  }

  function handleUpgrade(bot: DeployedBot) {
    fetch("/api/game/bot/upgrade", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ botId: bot.id, level: bot.level }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          const ok = upgradeBot(bot.id, data.cost);
          if (ok) {
            toast.success(`${bot.name} upgraded!`, { description: `→ Level ${bot.level + 1} · ${data.cost} gold` });
          } else {
            toast.error("Not enough gold", { description: `Need ${data.cost} gold.` });
          }
        }
      });
  }

  // total passive income estimate
  const totalPerMin = bots.reduce((sum, b) => {
    const meta = getBotMeta(b.type);
    return sum + meta.baseRate * (1 + (b.level - 1) * 0.35) * b.efficiency;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header card */}
      <Card className="overflow-hidden rounded-xl border-border bg-card/60 backdrop-blur-sm">
        <div className="relative bg-gradient-to-r from-emerald-900/40 via-card to-amber-900/20 p-5">
          <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_20%_120%,oklch(0.72_0.14_75/0.4),transparent_60%)]" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl emerald-gradient">
                <Bot className="h-6 w-6 text-emerald-950" />
              </span>
              <div>
                <h3 className="text-lg font-black">Auto-Operations Command</h3>
                <p className="text-xs text-muted-foreground">
                  Deploy autonomous bots to farm resources, hunt, and run missions — even while you're away.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Slots</div>
                <div className="text-lg font-black text-emerald-300">{botSlotsUsed}/{botSlotsTotal}</div>
              </div>
              <div className="text-center">
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Income</div>
                <div className="flex items-center gap-1 text-lg font-black text-amber-300">
                  <Coins className="h-4 w-4" />{Math.round(totalPerMin)}/min
                </div>
              </div>
              <Button onClick={() => setDeployOpen(true)} disabled={botSlotsUsed >= botSlotsTotal} className="gap-1.5 gold-gradient text-amber-950 hover:opacity-90">
                <Plus className="h-4 w-4" /> Deploy Bot
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Bots grid */}
      {bots.length === 0 ? (
        <Card className="rounded-xl border-dashed border-border bg-card/40 p-12 text-center">
          <Bot className="mx-auto h-10 w-10 text-muted-foreground" />
          <h3 className="mt-3 text-lg font-bold">No bots deployed</h3>
          <p className="mt-1 text-sm text-muted-foreground">Deploy your first bot to start earning passive income.</p>
          <Button onClick={() => setDeployOpen(true)} className="mt-4 gap-1.5 gold-gradient text-amber-950 hover:opacity-90">
            <Plus className="h-4 w-4" /> Deploy Your First Bot
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bots.map((bot) => {
            const meta = getBotMeta(bot.type);
            const { gold: g, xp, minutes } = botAccumulated(bot);
            const capPct = (minutes / 480) * 100;
            return (
              <motion.div
                key={bot.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                data-tick={tick}
              >
                <Card className="overflow-hidden rounded-xl border-border bg-card/60 backdrop-blur-sm">
                  <div className="flex items-start gap-3 p-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-3xl">
                      {meta.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-sm font-bold">{bot.name}</h3>
                        <Badge variant="outline" className="text-[10px]">Lv {bot.level}</Badge>
                      </div>
                      <p className="text-xs capitalize text-muted-foreground">{bot.type} Bot · Efficiency {Math.round(bot.efficiency * 100)}%</p>
                      <div className="mt-2 flex items-center gap-3 text-xs">
                        <span className="flex items-center gap-1 text-amber-300">
                          <Coins className="h-3 w-3" /> {g.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1 text-emerald-300">
                          <Sparkles className="h-3 w-3" /> {xp.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-3 w-3" /> {Math.floor(minutes)}m
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* accumulation capacity */}
                  <div className="px-4">
                    <div className="mb-1 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>Storage (caps at 8h)</span>
                      <span>{Math.floor(capPct)}%</span>
                    </div>
                    <Progress value={capPct} className="h-1.5" />
                  </div>

                  <div className="flex items-center gap-2 p-4">
                    <Button
                      size="sm"
                      onClick={() => handleCollect(bot)}
                      disabled={g <= 0 && xp <= 0}
                      className="flex-1 gap-1.5 gold-gradient text-amber-950 hover:opacity-90"
                    >
                      <Coins className="h-3.5 w-3.5" /> Collect
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpgrade(bot)}
                      disabled={bot.level >= 10}
                      className="gap-1.5"
                    >
                      <ArrowUpCircle className="h-3.5 w-3.5" />
                      {bot.level >= 10 ? "MAX" : "Upgrade"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleBotMissions(bot.id)}
                      className={cn("gap-1.5", bot.autoRunMissions && "border-emerald-500/40 text-emerald-300")}
                      title="Toggle auto-mission running"
                    >
                      {bot.autoRunMissions ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => { removeBot(bot.id); toast(`${bot.name} decommissioned`); }}
                      className="border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  {bot.autoRunMissions && (
                    <div className="border-t border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-[10px] font-semibold text-emerald-300">
                      <Zap className="mr-1 inline h-3 w-3" /> AUTO-MISSION MODE ACTIVE — running nearby missions autonomously
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Deploy dialog */}
      <Dialog open={deployOpen} onOpenChange={setDeployOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-emerald-400" /> Deploy a New Bot
            </DialogTitle>
            <DialogDescription>Choose a bot type. Each costs gems to deploy and occupies one slot.</DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            {BOT_TYPES.map((b) => {
              const meta = getBotMeta(b.type);
              const selected = selectedType === b.type;
              const affordable = gems >= b.cost;
              return (
                <button
                  key={b.type}
                  onClick={() => setSelectedType(b.type)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors",
                    selected ? "border-emerald-500/50 bg-emerald-500/10" : "border-border hover:border-emerald-500/30",
                    !affordable && "opacity-50",
                  )}
                >
                  <span className="text-2xl">{meta.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold capitalize">{b.type}</span>
                      <Badge variant="outline" className="text-[10px]">{b.rate}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{b.desc}</p>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-black text-emerald-300">
                    <Gem className="h-3.5 w-3.5" /> {b.cost}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="botname" className="text-xs">Bot Name (optional)</Label>
            <Input id="botname" value={botName} onChange={(e) => setBotName(e.target.value)} placeholder={getBotMeta(selectedType).name} maxLength={24} />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDeployOpen(false)}>Cancel</Button>
            <Button
              onClick={handleDeploy}
              disabled={gems < BOT_TYPES.find((b) => b.type === selectedType)!.cost}
              className="gap-1.5 gold-gradient text-amber-950 hover:opacity-90"
            >
              <Gem className="h-4 w-4" />
              Deploy for {BOT_TYPES.find((b) => b.type === selectedType)!.cost} Gems
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
