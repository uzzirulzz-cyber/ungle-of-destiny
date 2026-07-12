// Jungle of Destiny - Database seed script
import { db } from "../src/lib/db";

const AVATARS = ["🧭", "🏹", "🗡️", "🛡️", "🐯", "🐊", "🐍", "🗿", "💎", "🌿", "🔥", "⚔️", "🎯", "🦅", "🌊"];
const COUNTRIES = ["USA", "Brazil", "Japan", "Germany", "UK", "India", "Canada", "Australia", "France", "Mexico", "South Korea", "Indonesia"];
const USERNAMES = [
  "JungleHunter", "AriaBlade", "RelicSeeker", "TempleRunner", "CanopyQueen", "VineWalker",
  "EthanPrime", "StoneGuardian", "EmeraldArrow", "TigerEye", "MysticShaman", "CliffClimber",
  "NightStalker", "FrostWolf", "SunWarrior", "ShadowBlade", "GoldenRelic", "WildSpirit",
  "StormBringer", "AncientSage", "CrimsonFang", "IronHeart", "SilentArrow", "JungleKing",
  "MoonHunter", "FireDancer", "ThunderClaw", "RiverSnake", "BoneCrusher", "SkyWatcher",
  "AshenOne", "BronzeFist", "CrystalMind", "DuskRaider", "EarthShaker", "FalconEye"
];

const MISSIONS = [
  { name: "The Crash Site", description: "Investigate the wreckage and secure survival supplies before nightfall.", type: "story", difficulty: "easy", status: "completed", progress: 100, recommendedLevel: 1, rewardCurrency: 250, rewardXp: 500, location: "Crash Site" },
  { name: "Meeting the Guardian", description: "Gain the trust of Aria, the jungle guardian, and prove your worth.", type: "story", difficulty: "normal", status: "completed", progress: 100, recommendedLevel: 3, rewardCurrency: 500, rewardXp: 800, location: "Guardian Camp" },
  { name: "Temple of Whispers", description: "Navigate the ancient temple and recover the first relic fragment.", type: "story", difficulty: "hard", status: "active", progress: 65, recommendedLevel: 6, rewardCurrency: 1200, rewardXp: 1500, location: "Temple of Whispers" },
  { name: "The Mercenary Camp", description: "Infiltrate the enemy camp and sabotage their communications.", type: "side", difficulty: "hard", status: "active", progress: 30, recommendedLevel: 8, rewardCurrency: 900, rewardXp: 1100, location: "Mercenary Ridge" },
  { name: "Serpent's Wrath", description: "Defeat the giant serpent guarding the underground river.", type: "boss", difficulty: "extreme", status: "active", progress: 10, recommendedLevel: 12, rewardCurrency: 2500, rewardXp: 3000, location: "Underground River" },
  { name: "Daily: Jungle Hunt", description: "Hunt 15 wild beasts terrorizing the nearby village.", type: "daily", difficulty: "normal", status: "active", progress: 80, recommendedLevel: 5, rewardCurrency: 300, rewardXp: 400, location: "Wildlands" },
  { name: "Heart of the Jungle", description: "Reach the sacred waterfall and meditate to unlock ancient knowledge.", type: "story", difficulty: "normal", status: "locked", progress: 0, recommendedLevel: 10, rewardCurrency: 800, rewardXp: 1000, location: "Sacred Falls" },
  { name: "Stone Awakening", description: "Confront the awakened Stone Guardian in the lost city.", type: "boss", difficulty: "extreme", status: "locked", progress: 0, recommendedLevel: 15, rewardCurrency: 3000, rewardXp: 4000, location: "Lost City" },
  { name: "Daily: Relic Fragments", description: "Collect 5 relic fragments scattered across the jungle.", type: "daily", difficulty: "easy", status: "active", progress: 40, recommendedLevel: 4, rewardCurrency: 250, rewardXp: 350, location: "Jungle Ruins" },
  { name: "The Final Gate", description: "Stop the corporation from seizing the relic's power.", type: "story", difficulty: "extreme", status: "locked", progress: 0, recommendedLevel: 20, rewardCurrency: 5000, rewardXp: 8000, location: "The Final Gate" },
];

