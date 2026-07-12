"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Play,
  Film,
  ArrowRight,
  ArrowDown,
  ChevronRight,
  MapPin,
  Swords,
  Shield,
  Heart,
  Sparkles,
  Sun,
  Moon,
  CloudRain,
  Hammer,
  Car,
  Users,
  Mic,
  Calendar,
  Award,
  Shirt,
  ArrowUpRight,
  Cpu,
  Boxes,
  Bot,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle, GoldDivider } from "@/components/game/badges";
import { AdBanner } from "@/components/game/ad-banner";
import { TrailerModal } from "@/components/landing/trailer-modal";

const GENRES = ["Action Adventure", "Open World Survival", "Romance RPG", "Puzzle", "Story Driven"];

const GAMEPLAY = [
  { icon: MapPin, title: "Open-World Jungle", desc: "Explore a vast, living jungle with hidden temples, ruins, and secrets around every vine." },
  { icon: ArrowUpRight, title: "Parkour Climbing", desc: "Scale waterfalls, cliff faces, and ancient structures with fluid traversal mechanics." },
  { icon: Sparkles, title: "Hidden Temples", desc: "Solve environmental puzzles to unlock forgotten chambers and relic fragments." },
  { icon: Award, title: "Treasure Hunting", desc: "Track down legendary artifacts and uncover the truth of a lost civilization." },
  { icon: Bot, title: "Wildlife Encounters", desc: "Predators hunt by sound and scent. Stealth or combat — the choice is yours." },
  { icon: Swords, title: "Boss Battles", desc: "Face colossal serpents, stone guardians, and the final jungle-technology overlord." },
  { icon: Car, title: "Vehicle Escapes", desc: "Commandeer jeeps and boats in explosive high-stakes chase sequences." },
  { icon: Heart, title: "Romance Choices", desc: "Trust grows into romance. Your dialogue choices shape Ethan and Aria's bond." },
  { icon: Sun, title: "Day & Night Cycle", desc: "The jungle transforms after dark. New predators, new dangers, new opportunities." },
  { icon: CloudRain, title: "Dynamic Weather", desc: "Torrential rain masks your footsteps. Lightning reveals what stalks the dark." },
  { icon: Hammer, title: "Crafting System", desc: "Forge weapons, brew medicine, and craft gear from the jungle's bounty." },
  { icon: Bot, title: "Companion AI", desc: "Aria fights beside you with adaptive AI — covering, reviving, and romancing." },
];

const ENEMIES = [
  { name: "Mercenaries", icon: "🔫", desc: "Heavily armed corporate soldiers hunting the relic. Coordinated, lethal, relentless.", threat: "High", img: "/game/mercenary.png" },
  { name: "Giant Serpent", icon: "🐍", desc: "An ancient beast guarding the underground river. Strikes from shadow and water.", threat: "Extreme", img: "/game/snake-boss.png" },
  { name: "Tigers", icon: "🐯", desc: "Apex predators of the jungle canopy. Silent stalkers that ambush from the undergrowth.", threat: "Medium", img: null },
  { name: "Crocodiles", icon: "🐊", desc: "Prehistoric killers lurking in every river crossing. Death rolls in murky water.", threat: "Medium", img: null },
  { name: "Tribal Warriors", icon: "🛡️", desc: "Guardians of the old ways. Masters of spear, trap, and ambush in their homeland.", threat: "High", img: null },
  { name: "Stone Guardian", icon: "🗿", desc: "A colossus of carved stone and moss, awakened to defend the lost city's heart.", threat: "Extreme", img: "/game/stone-guardian.png" },
  { name: "Daku's Bandits", icon: "🕶️", desc: "Highway robbers who ambush caravans on the river roads. Fast, greedy, and desperate.", threat: "Medium", img: "/game/daku.png" },
  { name: "Badshah — The Ultimate King", icon: "👑", desc: "His kingdom. His rule. He is the ULTIMATE. The tyrant king wielding the relic's full power. The final gate. The destiny of all.", threat: "Extreme", img: "/game/badshah.png" },
];

