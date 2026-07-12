"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type BotType = "forager" | "hunter" | "miner" | "scout" | "warlord";

export interface DeployedBot {
  id: string;
  type: BotType;
  name: string;
  level: number;
  deployedAt: number; // epoch ms
  lastCollected: number; // epoch ms
  efficiency: number; // resources per minute multiplier
  autoRunMissions: boolean;
}

export interface OwnedItem {
  uid: string;
  id: string; // shop catalog id
  name: string;
  icon: string;
  rarity: string;
  type: string;
  upgradeLevel: number; // 0..5
}

export interface GameState {
  // Identity (immutable)
  username: string;
  avatar: string;
  rank: number;
  country: string;
  playtimeHours: number;
  joinedAt: string;

  // Progression
  level: number;
  xp: number;
  xpToNext: number;

  // Economy
  gold: number;
  gems: number;

  // Vitals
  health: number;
  stamina: number;
  energy: number;

  // Completed mission ids (this session/persisted)
  completedMissions: string[];
  activeRuns: string[]; // mission ids currently running

  // Shop owned items
  ownedItems: OwnedItem[];

  // Auto bots
  bots: DeployedBot[];
  botSlotsUsed: number;
  botSlotsTotal: number;

  // Stats
  missionsCompleted: number;
  enemiesDefeated: number;
  relicsFound: number;
  headshots: number;
  totalEarnedGold: number;
  totalJumps: number;
  totalKills: number;
  bonusPoints: number;

  // Actions
  addXp: (amount: number) => { leveledUp: boolean; newLevel: number };
  addGold: (amount: number) => void;
  addGems: (amount: number) => void;
  spendGold: (amount: number) => boolean;
  spendGems: (amount: number) => boolean;
  completeMission: (id: string, gold: number, xp: number) => { leveledUp: boolean; newLevel: number };
  recordRunStats: (jumps: number, kills: number) => { bonusGold: number; bonusXp: number };
  startRun: (id: string) => void;
  endRun: (id: string) => void;
  buyItem: (item: { id: string; name: string; icon: string; rarity: string; type: string }, cost: number, currency: "gold" | "gems") => boolean;
  upgradeItem: (uid: string, cost: number) => boolean;
  deployBot: (type: BotType, name: string, cost: number) => boolean;
  collectBot: (botId: string) => { gold: number; xp: number };
  upgradeBot: (botId: string, cost: number) => boolean;
  toggleBotMissions: (botId: string) => void;
  removeBot: (botId: string) => void;
  refillVitals: () => void;
  reset: () => void;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function xpForLevel(level: number) {
  // each level needs more xp
  return Math.round(2500 + level * 850 + level * level * 40);
}

const INITIAL_XP_TO_NEXT = xpForLevel(14);

const BOT_META: Record<BotType, { name: string; baseRate: number; icon: string }> = {
  forager: { name: "Forager Bot", baseRate: 8, icon: "🌿" },
  hunter: { name: "Hunter Bot", baseRate: 14, icon: "🐯" },
  miner: { name: "Miner Bot", baseRate: 18, icon: "⛏️" },
  scout: { name: "Scout Bot", baseRate: 10, icon: "🧭" },
  warlord: { name: "Warlord Bot", baseRate: 26, icon: "⚔️" },
};

export function getBotMeta(type: BotType) {
  return BOT_META[type];
}

export function botAccumulated(bot: DeployedBot): { gold: number; xp: number; minutes: number } {
  const now = Date.now();
  const minutes = Math.min(480, (now - bot.lastCollected) / 60000); // cap 8h
  const rate = BOT_META[bot.type].baseRate * (1 + (bot.level - 1) * 0.35) * bot.efficiency;
  const gold = Math.floor(rate * minutes);
  const xp = Math.floor(rate * 0.4 * minutes);
  return { gold, xp, minutes };
}

/* ------------------------------------------------------------------ */
/*  Store                                                              */
/* ------------------------------------------------------------------ */

const initialState = {
  username: "EthanPrime",
  avatar: "🧭",
  rank: 7,
  country: "USA",
  playtimeHours: 87.4,
  joinedAt: "2024-09-12",
  level: 14,
  xp: 7820,
  xpToNext: INITIAL_XP_TO_NEXT,
  gold: 18450,
  gems: 320,
  health: 92,
  stamina: 78,
  energy: 100,
  completedMissions: [] as string[],
  activeRuns: [] as string[],
  ownedItems: [] as OwnedItem[],
  bots: [] as DeployedBot[],
  botSlotsUsed: 0,
  botSlotsTotal: 3,
  missionsCompleted: 23,
  enemiesDefeated: 1847,
  relicsFound: 6,
  headshots: 342,
  totalEarnedGold: 18450,
  totalJumps: 0,
  totalKills: 0,
  bonusPoints: 0,
};

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addXp: (amount) => {
        let { xp, xpToNext, level } = get();
        xp += amount;
        let leveledUp = false;
        while (xp >= xpToNext) {
          xp -= xpToNext;
          level += 1;
          xpToNext = xpForLevel(level);
          leveledUp = true;
        }
        set({ xp, xpToNext, level, health: leveledUp ? 100 : get().health, stamina: leveledUp ? 100 : get().stamina });
        return { leveledUp, newLevel: level };
      },

      addGold: (amount) =>
        set((s) => ({ gold: s.gold + amount, totalEarnedGold: s.totalEarnedGold + Math.max(0, amount) })),

      addGems: (amount) => set((s) => ({ gems: s.gems + amount })),

      spendGold: (amount) => {
        if (get().gold < amount) return false;
        set((s) => ({ gold: s.gold - amount }));
        return true;
      },