const INVENTORY = [
  { name: "Explorer's Rifle", type: "weapon", rarity: "rare", quantity: 1, icon: "🔫", description: "Reliable bolt-action rifle with scope.", value: 1200, equipped: true },
  { name: "Tribal Bow", type: "weapon", rarity: "epic", quantity: 1, icon: "🏹", description: "Carved bow gifted by Aria. Silent and deadly.", value: 2500, equipped: false },
  { name: "Combat Pistol", type: "weapon", rarity: "common", quantity: 1, icon: "🔫", description: "Standard sidearm for close encounters.", value: 400, equipped: true },
  { name: "Health Tonic", type: "consumable", rarity: "common", quantity: 12, icon: "🧪", description: "Restores 50 HP over 5 seconds.", value: 50, equipped: false },
  { name: "Jungle Map", type: "tool", rarity: "rare", quantity: 1, icon: "🗺️", description: "Reveals unexplored regions of the jungle.", value: 800, equipped: true },
  { name: "Grappling Hook", type: "tool", rarity: "epic", quantity: 1, icon: "🪝", description: "Essential for climbing waterfalls and cliffs.", value: 1800, equipped: true },
  { name: "Spirit Stone", type: "material", rarity: "legendary", quantity: 3, icon: "💎", description: "Rare crystal used in crafting legendary gear.", value: 5000, equipped: false },
  { name: "Vine Rope", type: "material", rarity: "common", quantity: 24, icon: "🪢", description: "Sturdy rope harvested from jungle vines.", value: 20, equipped: false },
  { name: "Tiger Pelt", type: "material", rarity: "rare", quantity: 5, icon: "🐯", description: "Durable hide for crafting armor.", value: 350, equipped: false },
  { name: "Ancient Coin", type: "material", rarity: "epic", quantity: 8, icon: "🪙", description: "Currency of the lost civilization.", value: 600, equipped: false },
  { name: "Healing Herbs", type: "material", rarity: "common", quantity: 18, icon: "🌿", description: "Medicinal herbs for brewing tonics.", value: 15, equipped: false },
  { name: "Night Vision Goggles", type: "tool", rarity: "epic", quantity: 1, icon: "🥽", description: "See clearly in the darkest jungle night.", value: 2200, equipped: false },
  { name: "Emerald Skin: Aria", type: "skin", rarity: "legendary", quantity: 1, icon: "✨", description: "Exclusive emerald armor skin for Aria.", value: 3500, equipped: false },
  { name: "Relic Compass", type: "tool", rarity: "legendary", quantity: 1, icon: "🧭", description: "Points toward the nearest relic fragment.", value: 8000, equipped: true },
];

const ACHIEVEMENTS = [
  { name: "First Steps", description: "Complete the prologue.", category: "combat", rarity: "common", unlocked: true, progress: 1, total: 1, xpReward: 100, unlockedAt: new Date(Date.now() - 86400000 * 10) },
  { name: "Jungle Survivor", description: "Survive 24 in-game hours without dying.", category: "exploration", rarity: "rare", unlocked: true, progress: 1, total: 1, xpReward: 300, unlockedAt: new Date(Date.now() - 86400000 * 7) },
  { name: "Relic Collector", description: "Collect all 10 relic fragments.", category: "collection", rarity: "epic", unlocked: false, progress: 6, total: 10, xpReward: 1500 },
  { name: "Master Marksman", description: "Land 500 headshots.", category: "combat", rarity: "rare", unlocked: false, progress: 342, total: 500, xpReward: 800 },
  { name: "Temple Raider", description: "Discover all hidden temples.", category: "exploration", rarity: "epic", unlocked: false, progress: 4, total: 8, xpReward: 1200 },
  { name: "Serpent Slayer", description: "Defeat the giant serpent boss.", category: "combat", rarity: "legendary", unlocked: false, progress: 0, total: 1, xpReward: 3000 },
  { name: "Social Butterfly", description: "Add 10 friends to your network.", category: "social", rarity: "common", unlocked: true, progress: 10, total: 10, xpReward: 200, unlockedAt: new Date(Date.now() - 86400000 * 3) },
  { name: "Craftsman", description: "Craft 50 items.", category: "collection", rarity: "rare", unlocked: false, progress: 31, total: 50, xpReward: 600 },
  { name: "Untouchable", description: "Complete a boss fight without taking damage.", category: "combat", rarity: "legendary", unlocked: false, progress: 0, total: 1, xpReward: 2500 },
  { name: "Cartographer", description: "Reveal the entire jungle map.", category: "exploration", rarity: "epic", unlocked: false, progress: 72, total: 100, xpReward: 1800 },
  { name: "Heart of the Jungle", description: "Reach max trust level with Aria.", category: "social", rarity: "legendary", unlocked: false, progress: 7, total: 10, xpReward: 2200 },
  { name: "Speedrunner", description: "Complete the main story in under 20 hours.", category: "exploration", rarity: "legendary", unlocked: false, progress: 0, total: 1, xpReward: 2000 },
];