const TECH_FEATURES = [
  { icon: Cpu, title: "Ultra HD Graphics", desc: "4K textures and ray-traced lighting bring the jungle to life." },
  { icon: Users, title: "Multiplayer Co-op", desc: "Team up with up to 3 friends in seamless online co-op." },
  { icon: Mic, title: "Voice Chat", desc: "Built-in proximity and squad voice with spatial audio." },
  { icon: Calendar, title: "Daily Missions", desc: "Fresh challenges every day with exclusive rewards." },
  { icon: Award, title: "Achievements", desc: "Over 200 achievements across combat, exploration, and romance." },
  { icon: Shirt, title: "Character Customization", desc: "Personalize Ethan and Aria with skins, gear, and accessories." },
  { icon: ArrowUpRight, title: "Weapon Upgrades", desc: "Mod and master your arsenal with deep upgrade trees." },
  { icon: Bot, title: "Companion AI", desc: "Aria adapts to your playstyle with evolving combat behaviors." },
];

const GALLERY = [
  { src: "/game/temple.png", title: "Temple of Whispers", tag: "Environment" },
  { src: "/game/waterfall.png", title: "Sacred Falls", tag: "Environment" },
  { src: "/game/snake-boss.png", title: "Serpent's Wrath", tag: "Boss Encounter" },
  { src: "/game/stone-guardian.png", title: "Stone Awakening", tag: "Boss Encounter" },
  { src: "/game/relic.png", title: "The Relic", tag: "Artifact" },
  { src: "/game/map.png", title: "World Map", tag: "Cartography" },
];

export function LandingHome({ onPlay, onAdmin }: { onPlay: () => void; onAdmin: () => void }) {
  const [trailerOpen, setTrailerOpen] = useState(false);
  return (
    <div className="relative">
      <Hero onPlay={onPlay} onWatchTrailer={() => setTrailerOpen(true)} />
      <StorySection />
      <CharactersSection />
      <RosterSection />
      <AdSection slot="1111111111" />
      <GameplaySection />
      <EnemiesSection />
      <GallerySection />
      <AdSection slot="2222222222" />
      <FeaturesSection />
      <FinalCTA onPlay={onPlay} onAdmin={onAdmin} />
      <TrailerModal open={trailerOpen} onOpenChange={setTrailerOpen} />
    </div>
  );
}

/* ----------------------------- AD SECTION ----------------------------- */
function AdSection({ slot }: { slot: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <AdBanner slot={slot} format="horizontal" className="w-full" />
    </section>
  );
}

