import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface GemPack {
  id: string;
  gems: number;
  bonus: number;
  price: number;
  label: string;
  popular?: boolean;
  best?: boolean;
}

export const GEM_PACKS: GemPack[] = [
  { id: "pack_starter", gems: 100, bonus: 0, price: 0.99, label: "Starter" },
  { id: "pack_adventurer", gems: 550, bonus: 50, price: 4.99, label: "Adventurer", popular: true },
  { id: "pack_explorer", gems: 1200, bonus: 150, price: 9.99, label: "Explorer" },
  { id: "pack_guardian", gems: 2800, bonus: 400, price: 19.99, label: "Guardian", best: true },
  { id: "pack_warlord", gems: 6500, bonus: 1200, price: 49.99, label: "Warlord" },
  { id: "pack_destiny", gems: 14000, bonus: 3500, price: 99.99, label: "Destiny" },
];

// GET /api/game/payment — list gem packs
export async function GET() {
  return NextResponse.json({ packs: GEM_PACKS });
}

// POST /api/game/payment/checkout — simulate a payment
// Body: { packId, method }
export async function POST(req: NextRequest) {
  const { packId, method } = await req.json().catch(() => ({}));
  const pack = GEM_PACKS.find((p) => p.id === packId);
  if (!pack) return NextResponse.json({ error: "invalid pack" }, { status: 400 });

  // simulate processing delay server-side validation
  const total = pack.gems + pack.bonus;
  return NextResponse.json({
    ok: true,
    packId,
    method: method || "card",
    gemsGranted: total,
    amount: pack.price,
    currency: "USD",
    transactionId: `txn_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: Date.now(),
  });
}