const CHAT_MESSAGES = [
  { playerName: "RelicSeeker", avatar: "💎", message: "Anyone found the third temple yet? Been searching for hours!", channel: "global" },
  { playerName: "AriaBlade", avatar: "🏹", message: "It's behind the waterfall near the guardian camp. Look for the mossy symbol.", channel: "global" },
  { playerName: "TempleRunner", avatar: "🗿", message: "The serpent boss is brutal. Bring至少 10 health tonics.", channel: "global" },
  { playerName: "CanopyQueen", avatar: "🌿", message: "Just crafted the Emerald Bow. Hits like a truck!", channel: "trade" },
  { playerName: "EthanPrime", avatar: "🧭", message: "LF1M for the mercenary camp infiltration. Hard difficulty.", channel: "global" },
  { playerName: "StoneGuardian", avatar: "🗿", message: "GG to everyone in the raid tonight. That was intense!", channel: "team" },
  { playerName: "NightStalker", avatar: "🔥", message: "Selling 5 Spirit Stones, 4500g each. PM me.", channel: "trade" },
  { playerName: "TigerEye", avatar: "🐯", message: "New event starts tomorrow! Don't forget daily login.", channel: "global" },
];

const ANNOUNCEMENTS = [
  { title: "Serpent's Wrath Update Now Live", content: "The Underground River region is now open! Face the giant serpent boss and earn exclusive legendary rewards. Patch 2.4 brings new weapons, skins, and bug fixes.", type: "event", status: "active" },
  { title: "Scheduled Maintenance - Server Optimization", content: "Servers will undergo maintenance on Sunday 02:00-04:00 UTC to improve performance and stability. Thank you for your patience.", type: "maintenance", status: "active" },
  { title: "Weekend Double XP Event", content: "From Friday to Sunday, all missions grant double XP. Level up faster and unlock new abilities!", type: "event", status: "active" },
  { title: "New Co-op Mode: Temple of Trials", content: "Team up with up to 3 friends to tackle procedurally generated temple challenges. Now available in multiplayer.", type: "global", status: "active" },
  { title: "Patch 2.3.1 Hotfix", content: "Fixed a crash when crafting legendary items. Improved AI pathfinding for jungle beasts. Balanced mercenary enemy difficulty.", type: "global", status: "active" },
];

const RECIPES = [
  { name: "Health Tonic", output: "Health Tonic x3", outputIcon: "🧪", category: "consumable", ingredients: JSON.stringify([{ name: "Healing Herbs", qty: 3 }, { name: "Vine Rope", qty: 1 }]), craftTime: 30, rarity: "common" },
  { name: "Reinforced Bow", output: "Reinforced Bow", outputIcon: "🏹", category: "weapon", ingredients: JSON.stringify([{ name: "Tiger Pelt", qty: 2 }, { name: "Vine Rope", qty: 5 }, { name: "Ancient Coin", qty: 2 }]), craftTime: 120, rarity: "rare" },
  { name: "Spirit Amulet", output: "Spirit Amulet", outputIcon: "📿", category: "tool", ingredients: JSON.stringify([{ name: "Spirit Stone", qty: 1 }, { name: "Ancient Coin", qty: 4 }]), craftTime: 240, rarity: "epic" },
  { name: "Explosive Arrow", output: "Explosive Arrow x5", outputIcon: "🎯", category: "consumable", ingredients: JSON.stringify([{ name: "Ancient Coin", qty: 1 }, { name: "Vine Rope", qty: 2 }]), craftTime: 45, rarity: "rare" },
  { name: "Tribal Armor", output: "Tribal Armor", outputIcon: "🛡️", category: "weapon", ingredients: JSON.stringify([{ name: "Tiger Pelt", qty: 4 }, { name: "Spirit Stone", qty: 1 }, { name: "Healing Herbs", qty: 5 }]), craftTime: 360, rarity: "epic" },
  { name: "Relic Compass Mk2", output: "Relic Compass Mk2", outputIcon: "🧭", category: "tool", ingredients: JSON.stringify([{ name: "Spirit Stone", qty: 2 }, { name: "Ancient Coin", qty: 6 }]), craftTime: 600, rarity: "legendary" },
];