/* ----------------------------- HERO ----------------------------- */
function Hero({ onPlay, onWatchTrailer }: { onPlay: () => void; onWatchTrailer: () => void }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src="/game/hero-jungle.png"
          alt="Jungle of Destiny cinematic key art"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/40" />
      </motion.div>

      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Cinematic Action RPG · 2025
            </span>
          </div>

          <h1 className="font-sans text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-foreground text-glow">JUNGLE</span>
            <span className="block bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 bg-clip-text text-transparent text-glow-amber">
              OF DESTINY
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            A young explorer crashes into an ancient jungle. Rescued by Aria, a fierce guardian,
            he must battle mercenaries, beasts, and supernatural horrors to protect a mysterious relic —
            and uncover a forgotten civilization. Trust becomes survival. Survival becomes love.
          </p>

          {/* Genre tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {GENRES.map((g) => (
              <span
                key={g}
                className="rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 text-xs font-medium text-emerald-200"
              >
                {g}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              onClick={onPlay}
              size="lg"
              className="gold-gradient h-12 gap-2 px-7 text-base font-bold text-amber-950 hover:opacity-90"
            >
              <Play className="h-5 w-5 fill-amber-950" />
              Play Now
            </Button>
            <Button
              onClick={onWatchTrailer}
              size="lg"
              variant="outline"
              className="h-12 gap-2 border-border bg-card/40 px-7 text-base font-semibold backdrop-blur-sm hover:bg-card/70"
            >
              <Film className="h-5 w-5" />
              Watch Trailer
            </Button>
          </div>

          {/* Meta */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="text-amber-400">★ 4.9</span> · 248K Reviews
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> 1.2M Players
            </span>
            <span className="flex items-center gap-1.5">
              <Swords className="h-3.5 w-3.5" /> Single + Co-op
            </span>
            <span className="rounded border border-border px-1.5 py-0.5 font-semibold">M 17+</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ----------------------------- STORY ----------------------------- */
function StorySection() {
  const beats = [
    { tag: "The Crash", text: "Explorer Ethan's plane plummets into the heart of an uncharted jungle, leaving him stranded with nothing but a mysterious relic he barely understands." },
    { tag: "The Guardian", text: "Barely surviving the night, Ethan is saved by Aria — a fierce guardian of the jungle, clad in tribal armor woven from nature itself." },
    { tag: "The Hunted", text: "A ruthless corporation wants the relic's power. Mercenaries comb the canopy. Ancient beasts awaken. Every step is a fight to survive." },
    { tag: "The Destiny", text: "As secrets of a forgotten civilization unravel, trust deepens into something more. Together, Ethan and Aria face the final gate — and the destiny of the jungle itself." },
  ];

  return (
    <section id="story" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="The Story"
          title={<>A relic. A guardian. <span className="text-amber-400">A destiny.</span></>}
          description="An unforgettable journey through an ancient jungle where survival, romance, and the fate of a lost civilization collide."
          className="mb-12 max-w-3xl"
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Story beats */}
          <div className="space-y-4">
            {beats.map((b, i) => (
              <motion.div
                key={b.tag}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card className="relative overflow-hidden rounded-xl border-border bg-card/60 p-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg emerald-gradient font-black text-emerald-950">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400">{b.tag}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                    </div>
                  </div>
                  {i < beats.length - 1 && (
                    <div className="absolute bottom-0 left-10 h-px w-[calc(100%-3.5rem)] bg-gradient-to-r from-emerald-500/30 to-transparent" />
                  )}
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Relic showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-[24rem] items-center justify-center overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-950/30 via-card/40 to-emerald-950/30 p-8"
          >
            <div className="absolute inset-0 -z-10 opacity-40">
              <img src="/game/relic.png" alt="The ancient relic" className="h-full w-full object-cover" />
            </div>
            <div className="relative text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto mb-4 h-32 w-32"
              >
                <img src="/game/relic.png" alt="Relic" className="h-full w-full object-contain drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]" />
              </motion.div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400">The Relic</span>
              <h3 className="mt-2 text-2xl font-bold">Heart of the Jungle</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                An artifact of a forgotten civilization. It pulses with power that could heal the world —
                or burn it to ash. Everyone wants it. Few will survive the hunt.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- CHARACTERS ----------------------------- */
function CharactersSection() {
  const chars = [
    {
      name: "Ethan",
      role: "The Adventurer",
      img: "/game/ethan.png",
      tagline: "Parkour expert. Survivor. Out of his depth.",
      bio: "A young explorer who chased a legend and found a war. Quick on his feet and quicker with a rifle, Ethan must learn that some treasures are worth more than gold — and some allies are worth more than survival.",
      skills: [
        { icon: "🔫", label: "Rifles & Pistols" },
        { icon: "🏹", label: "Bow" },
        { icon: "🧗", label: "Parkour" },
        { icon: "🪢", label: "Survival Tools" },
      ],
      accent: "emerald",
    },
    {
      name: "Aria",
      role: "The Jungle Guardian",
      img: "/game/aria.png",
      tagline: "Protector of the old ways. Lethal. Loyal.",
      bio: "Born of the jungle and bound to its secrets. Aria has spent her life defending the relic from those who would misuse it. She saves Ethan — and finds, perhaps, a partner worthy of her trust.",
      skills: [
        { icon: "🏹", label: "Master Bow" },
        { icon: "🗡️", label: "Spear" },
        { icon: "👤", label: "Stealth" },
        { icon: "🌿", label: "Jungle Lore" },
      ],
      accent: "amber",
    },
  ];

  return (
    <section id="characters" className="relative py-20 sm:py-28">
      <GoldDivider className="mb-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="The Heroes"
          title={<>Two survivors. <span className="text-amber-400">One destiny.</span></>}
          description="Bound by circumstance, forged in battle. Their bond is the heart of the journey."
          className="mb-12 max-w-3xl"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {chars.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Card className="group relative overflow-hidden rounded-2xl border-border bg-card/60 backdrop-blur-sm">
                <div className="grid sm:grid-cols-[200px_1fr]">
                  {/* Portrait */}
                  <div className="relative h-72 overflow-hidden sm:h-full">
                    <img
                      src={c.img}
                      alt={c.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent sm:bg-gradient-to-r" />
                  </div>
                  {/* Info */}
                  <div className="flex flex-col p-6">
                    <span
                      className={cn(
                        "text-xs font-bold uppercase tracking-[0.2em]",
                        c.accent === "emerald" ? "text-emerald-400" : "text-amber-400",
                      )}
                    >
                      {c.role}
                    </span>
                    <h3 className="mt-1 text-3xl font-black">{c.name}</h3>
                    <p className="mt-1 text-sm italic text-muted-foreground">{c.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.bio}</p>
                    <div className="mt-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Abilities</span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {c.skills.map((s) => (
                          <span
                            key={s.label}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/50 px-2.5 py-1 text-xs font-medium"
                          >
                            <span>{s.icon}</span>
                            {s.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- ROSTER ----------------------------- */
function RosterSection() {
  const roster = [
    {
      name: "Rani",
      role: "The Exotic Dancer-Fighter",
      img: "/game/exotic-fighter.png",
      tagline: "Her dance is deadly. Exotic. Unstoppable.",
      bio: "A temple dancer turned lethal warrior. Rani fights with flowing twin daggers, every strike a step of an exotic killing dance. She joins Ethan's cause seeking revenge against Badshah's tyranny.",
      skills: [
        { icon: "🗡️", label: "Twin Daggers" },
        { icon: "💃", label: "Exotic Dance" },
        { icon: "✨", label: "Charm" },
        { icon: "🌀", label: "Evasion" },
      ],
      accent: "amber",
    },
    {
      name: "K2 Yellow",
      role: "The Yellow Bandit",
      img: "/game/k2-yellow.jpg",
      tagline: "Dressed in yellow. Armed to the teeth.",
      bio: "A street-smart gunslinger who never leaves home without his signature yellow stripes and his K2 rifle. K2 Yellow runs with Daku's crew but plays by his own rules. Loyal to gold — and to whoever pays the most.",
      skills: [
        { icon: "🔫", label: "K2 Rifle" },
        { icon: "💛", label: "Yellow Swagger" },
        { icon: "🚗", label: "Getaway Driver" },
        { icon: "⚡", label: "Quick Draw" },
      ],
      accent: "amber",
    },
    {
      name: "Mowgli",
      role: "The Jungle Boy",
      img: "/game/mowgli.png",
      tagline: "Raised by wolves. Speaks with beasts.",
      bio: "A child of the wild, raised by a wolf pack deep in the jungle. Mowgli knows every trail, every beast, every hidden spring. His wooden staff and wolf companion make him a surprising ally.",
      skills: [
        { icon: "🪵", label: "Jungle Staff" },
        { icon: "🐺", label: "Wolf Ally" },
        { icon: "🐾", label: "Beast Tongue" },
        { icon: "🍃", label: "Camouflage" },
      ],
      accent: "emerald",
    },
    {
      name: "Daku",
      role: "The Robber",
      img: "/game/daku.png",
      tagline: "Highwayman. Gun-runner. Survivor.",
      bio: "A notorious jungle bandit who robs caravans along the river roads. Daku is no hero — but he hates Badshah more than he loves gold. His revolver and getaway trucks prove useful… when he's not robbing you.",
      skills: [
        { icon: "🔫", label: "Revolver" },
        { icon: "🚚", label: "Getaway" },
        { icon: "💰", label: "Loot" },
        { icon: "🕶️", label: "Intimidate" },
      ],
      accent: "amber",
    },
    {
      name: "Badshah",
      role: "The Ultimate King",
      img: "/game/badshah.png",
      tagline: "His kingdom. His rule. He is the ULTIMATE.",
      bio: "The tyrant king who rules the jungle from his moss-covered throne. Badshah commands mercenaries, ancient guardians, and the relic's corrupt power. To end the jungle's suffering, he must fall. He is the final gate. He is destiny.",
      skills: [
        { icon: "👑", label: "Royal Decree" },
        { icon: "🔫", label: "K2 Yellow Rifle" },
        { icon: "💎", label: "Relic Power" },
        { icon: "⚡", label: "Ultimate Wrath" },
      ],
      accent: "amber",
      boss: true,
    },
  ];

  return (
    <section id="roster" className="relative py-20 sm:py-28">
      <GoldDivider className="mb-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="The Full Roster"
          title={<>Allies, rogues, and the <span className="text-amber-400">Ultimate King.</span></>}
          description="From jungle-raised wolf-boys to dancing warriors and highway robbers — meet everyone who shapes the fate of the jungle."
          className="mb-12 max-w-3xl"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roster.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className={cn(
                "group relative h-full overflow-hidden rounded-2xl border bg-card/60 backdrop-blur-sm",
                c.boss ? "border-amber-500/40" : "border-border hover:border-emerald-500/40",
              )}>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  {c.boss && (
                    <span className="absolute right-2 top-2 rounded-full border border-amber-500/50 bg-amber-500/20 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-300">
                      Final Boss
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-[0.2em]",
                    c.accent === "emerald" ? "text-emerald-400" : "text-amber-400",
                  )}>
                    {c.role}
                  </span>
                  <h3 className="mt-0.5 text-xl font-black">{c.name}</h3>
                  <p className="mt-0.5 text-xs italic text-muted-foreground">{c.tagline}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-3">{c.bio}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span key={s.label} className="inline-flex items-center gap-1 rounded-md border border-border bg-background/50 px-1.5 py-0.5 text-[10px] font-medium">
                        <span>{s.icon}</span>{s.label}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- GAMEPLAY ----------------------------- */
function GameplaySection() {
  return (
    <section id="gameplay" className="relative py-20 sm:py-28">
      <GoldDivider className="mb-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Gameplay"
          title={<>A living jungle that <span className="text-emerald-400">fights back.</span></>}
          description="Every system built to immerse you in a world as beautiful as it is deadly."
          className="mb-12 max-w-3xl"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMEPLAY.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              >
                <Card className="group h-full rounded-xl border-border bg-card/60 p-5 backdrop-blur-sm transition-colors hover:border-emerald-500/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 transition-colors group-hover:bg-emerald-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold">{g.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{g.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- ENEMIES ----------------------------- */
function EnemiesSection() {
  return (
    <section id="enemies" className="relative py-20 sm:py-28">
      <GoldDivider className="mb-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="The Threats"
          title={<>Predators, soldiers, and <span className="text-rose-400">ancient horrors.</span></>}
          description="The jungle does not welcome outsiders. Every shadow hides a threat."
          className="mb-12 max-w-3xl"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ENEMIES.map((e, i) => (
            <motion.div
              key={e.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            >
              <Card className="group relative h-full overflow-hidden rounded-xl border-border bg-card/60 backdrop-blur-sm">
                {e.img ? (
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={e.img}
                      alt={e.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  </div>
                ) : (
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950/40 to-card">
                    <span className="text-6xl opacity-80 transition-transform duration-700 group-hover:scale-110">
                      {e.icon}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{e.name}</h3>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                        e.threat === "Extreme"
                          ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                          : e.threat === "High"
                            ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                            : "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
                      )}
                    >
                      {e.threat}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- GALLERY ----------------------------- */
function GallerySection() {
  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <GoldDivider className="mb-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="World Gallery"
          title={<>Step into the <span className="text-amber-400">jungle.</span></>}
          description="A glimpse of the worlds waiting to be explored — and survived."
          className="mb-12 max-w-3xl"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border",
                i === 0 && "lg:col-span-2 lg:row-span-2",
              )}
            >
              <div className={cn("relative w-full overflow-hidden", i === 0 ? "aspect-[16/10] lg:aspect-auto lg:h-full" : "aspect-[16/10]")}>
                <img
                  src={g.src}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">{g.tag}</span>
                  <h3 className="text-lg font-bold text-foreground">{g.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- FEATURES ----------------------------- */
function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <GoldDivider className="mb-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Built for Next-Gen"
          title={<>Feature-complete. <span className="text-emerald-400">Future-ready.</span></>}
          description="Cutting-edge technology powering an unforgettable experience."
          className="mb-12 max-w-3xl"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              >
                <Card className="group h-full rounded-xl border-border bg-card/60 p-5 backdrop-blur-sm transition-colors hover:border-amber-500/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold">{f.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- FINAL CTA ----------------------------- */
function FinalCTA({ onPlay, onAdmin }: { onPlay: () => void; onAdmin: () => void }) {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-emerald-950/40 via-card/60 to-amber-950/30 p-8 sm:p-14">
          <div className="absolute inset-0 -z-10 opacity-20">
            <img src="/game/hero-jungle.png" alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400">Your Destiny Awaits</span>
            <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
              The jungle is calling. <span className="text-amber-400">Will you answer?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
              Join over 1.2 million explorers. Begin your journey today — and discover what lies beneath the canopy.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                onClick={onPlay}
                size="lg"
                className="gold-gradient h-12 gap-2 px-8 text-base font-bold text-amber-950 hover:opacity-90"
              >
                <Play className="h-5 w-5 fill-amber-950" />
                Play Now — Free
              </Button>
              <Button
                onClick={onAdmin}
                size="lg"
                variant="outline"
                className="h-12 gap-2 border-border bg-card/40 px-8 text-base font-semibold backdrop-blur-sm hover:bg-card/70"
              >
                <Shield className="h-5 w-5" />
                Admin Console
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