      spendGems: (amount) => {
        if (get().gems < amount) return false;
        set((s) => ({ gems: s.gems - amount }));
        return true;
      },

      completeMission: (id, gold, xp) => {
        const state = get();
        if (state.completedMissions.includes(id)) {
          return { leveledUp: false, newLevel: state.level };
        }
        // award rewards
        let newGold = state.gold + gold;
        let { xp: curXp, xpToNext, level } = state;
        curXp += xp;
        let leveledUp = false;
        while (curXp >= xpToNext) {
          curXp -= xpToNext;
          level += 1;
          xpToNext = xpForLevel(level);
          leveledUp = true;
        }
        set({
          gold: newGold,
          totalEarnedGold: state.totalEarnedGold + gold,
          xp: curXp,
          xpToNext,
          level,
          health: leveledUp ? 100 : state.health,
          stamina: leveledUp ? 100 : state.stamina,
          energy: leveledUp ? 100 : state.energy,
          completedMissions: [...state.completedMissions, id],
          activeRuns: state.activeRuns.filter((m) => m !== id),
          missionsCompleted: state.missionsCompleted + 1,
          enemiesDefeated: state.enemiesDefeated + Math.floor(Math.random() * 12) + 3,
          relicsFound: state.relicsFound + (Math.random() > 0.7 ? 1 : 0),
          headshots: state.headshots + Math.floor(Math.random() * 8),
        });
        return { leveledUp, newLevel: level };
      },

      recordRunStats: (jumps, kills) => {
        // bonus points: +10 per jump, +25 per kill
        const bonusGold = jumps * 10 + kills * 25;
        const bonusXp = jumps * 5 + kills * 15;
        set((s) => ({
          totalJumps: s.totalJumps + jumps,
          totalKills: s.totalKills + kills,
          bonusPoints: s.bonusPoints + jumps * 10 + kills * 25,
          enemiesDefeated: s.enemiesDefeated + kills,
          gold: s.gold + bonusGold,
          totalEarnedGold: s.totalEarnedGold + bonusGold,
        }));
        get().addXp(bonusXp);
        return { bonusGold, bonusXp };
      },

      startRun: (id) =>
        set((s) => (s.activeRuns.includes(id) ? s : { activeRuns: [...s.activeRuns, id] })),

      endRun: (id) =>
        set((s) => ({ activeRuns: s.activeRuns.filter((m) => m !== id) })),

      buyItem: (item, cost, currency) => {
        const ok = currency === "gold" ? get().spendGold(cost) : get().spendGems(cost);
        if (!ok) return false;
        const owned: OwnedItem = {
          uid: `${item.id}-${Date.now()}`,
          id: item.id,
          name: item.name,
          icon: item.icon,
          rarity: item.rarity,
          type: item.type,
          upgradeLevel: 0,
        };
        set((s) => ({ ownedItems: [...s.ownedItems, owned] }));
        return true;
      },

      upgradeItem: (uid, cost) => {
        const state = get();
        const item = state.ownedItems.find((i) => i.uid === uid);
        if (!item || item.upgradeLevel >= 5) return false;
        if (!state.spendGold(cost)) return false;
        set((s) => ({
          ownedItems: s.ownedItems.map((i) =>
            i.uid === uid ? { ...i, upgradeLevel: i.upgradeLevel + 1 } : i,
          ),
        }));
        return true;
      },

      deployBot: (type, name, cost) => {
        const state = get();
        if (state.botSlotsUsed >= state.botSlotsTotal) return false;
        if (!state.spendGems(cost)) return false;
        const bot: DeployedBot = {
          id: `bot-${Date.now()}`,
          type,
          name,
          level: 1,
          deployedAt: Date.now(),
          lastCollected: Date.now(),
          efficiency: 1,
          autoRunMissions: false,
        };
        set((s) => ({ bots: [...s.bots, bot], botSlotsUsed: s.botSlotsUsed + 1 }));
        return true;
      },

      collectBot: (botId) => {
        const state = get();
        const bot = state.bots.find((b) => b.id === botId);
        if (!bot) return { gold: 0, xp: 0 };
        const { gold, xp } = botAccumulated(bot);
        if (gold <= 0 && xp <= 0) return { gold: 0, xp: 0 };
        // award
        set((s) => ({
          gold: s.gold + gold,
          totalEarnedGold: s.totalEarnedGold + gold,
          bots: s.bots.map((b) => (b.id === botId ? { ...b, lastCollected: Date.now() } : b)),
        }));
        get().addXp(xp);
        return { gold, xp };
      },

      upgradeBot: (botId, cost) => {
        const state = get();
        const bot = state.bots.find((b) => b.id === botId);
        if (!bot || bot.level >= 10) return false;
        if (!state.spendGold(cost)) return false;
        set((s) => ({
          bots: s.bots.map((b) =>
            b.id === botId
              ? { ...b, level: b.level + 1, efficiency: b.efficiency + 0.15 }
              : b,
          ),
        }));
        return true;
      },

      toggleBotMissions: (botId) =>
        set((s) => ({
          bots: s.bots.map((b) =>
            b.id === botId ? { ...b, autoRunMissions: !b.autoRunMissions } : b,
          ),
        })),

      removeBot: (botId) =>
        set((s) => ({
          bots: s.bots.filter((b) => b.id !== botId),
          botSlotsUsed: Math.max(0, s.botSlotsUsed - 1),
        })),

      refillVitals: () => set({ health: 100, stamina: 100, energy: 100 }),

      reset: () => set({ ...initialState, xpToNext: INITIAL_XP_TO_NEXT }),
    }),
    {
      name: "jungle-of-destiny-save",
      version: 1,
    },
  ),
);