const TRANSACTIONS = [
  { playerName: "EthanPrime", type: "purchase", item: "Spirit Stone Pack", amount: 9.99, currency: "gem" },
  { playerName: "AriaBlade", type: "purchase", item: "Emerald Skin Bundle", amount: 14.99, currency: "gem" },
  { playerName: "RelicSeeker", type: "reward", item: "Daily Login Bonus", amount: 100, currency: "gold" },
  { playerName: "TempleRunner", type: "refund", item: "Tribal Armor (duplicate)", amount: 1800, currency: "gold" },
  { playerName: "CanopyQueen", type: "purchase", item: "Legendary Weapon Crate", amount: 4.99, currency: "gem" },
  { playerName: "NightStalker", type: "promo", item: "PROMO: JUNGLE2024", amount: 500, currency: "gem" },
  { playerName: "StoneGuardian", type: "purchase", item: "Character Slot", amount: 2.99, currency: "gem" },
  { playerName: "TigerEye", type: "reward", item: "Achievement Reward", amount: 1500, currency: "gold" },
  { playerName: "VineWalker", type: "purchase", item: "Cosmetic: Feather Crown", amount: 7.99, currency: "gem" },
  { playerName: "EmeraldArrow", type: "refund", item: "Accidental Purchase", amount: 3.99, currency: "gem" },
];

const AUDIT_LOGS = [
  { action: "PLAYER_BANNED", actor: "admin_marcus", target: "Hackzor99", detail: "Cheating detected via anti-cheat system", severity: "critical", ipAddress: "192.168.1.45" },
  { action: "REWARD_GRANTED", actor: "admin_sara", target: "AriaBlade", detail: "Granted 5000 gold as compensation", severity: "info", ipAddress: "192.168.1.50" },
  { action: "PASSWORD_RESET", actor: "system", target: "TempleRunner", detail: "User-initiated password reset", severity: "warning", ipAddress: "203.0.113.22" },
  { action: "ADMIN_LOGIN", actor: "admin_marcus", target: "admin-panel", detail: "Successful 2FA login", severity: "info", ipAddress: "192.168.1.45" },
  { action: "CONTENT_UPDATED", actor: "admin_lee", target: "mission:serpent_wrath", detail: "Updated reward from 2000 to 2500 gold", severity: "info", ipAddress: "192.168.1.55" },
  { action: "ACCOUNT_SUSPENDED", actor: "admin_sara", target: "ToxicPlayer42", detail: "Toxic behavior in chat (3rd offense)", severity: "warning", ipAddress: "192.168.1.50" },
  { action: "PROMO_CODE_CREATED", actor: "admin_lee", target: "JUNGLE2024", detail: "Created promo: 500 gems, 1000 uses max", severity: "info", ipAddress: "192.168.1.55" },
  { action: "FAILED_LOGIN_ATTEMPT", actor: "unknown", target: "admin-panel", detail: "5 failed attempts from suspicious IP", severity: "critical", ipAddress: "45.227.89.12" },
];

const SERVERS = [
  { name: "Jungle-NA-01", region: "North America", status: "online", players: 847, capacity: 1000, latency: 24 },
  { name: "Jungle-NA-02", region: "North America", status: "online", players: 921, capacity: 1000, latency: 31 },
  { name: "Jungle-EU-01", region: "Europe", status: "online", players: 765, capacity: 1000, latency: 18 },
  { name: "Jungle-EU-02", region: "Europe", status: "degraded", players: 1024, capacity: 1000, latency: 87 },
  { name: "Jungle-AS-01", region: "Asia", status: "online", players: 998, capacity: 1000, latency: 42 },
  { name: "Jungle-AS-02", region: "Asia", status: "online", players: 612, capacity: 1000, latency: 55 },
  { name: "Jungle-SA-01", region: "South America", status: "online", players: 445, capacity: 800, latency: 38 },
  { name: "Jungle-OC-01", region: "Oceania", status: "offline", players: 0, capacity: 500, latency: 0 },
];

