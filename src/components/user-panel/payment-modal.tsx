"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { X, Gem, Check, CreditCard, ShieldCheck, Sparkles, Loader2, Crown, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useGame } from "@/lib/game-store";
import { cn } from "@/lib/utils";

interface GemPack {
  id: string;
  gems: number;
  bonus: number;
  price: number;
  label: string;
  popular?: boolean;
  best?: boolean;
}

type Phase = "select" | "checkout" | "processing" | "success";

export function PaymentModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [packs, setPacks] = useState<GemPack[]>([]);
  const [selected, setSelected] = useState<GemPack | null>(null);
  const [phase, setPhase] = useState<Phase>("select");
  const [card, setCard] = useState({ number: "", name: "", exp: "", cvc: "" });

  const addGems = useGame((s) => s.addGems);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    fetch("/api/game/payment")
      .then((r) => r.json())
      .then((d) => {
        if (alive) setPacks(d.packs || []);
      });
    return () => { alive = false; };
  }, [open]);

  async function handleCheckout() {
    if (!selected) return;
    setPhase("processing");
    try {
      const res = await fetch("/api/game/payment/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId: selected.id, method: "card" }),
      });
      const data = await res.json();
      // simulate processing delay
      await new Promise((r) => setTimeout(r, 1400));
      if (data.ok) {
        addGems(data.gemsGranted);
        setPhase("success");
        toast.success(`${data.gemsGranted} gems purchased!`, {
          description: `Transaction ${data.transactionId.slice(0, 14)}…`,
        });
      } else {
        toast.error("Payment failed", { description: data.error });
        setPhase("checkout");
      }
    } catch {
      toast.error("Payment failed", { description: "Network error" });
      setPhase("checkout");
    }
  }

  function formatCardNumber(v: string) {
    return v.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim().slice(0, 19);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={() => phase !== "processing" && onOpenChange(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="relative h-24 overflow-hidden bg-gradient-to-br from-emerald-900/50 via-card to-amber-900/40">
              <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_120%,oklch(0.72_0.14_75/0.5),transparent_60%)]" />
              <div className="relative flex h-full items-center justify-between px-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg emerald-gradient">
                    <Gem className="h-5 w-5 text-emerald-950" />
                  </span>
                  <div>
                    <h2 className="text-lg font-black">Gem Store</h2>
                    <p className="text-xs text-muted-foreground">Premium currency for upgrades & bots</p>
                  </div>
                </div>
                {phase !== "processing" && (
                  <button
                    onClick={() => onOpenChange(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background/60 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6">
              {/* SELECT */}
              {phase === "select" && (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {packs.map((pack, i) => (
                    <motion.button
                      key={pack.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() => { setSelected(pack); setPhase("checkout"); }}
                      className={cn(
                        "relative flex flex-col items-center rounded-xl border p-4 text-center transition-all hover:scale-[1.02]",
                        pack.best ? "border-amber-500/50 bg-amber-500/5"
                          : pack.popular ? "border-emerald-500/50 bg-emerald-500/5"
                          : "border-border bg-background/40 hover:border-emerald-500/40",
                      )}
                    >
                      {pack.popular && (
                        <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 gap-1 border-emerald-500/40 bg-emerald-500/20 text-emerald-300">
                          <Star className="h-3 w-3" /> Popular
                        </Badge>
                      )}
                      {pack.best && (
                        <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 gap-1 gold-gradient text-amber-950">
                          <Crown className="h-3 w-3" /> Best Value
                        </Badge>
                      )}
                      <span className="text-4xl">{pack.best ? "💎" : pack.popular ? "💠" : "🔶"}</span>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-2xl font-black text-emerald-300">{pack.gems}</span>
                        {pack.bonus > 0 && (
                          <span className="text-xs font-bold text-amber-300">+{pack.bonus}</span>
                        )}
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Gems</span>
                      <div className="mt-2 text-lg font-black text-foreground">${pack.price}</div>
                    </motion.button>
                  ))}
                </div>
              )}

              {/* CHECKOUT */}
              {phase === "checkout" && selected && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between rounded-xl border border-border bg-background/50 p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{selected.best ? "💎" : "💠"}</span>
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black text-emerald-300">{selected.gems}</span>
                          {selected.bonus > 0 && <span className="text-sm font-bold text-amber-300">+{selected.bonus} bonus</span>}
                        </div>
                        <div className="text-xs text-muted-foreground">{selected.label} Pack</div>
                      </div>
                    </div>
                    <div className="text-2xl font-black">${selected.price}</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <CreditCard className="h-4 w-4 text-emerald-400" /> Payment Details
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="cardnum" className="text-xs">Card Number</Label>
                      <Input id="cardnum" value={card.number} onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })} placeholder="4242 4242 4242 4242" inputMode="numeric" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="cardname" className="text-xs">Cardholder Name</Label>
                      <Input id="cardname" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} placeholder="Ethan Prime" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="exp" className="text-xs">Expiry</Label>
                        <Input id="exp" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} placeholder="MM/YY" maxLength={5} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="cvc" className="text-xs">CVC</Label>
                        <Input id="cvc" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} placeholder="123" inputMode="numeric" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                    Secured by 256-bit encryption. This is a simulated checkout — no real charge.
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setPhase("select")} className="flex-1">Back</Button>
                    <Button onClick={handleCheckout} className="flex-[2] gap-2 gold-gradient text-amber-950 hover:opacity-90">
                      <ShieldCheck className="h-4 w-4" /> Pay ${selected.price}
                    </Button>
                  </div>
                </div>
              )}

              {/* PROCESSING */}
              {phase === "processing" && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-emerald-400" />
                  <h3 className="mt-4 text-lg font-bold">Processing Payment…</h3>
                  <p className="text-sm text-muted-foreground">Securely contacting payment gateway</p>
                </div>
              )}

              {/* SUCCESS */}
              {phase === "success" && selected && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-8 text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full emerald-gradient"
                  >
                    <Check className="h-10 w-10 text-emerald-950" />
                  </motion.div>
                  <h3 className="mt-4 text-2xl font-black text-emerald-400 text-glow">Payment Successful!</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center justify-center gap-1 font-bold text-emerald-300">
                      <Gem className="h-4 w-4" /> {selected.gems + selected.bonus} gems added to your account
                    </span>
                  </p>
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-200">
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    You can now deploy more bots and buy premium upgrades!
                  </div>
                  <Button onClick={() => { setPhase("select"); setSelected(null); onOpenChange(false); }} className="mt-5 w-full gap-2">
                    <Zap className="h-4 w-4" /> Continue Playing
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
