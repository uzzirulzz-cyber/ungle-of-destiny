import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// GET /api/game/shop/catalog — returns the full shop catalog
export async function GET() {
  return NextResponse.json({ catalog: SHOP_CATALOG });
}

export interface ShopItem {
  id: string;
  name: string;
  icon: string;
  type: "weapon" | "tool" | "skin" | "costume" | "swimwear" | "lingerie" | "gadget" | "eatable" | "drink" | "booster" | "material";
  rarity: string;
  cost: number;
  currency: "gold" | "gems";
  description: string;
  upgradeable: boolean;
  effect?: string;
  fixed?: boolean; // fixed price (no haggling)
  vice?: boolean; // Badshah's Bar item (beer / weed / vodka)
}

export const SHOP_CATALOG: ShopItem[] = [
  /* ---------------- WEAPONS ---------------- */
  { id: "wpn_compound_bow", name: "Compound Bow", icon: "🏹", type: "weapon", rarity: "rare", cost: 3200, currency: "gold", description: "High-draw compound bow with silent release. +18% ranged damage.", upgradeable: true, effect: "+18% Ranged DMG", fixed: true },
  { id: "wpn_assault_rifle", name: "Jungle Carbine", icon: "🔫", type: "weapon", rarity: "epic", cost: 45, currency: "gems", description: "Full-auto carbine tuned for wet environments. +25% fire rate.", upgradeable: true, effect: "+25% Fire Rate", fixed: true },
  { id: "wpn_relic_blade", name: "Relic Blade", icon: "🗡️", type: "weapon", rarity: "legendary", cost: 12000, currency: "gold", description: "Ancient blade humming with power. +40% melee damage, life steal.", upgradeable: true, effect: "+40% Melee, 8% Lifesteal", fixed: true },
  { id: "wpn_spear_aria", name: "Aria's Spear", icon: "🔱", type: "weapon", rarity: "epic", cost: 6800, currency: "gold", description: "Guardian-forged spear. +30% throw distance, bleed on hit.", upgradeable: true, effect: "+30% Throw, Bleed", fixed: true },
  { id: "wpn_k2_yellow", name: "K2 Yellow Rifle", icon: "🔫", type: "weapon", rarity: "legendary", cost: 95, currency: "gems", description: "Badshah's signature golden K2 rifle. Explosive rounds, +50% damage.", upgradeable: true, effect: "+50% DMG, Explosive", fixed: true },
  { id: "wpn_daku_revolver", name: "Daku's Revolver", icon: "🔫", type: "weapon", rarity: "epic", cost: 5400, currency: "gold", description: "Looted vintage revolver. High crit chance, intimidating roar.", upgradeable: true, effect: "+35% Crit", fixed: true },
  { id: "wpn_mowgli_staff", name: "Mowgli's Staff", icon: "🪵", type: "weapon", rarity: "rare", cost: 2800, currency: "gold", description: "Carved jungle staff. +20% knockback, summons wolf spirit.", upgradeable: true, effect: "+20% Knockback", fixed: true },
  { id: "wpn_rani_daggers", name: "Rani's Twin Daggers", icon: "🗡️", type: "weapon", rarity: "epic", cost: 7200, currency: "gold", description: "Dancer's curved daggers. +30% attack speed, bleed combo.", upgradeable: true, effect: "+30% Atk Speed", fixed: true },
  { id: "wpn_badshah_sultan", name: "Badshah Sultan Scimitar", icon: "⚔️", type: "weapon", rarity: "legendary", cost: 150, currency: "gems", description: "The Sultan's jewel-encrusted scimitar. Royal decree made steel. +55% melee damage, +20% intimidation, executes foes below 20% HP.", upgradeable: true, effect: "+55% Melee, Execute <20% HP", fixed: true, vice: true },
  { id: "wpn_sultan_pistol", name: "Sultan's Golden Pistol", icon: "🔫", type: "weapon", rarity: "epic", cost: 85, currency: "gems", description: "Badshah's engraved golden sidearm. One shot, one decree. +40% crit, +15% intimidation.", upgradeable: true, effect: "+40% Crit, Intimidate", fixed: true, vice: true },

  /* ---------------- GADGETS ---------------- */
  { id: "gad_grapple_mk2", name: "Grapple Hook Mk2", icon: "🪝", type: "gadget", rarity: "epic", cost: 30, currency: "gems", description: "Extended-range grappling hook. Reach any ledge.", upgradeable: false, effect: "+Climb Range", fixed: true },
  { id: "gad_nvg", name: "Night Vision Goggles", icon: "🥽", type: "gadget", rarity: "epic", cost: 22, currency: "gems", description: "See clearly in the darkest jungle night.", upgradeable: false, effect: "Night Vision", fixed: true },
  { id: "gad_relic_compass", name: "Relic Compass", icon: "🧭", type: "gadget", rarity: "legendary", cost: 80, currency: "gems", description: "Points toward the nearest relic fragment.", upgradeable: false, effect: "Relic Detection", fixed: true },
  { id: "gad_drone", name: "Scout Drone", icon: "🚁", type: "gadget", rarity: "epic", cost: 40, currency: "gems", description: "Deployable recon drone. Reveals enemies in 200m radius.", upgradeable: false, effect: "Recon 200m", fixed: true },
  { id: "gad_c4", name: "C4 Charge", icon: "🧨", type: "gadget", rarity: "rare", cost: 1500, currency: "gold", description: "Remote-detonated explosive. Breach walls & clear camps.", upgradeable: false, effect: "Breach + Blast", fixed: true },
  { id: "gad_trap", name: "Snare Trap", icon: "🪤", type: "gadget", rarity: "common", cost: 600, currency: "gold", description: "Concealed snare. Immobilizes beasts and patrols.", upgradeable: false, effect: "Immobilize 8s", fixed: true },
  { id: "gad_radio", name: "Field Radio", icon: "📻", type: "gadget", rarity: "rare", cost: 1800, currency: "gold", description: "Call in supply drops and airstrikes from base camp.", upgradeable: false, effect: "Airstrike", fixed: true },

  /* ---------------- COSTUMES / CLOTHING ---------------- */
  { id: "cos_emerald_aria", name: "Emerald Aria Armor", icon: "✨", type: "costume", rarity: "legendary", cost: 60, currency: "gems", description: "Exclusive emerald armor costume for Aria. +15% defense.", upgradeable: false, effect: "+15% DEF", fixed: true },
  { id: "cos_veteran_ethan", name: "Veteran Explorer Outfit", icon: "🧭", type: "costume", rarity: "epic", cost: 35, currency: "gems", description: "Battle-worn explorer outfit for Ethan. +10% stamina.", upgradeable: false, effect: "+10% Stamina", fixed: true },
  { id: "cos_tiger_pelt", name: "Tiger Pelt Cloak", icon: "🐯", type: "costume", rarity: "rare", cost: 2400, currency: "gold", description: "Stealth-boosting cloak crafted from tiger hide.", upgradeable: false, effect: "+10% Stealth", fixed: true },
  { id: "cos_tribal_rani", name: "Rani's Festival Silks", icon: "💃", type: "costume", rarity: "epic", cost: 42, currency: "gems", description: "Flowing emerald-and-gold silks of the jungle dancer. +12% charm.", upgradeable: false, effect: "+12% Charm", fixed: true },
  { id: "cos_badshah_robes", name: "Badshah's Royal Robes", icon: "👑", type: "costume", rarity: "legendary", cost: 120, currency: "gems", description: "The king's ceremonial robes. Intimidates lesser enemies.", upgradeable: false, effect: "Intimidate Foes", fixed: true },
  { id: "cos_mowgli_loincloth", name: "Mowgli's Woven Gear", icon: "🍃", type: "costume", rarity: "rare", cost: 28, currency: "gems", description: "Light woven jungle gear. +15% movement speed.", upgradeable: false, effect: "+15% Move Speed", fixed: true },

  /* ---------------- SWIMWEAR / RIVER WEAR ---------------- */
  { id: "swm_jungle_bikini", name: "Jungle River Bikini", icon: "👙", type: "swimwear", rarity: "rare", cost: 1800, currency: "gold", description: "Practical river swimwear for waterfall climbs. +20% swim speed.", upgradeable: false, effect: "+20% Swim", fixed: true },
  { id: "swm_emerald_swimsuit", name: "Emerald One-Piece", icon: "🩱", type: "swimwear", rarity: "epic", cost: 38, currency: "gems", description: "Sleek emerald swimsuit. +15% stamina in water.", upgradeable: false, effect: "+15% Aqua Stamina", fixed: true },
  { id: "swm_trunks_ethan", name: "Explorer Swim Trunks", icon: "🩲", type: "swimwear", rarity: "common", cost: 900, currency: "gold", description: "Quick-dry trunks for river crossings. +10% swim speed.", upgradeable: false, effect: "+10% Swim", fixed: true },
  { id: "swm_tribal_loincloth", name: "Tribal Loincloth", icon: "🌿", type: "swimwear", rarity: "common", cost: 700, currency: "gold", description: "Traditional tribal river wear. Lightweight and agile.", upgradeable: false, effect: "+8% Agility", fixed: true },

  /* ---------------- LINGERIE (luxury under-armor) ---------------- */
  { id: "lig_silk_rose", name: "Rose Silk Lingerie", icon: "🌹", type: "lingerie", rarity: "rare", cost: 2200, currency: "gold", description: "Luxurious rose-petal silk under-armor. +8% charm, +5% stamina regen.", upgradeable: false, effect: "+8% Charm, +Stamina", fixed: true },
  { id: "lig_emerald_lace", name: "Emerald Lace Set", icon: "💚", type: "lingerie", rarity: "epic", cost: 44, currency: "gems", description: "Hand-woven emerald lace. Worn by jungle priestesses. +12% charm, +6% evasion.", upgradeable: false, effect: "+12% Charm, +Evasion", fixed: true },
  { id: "lig_gold_ornament", name: "Golden Ornament Set", icon: "✨", type: "lingerie", rarity: "legendary", cost: 110, currency: "gems", description: "Badshah's royal gift — golden ceremonial lingerie. +20% charm, intimidates foes.", upgradeable: false, effect: "+20% Charm, Intimidate", fixed: true },
  { id: "lig_velvet_noir", name: "Velvet Noir Teddy", icon: "🖤", type: "lingerie", rarity: "epic", cost: 36, currency: "gems", description: "Midnight velvet teddy. +10% stealth at night, +8% charm.", upgradeable: false, effect: "+Stealth, +Charm", fixed: true },
  { id: "lig_tribal_bead", name: "Tribal Bead Set", icon: "📿", type: "lingerie", rarity: "rare", cost: 1600, currency: "gold", description: "Hand-strung jungle beads. Lightweight ritual wear. +10% move speed, +5% charm.", upgradeable: false, effect: "+Move Speed, +Charm", fixed: true },

  /* ---------------- EATABLES & DRINKS ---------------- */
  { id: "eat_jungle_beer", name: "Jungle Brew Beer", icon: "🍺", type: "drink", rarity: "common", cost: 120, currency: "gold", description: "Locally brewed jungle beer. Restores 30 HP, +5% courage.", upgradeable: false, effect: "+30 HP, +Courage", fixed: true, vice: true },
  { id: "eat_honey_mead", name: "Royal Honey Mead", icon: "🍯", type: "drink", rarity: "rare", cost: 450, currency: "gold", description: "Badshah's favored mead. Restores 60 HP, +10% damage for 5 min.", upgradeable: false, effect: "+60 HP, +10% DMG", fixed: true },
  { id: "eat_roast_meat", name: "Tiger Roast", icon: "🍖", type: "eatable", rarity: "common", cost: 200, currency: "gold", description: "Hearty roasted meat. Restores 50 HP over 10 seconds.", upgradeable: false, effect: "+50 HP Regen", fixed: true },
  { id: "eat_jungle_fruit", name: "Wild Mango", icon: "🥭", type: "eatable", rarity: "common", cost: 80, currency: "gold", description: "Sweet jungle mango. Restores 20 HP instantly.", upgradeable: false, effect: "+20 HP", fixed: true },
  { id: "eat_energy_bar", name: "Explorer's Ration", icon: "🍫", type: "eatable", rarity: "common", cost: 150, currency: "gold", description: "Dense ration bar. Restores 40 stamina.", upgradeable: false, effect: "+40 Stamina", fixed: true },
  { id: "eat_spicy_curry", name: "Badshah's Curry", icon: "🍛", type: "eatable", rarity: "rare", cost: 380, currency: "gold", description: "Fiery royal curry. +15% damage, +10% stamina for 10 min.", upgradeable: false, effect: "+15% DMG, +Stamina", fixed: true },
  { id: "eat_mana_tea", name: "Shaman's Tea", icon: "🍵", type: "drink", rarity: "rare", cost: 320, currency: "gold", description: "Mystical herbal tea. Restores 50 energy, +5% XP for 10 min.", upgradeable: false, effect: "+50 Energy, +5% XP", fixed: true },
  { id: "eat_cooled_beer", name: "Iced Jungle Lager", icon: "🍻", type: "drink", rarity: "common", cost: 180, currency: "gold", description: "Ice-cold lager. Restores 40 HP, cures fear effects.", upgradeable: false, effect: "+40 HP, Cure Fear", fixed: true, vice: true },
  { id: "eat_sultan_vodka", name: "Sultan's Vodka", icon: "🥃", type: "drink", rarity: "rare", cost: 520, currency: "gold", description: "Crystal-clear royal vodka distilled in Badshah's palace. Restores 70 HP, +15% damage resistance for 5 min, cures fear.", upgradeable: false, effect: "+70 HP, +15% Resist, Cure Fear", fixed: true, vice: true },
  { id: "eat_vodka_shot", name: "Vodka Shot x3", icon: "🍶", type: "drink", rarity: "common", cost: 240, currency: "gold", description: "Three fiery vodka shots. +20% courage, -5% accuracy, restores 35 HP each.", upgradeable: false, effect: "+Courage, -Accuracy", fixed: true, vice: true },
  { id: "eat_jungle_weed", name: "Jungle Sage Weed", icon: "🌿", type: "eatable", rarity: "rare", cost: 420, currency: "gold", description: "Mystical jungle herb. Slows time perception, +25% XP gain, +10% evasion for 10 min. Restores 30 energy.", upgradeable: false, effect: "+25% XP, +Evasion, Slow-Time", fixed: true, vice: true },
  { id: "eat_royal_weed", name: "Royal Sultan Kush", icon: "🍃", type: "eatable", rarity: "epic", cost: 28, currency: "gems", description: "Badshah's private reserve. +40% XP gain, +15% evasion, full stamina refill, cures all fear. 15 min duration.", upgradeable: false, effect: "+40% XP, +Evasion, Refill", fixed: true, vice: true },
  { id: "eat_beer_keg", name: "Jungle Beer Keg", icon: "🛢️", type: "drink", rarity: "epic", cost: 35, currency: "gems", description: "A whole keg of jungle brew for the camp. Party buff: all allies +10% damage, +50 HP, +Courage for 20 min.", upgradeable: false, effect: "Party +10% DMG, +50 HP", fixed: true, vice: true },
  { id: "eat_sultan_whisky", name: "Sultan's Royal Whisky", icon: "🥃", type: "drink", rarity: "epic", cost: 32, currency: "gems", description: "Aged 12 years in Badshah's cellar. +80 HP, +20% damage for 8 min, cures all fear. The king's chosen drink.", upgradeable: false, effect: "+80 HP, +20% DMG, Cure Fear", fixed: true, vice: true },
  { id: "eat_weed_brownie", name: "Jungle Weed Brownie", icon: "🟫", type: "eatable", rarity: "rare", cost: 360, currency: "gold", description: "Baked with jungle sage. +30% XP for 12 min, +8% evasion, slow-time perception. Tastes like victory.", upgradeable: false, effect: "+30% XP, +Evasion", fixed: true, vice: true },
  { id: "eat_vodka_flask", name: "Sultan's Vodka Flask", icon: "🍾", type: "drink", rarity: "rare", cost: 480, currency: "gold", description: "Pocket flask of palace vodka. +50 HP, +12% courage, -3% accuracy. Refills 3 times.", upgradeable: false, effect: "+50 HP, +Courage", fixed: true, vice: true },

  /* ---------------- BOOSTERS ---------------- */
  { id: "boost_xp_2x", name: "2× XP Elixir (1h)", icon: "🧪", type: "booster", rarity: "rare", cost: 15, currency: "gems", description: "Double all XP gains for 1 hour.", upgradeable: false, effect: "2× XP · 1h", fixed: true },
  { id: "boost_gold_2x", name: "2× Gold Elixir (1h)", icon: "💰", type: "booster", rarity: "rare", cost: 15, currency: "gems", description: "Double all gold gains for 1 hour.", upgradeable: false, effect: "2× Gold · 1h", fixed: true },
  { id: "boost_stamina", name: "Endurance Tonic", icon: "⚡", type: "booster", rarity: "common", cost: 800, currency: "gold", description: "Instantly refills stamina and energy.", upgradeable: false, effect: "Refill Stamina", fixed: true },

  /* ---------------- MATERIALS ---------------- */
  { id: "mat_spirit_stone", name: "Spirit Stone", icon: "💎", type: "material", rarity: "legendary", cost: 5000, currency: "gold", description: "Rare crystal for crafting legendary gear.", upgradeable: false, fixed: true },
  { id: "mat_ancient_coin", name: "Ancient Coin x5", icon: "🪙", type: "material", rarity: "epic", cost: 3000, currency: "gold", description: "Currency of the lost civilization. Bundle of 5.", upgradeable: false, fixed: true },
];