const BUGS = [
  { title: "Serpent boss falls through floor occasionally", reporter: "EthanPrime", severity: "high", status: "in_progress", category: "gameplay" },
  { title: "Crafting menu crashes on mobile", reporter: "CanopyQueen", severity: "critical", status: "open", category: "ui" },
  { title: "Grapple hook inconsistent on cliffs", reporter: "CliffClimber", severity: "medium", status: "open", category: "gameplay" },
  { title: "Audio desync in cutscenes", reporter: "RelicSeeker", severity: "medium", status: "resolved", category: "audio" },
  { title: "Daily mission not resetting at midnight", reporter: "TigerEye", severity: "high", status: "in_progress", category: "progression" },
  { title: "Co-op invites fail on cross-region", reporter: "StoneGuardian", severity: "low", status: "open", category: "network" },
  { title: "Typo in Aria's dialogue 'rellic'", reporter: "AriaBlade", severity: "low", status: "resolved", category: "localization" },
];

async function main() {
  console.log("🌱 Seeding Jungle of Destiny database...");

  // Wipe
  await db.bugReport.deleteMany();
  await db.serverStatus.deleteMany();
  await db.auditLog.deleteMany();
  await db.transaction.deleteMany();
  await db.craftingRecipe.deleteMany();
  await db.announcement.deleteMany();
  await db.chatMessage.deleteMany();
  await db.achievement.deleteMany();
  await db.inventoryItem.deleteMany();
  await db.mission.deleteMany();
  await db.player.deleteMany();

  // Players
  const players: { id: string; username: string; level: number; }[] = [];
  for (let i = 0; i < USERNAMES.length; i++) {
    const username = USERNAMES[i];
    const isEthan = username === "EthanPrime";
    const level = isEthan ? 14 : Math.floor(Math.random() * 25) + 1;
    const xp = Math.floor(Math.random() * 9000) + 500;
    const totalScore = Math.floor(Math.random() * 90000) + 5000;
    const p = await db.player.create({
      data: {
        username,
        email: `${username.toLowerCase()}@jungle.gg`,
        level,
        xp,
        rank: i + 1,
        totalScore,
        currency: Math.floor(Math.random() * 50000) + 1000,
        playtimeHours: Math.round(Math.random() * 240 * 10) / 10,
        country: COUNTRIES[i % COUNTRIES.length],
        status: i % 11 === 0 ? (i % 22 === 0 ? "banned" : "suspended") : "active",
        avatar: AVATARS[i % AVATARS.length],
        isFriend: i < 8 && !isEthan,
        online: i % 3 === 0,
        lastActive: new Date(Date.now() - Math.random() * 86400000 * 3),
        joinedAt: new Date(Date.now() - Math.random() * 86400000 * 120),
      },
    });
    players.push({ id: p.id, username: p.username, level: p.level });
  }
  console.log(`✓ Created ${players.length} players`);

  await db.mission.createMany({ data: MISSIONS as any });
  await db.inventoryItem.createMany({ data: INVENTORY as any });
  await db.achievement.createMany({ data: ACHIEVEMENTS as any });
  await db.chatMessage.createMany({ data: CHAT_MESSAGES as any });
  await db.announcement.createMany({ data: ANNOUNCEMENTS as any });
  await db.craftingRecipe.createMany({ data: RECIPES as any });
  await db.transaction.createMany({ data: TRANSACTIONS.map(t => ({ ...t, playerId: players[Math.floor(Math.random()*players.length)].id })) as any });
  await db.auditLog.createMany({ data: AUDIT_LOGS as any });
  await db.serverStatus.createMany({ data: SERVERS as any });
  await db.bugReport.createMany({ data: BUGS as any });

  console.log("✓ Seeded missions, inventory, achievements, chat, announcements, recipes, transactions, audit logs, servers, bugs");
  console.log("🌱 Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
