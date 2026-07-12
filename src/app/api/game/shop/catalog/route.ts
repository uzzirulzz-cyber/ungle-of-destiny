import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// POST /api/game/shop/catalog — returns the full shop catalog
export async function GET() {
  const catalog = SHOP_CATALOG;
  return NextResponse.json({ catalog });
}

export interface ShopItem {
  id: string;
  name: string;
  icon: string;
  type: "weapon" | "tool" | "skin" | "booster" | "material" | "bundle";
  rarity: string;
  cost: number;
  currency: "gold" | "gems";
  description: string;
  upgradeable: boolean;
  effect?: string;
}

export const SHOP_CATALOG: ShopItem[] = [
  // Weapons
  { id: "wpn_compound_bow", name: "Compound Bow", icon: "🏹", type: "weapon", rarity: "rare", cost: 3200, currency: "gold", description: "High-draw compound bow with silent release. +18% ranged damage.", upgradeable: true, effect: "+18% Ranged DMG" },
  { id: "wpn_assault_rifle", name: "Jungle Carbine", icon: "🔫", type: "weapon", rarity: "epic", cost: 45, currency: "gems", description: "Full-auto carbine tuned for wet environments. +25% fire rate.", upgradeable: true, effect: "+25% Fire Rate" },
  { id: "wpn_relic_blade", name: "Relic Blade", icon: "🗡️", type: "weapon", rarity: "legendary", cost: 12000, currency: "gold", description: "Ancient blade humming with power. +40% melee damage, life steal.", upgradeable: true, effect: "+40% Melee, 8% Lifesteal" },
  { id: "wpn_spear_aria", name: "Aria's Spear", icon: "🔱", type: "weapon", rarity: "epic", cost: 6800, currency: "gold", description: "Guardian-forged spear. +30% throw distance, bleed on hit.", upgradeable: true, effect: "+30% Throw, Bleed" },
  // Tools
  { id: "tool_grapple_mk2", name: "Grapple Hook Mk2", icon: "🪝", type: "tool", rarity: "epic", cost: 30, currency: "gems", description: "Extended-range grappling hook. Reach any ledge.", upgradeable: false, effect: "+Climb Range" },
  { id: "tool_nvg", name: "Night Vision Goggles", icon: "🥽", type: "tool", rarity: "epic", cost: 22, currency: "gems", description: "See clearly in the darkest jungle night.", upgradeable: false, effect: "Night Vision" },
  { id: "tool_relic_compass", name: "Relic Compass", icon: "🧭", type: "tool", rarity: "legendary", cost: 80, currency: "gems", description: "Points toward the nearest relic fragment.", upgradeable: false, effect: "Relic Detection" },
  // Skins
  { id: "skin_emerald_aria", name: "Emerald Aria Skin", icon: "✨", type: "skin", rarity: "legendary", cost: 60, currency: "gems", description: "Exclusive emerald armor skin for Aria.", upgradeable: false },
  { id: "skin_explorer_ethan", name: "Veteran Explorer Ethan", icon: "🧭", type: "skin", rarity: "epic", cost: 35, currency: "gems", description: "Battle-worn explorer outfit for Ethan.", upgradeable: false },
  { id: "skin_tiger_pelt", name: "Tiger Pelt Cloak", icon: "🐯", type: "skin", rarity: "rare", cost: 2400, currency: "gold", description: "Stealth-boosting cloak crafted from tiger hide.", upgradeable: false, effect: "+10% Stealth" },
  // Boosters
  { id: "boost_xp_2x", name: "2× XP Elixir (1h)", icon: "🧪", type: "booster", rarity: "rare", cost: 15, currency: "gems", description: "Double all XP gains for 1 hour.", upgradeable: false, effect: "2× XP · 1h" },
  { id: "boost_gold_2x", name: "2× Gold Elixir (1h)", icon: "💰", type: "booster", rarity: "rare", cost: 15, currency: "gems", description: "Double all gold gains for 1 hour.", upgradeable: false, effect: "2× Gold · 1h" },
  { id: "boost_stamina", name: "Endurance Tonic", icon: "⚡", type: "booster", rarity: "common", cost: 800, currency: "gold", description: "Instantly refills stamina and energy.", upgradeable: false, effect: "Refill Stamina" },
  // Materials
  { id: "mat_spirit_stone", name: "Spirit Stone", icon: "💎", type: "material", rarity: "legendary", cost: 5000, currency: "gold", description: "Rare crystal for crafting legendary gear.", upgradeable: false },
  { id: "mat_ancient_coin", name: "Ancient Coin x5", icon: "🪙", type: "material", rarity: "epic", cost: 3000, currency: "gold", description: "Currency of the lost civilization. Bundle of 5.", upgradeable: false },
];
