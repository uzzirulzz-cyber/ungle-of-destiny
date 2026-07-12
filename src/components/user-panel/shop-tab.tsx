"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Coins, Gem, ShoppingCart, ArrowUpCircle, Check, Lock, Search, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RarityBadge } from "@/components/game/badges";
import { useGame, OwnedItem } from "@/lib/game-store";
import { cn } from "@/lib/utils";
import { ShopItem } from "@/app/api/game/shop/catalog/route";

const CATS = [
  { id: "all", label: "All" },
  { id: "weapon", label: "Weapons" },
  { id: "gadget", label: "Gadgets" },
  { id: "costume", label: "Clothes" },
  { id: "swimwear", label: "Bikini" },
  { id: "lingerie", label: "Lingerie" },
  { id: "vice", label: "🍹 Badshah Bar" },
  { id: "eatable", label: "Eatables" },
  { id: "drink", label: "Beer" },
  { id: "booster", label: "Boosters" },
  { id: "material", label: "Materials" },
] as const;

const UPGRADE_COSTS = [500, 1200, 3000, 7500, 18000];

export function ShopTab({ onBuyGems }: { onBuyGems: () => void }) {
  const [catalog, setCatalog] = useState<ShopItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");

  const gold = useGame((s) => s.gold);
  const gems = useGame((s) => s.gems);
  const buyItem = useGame((s) => s.buyItem);
  const ownedItems = useGame((s) => s.ownedItems);
  const upgradeItem = useGame((s) => s.upgradeItem);

  useEffect(() => {
    fetch("/api/game/shop/catalog")
      .then((r) => r.json())
      .then((d) => { setCatalog(d.catalog || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = catalog.filter((i) => {
    if (cat === "vice") {
      if (!i.vice) return false;
    } else if (cat !== "all" && i.type !== cat) {
      return false;
    }
    if (q && !i.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  function handleBuy(item: ShopItem) {
    // call API (server validation), then apply via store
    fetch("/api/game/shop/buy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: item.id }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.ok) {
          const ok = buyItem(
            { id: item.id, name: item.name, icon: item.icon, rarity: item.rarity, type: item.type },
            item.cost,
            item.currency,
          );
          if (ok) {
            toast.success(`Purchased ${item.name}!`, {
              description: `Spent ${item.cost} ${item.currency}.`,
            });
          } else {
            toast.error("Not enough currency", {
              description: `Need ${item.cost} ${item.currency}.`,
              action: item.currency === "gems" ? { label: "Buy Gems", onClick: onBuyGems } : undefined,
            });
          }
        }
      });
  }

  function handleUpgrade(uid: string, level: number) {
    const cost = UPGRADE_COSTS[level] || UPGRADE_COSTS[4];
    const ok = upgradeItem(uid, cost);
    if (ok) {
      toast.success("Upgrade successful!", { description: `+1 upgrade level · ${cost} gold` });
    } else {
      toast.error("Upgrade failed", { description: `Need ${cost} gold or max level.` });
    }
  }

  return (
    <div className="space-y-6">
      {/* Wallet + owned */}
      <Card className="rounded-xl border-border bg-card/60 p-4 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
                <Coins className="h-4 w-4 text-amber-400" />
              </span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Gold</div>
                <div className="text-lg font-black text-amber-300">{gold.toLocaleString()}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10">
                <Gem className="h-4 w-4 text-emerald-400" />
              </span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Gems</div>
                <div className="text-lg font-black text-emerald-300">{gems}</div>
              </div>
            </div>
          </div>
          <Button onClick={onBuyGems} size="sm" className="gap-1.5 emerald-gradient text-emerald-950 hover:opacity-90">
            <Gem className="h-4 w-4" />
            Buy Gems
          </Button>
        </div>
      </Card>

      {/* Owned upgrades */}
      {ownedItems.length > 0 && (
        <Card className="rounded-xl border-border bg-card/60 p-4 backdrop-blur-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <ArrowUpCircle className="h-4 w-4 text-amber-400" />
            Your Upgrades
            <Badge variant="outline" className="ml-1 text-xs">{ownedItems.length}</Badge>
          </h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ownedItems.filter((i) => i.upgradeable !== false || i.upgradeLevel > 0).map((item) => (
              <OwnedUpgradeRow key={item.uid} item={item} onUpgrade={() => handleUpgrade(item.uid, item.upgradeLevel)} />
            ))}
          </div>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                cat === c.id
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                  : "border-border bg-card/40 text-muted-foreground hover:text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search shop…"
            className="pl-9"
          />
        </div>
      </div>

      {/* Catalog grid */}
      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => {
            const owned = ownedItems.some((o) => o.id === item.id);
            const affordable =
              item.currency === "gold" ? gold >= item.cost : gems >= item.cost;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: (i % 6) * 0.05 }}
              >
                <Card className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card/60 p-4 backdrop-blur-sm transition-colors",
                  item.rarity === "legendary" ? "border-amber-500/30 hover:border-amber-500/50"
                    : item.rarity === "epic" ? "border-fuchsia-500/30 hover:border-fuchsia-500/50"
                    : "border-border hover:border-emerald-500/40",
                )}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-border bg-background/60 text-3xl">
                      {item.icon}
                    </div>
                    <RarityBadge rarity={item.rarity} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold">{item.name}</h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  {item.effect && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      <Zap className="h-3 w-3" /> {item.effect}
                    </div>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className={cn(
                        "flex items-center gap-1 text-sm font-black",
                        item.currency === "gold" ? "text-amber-300" : "text-emerald-300",
                      )}>
                        {item.currency === "gold" ? <Coins className="h-3.5 w-3.5" /> : <Gem className="h-3.5 w-3.5" />}
                        {item.cost.toLocaleString()}
                      </span>
                      {item.fixed && (
                        <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground/70">Fixed Price</span>
                      )}
                    </div>
                    {owned ? (
                      <Badge variant="outline" className="gap-1 border-emerald-500/40 text-emerald-300">
                        <Check className="h-3 w-3" /> Owned
                      </Badge>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleBuy(item)}
                        disabled={!affordable}
                        className={cn(
                          "gap-1.5",
                          affordable ? "gold-gradient text-amber-950 hover:opacity-90" : "",
                        )}
                      >
                        {!affordable ? <Lock className="h-3 w-3" /> : <ShoppingCart className="h-3 w-3" />}
                        Buy
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function OwnedUpgradeRow({ item, onUpgrade }: { item: OwnedItem; onUpgrade: () => void }) {
  const maxed = item.upgradeLevel >= 5;
  const cost = UPGRADE_COSTS[item.upgradeLevel] || UPGRADE_COSTS[4];
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-background/50 p-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/60 text-xl">
        {item.icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-bold">{item.name}</div>
        <div className="mt-1 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-4 rounded-full",
                i < item.upgradeLevel ? "bg-amber-400" : "bg-muted",
              )}
            />
          ))}
          <span className="ml-1 text-[10px] font-bold text-amber-300">+{item.upgradeLevel}</span>
        </div>
      </div>
      {maxed ? (
        <Badge variant="outline" className="gap-1 border-amber-500/40 text-amber-300">MAX</Badge>
      ) : (
        <Button size="sm" variant="outline" onClick={onUpgrade} className="h-7 gap-1 px-2 text-xs">
          <ArrowUpCircle className="h-3 w-3" />
          {cost}
        </Button>
      )}
    </div>
  );
}
