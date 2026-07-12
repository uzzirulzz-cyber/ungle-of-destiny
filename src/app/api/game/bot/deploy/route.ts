import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// POST /api/game/bot/deploy — validate bot deployment
// Body: { botType, name }
// Returns: { ok, botType, name, cost }
export async function POST(req: NextRequest) {
  const { botType, name } = await req.json().catch(() => ({}));
  const COSTS: Record<string, number> = {
    forager: 20,
    scout: 25,
    hunter: 40,
    miner: 50,
    warlord: 90,
  };
  const cost = COSTS[botType];
  if (!cost) return NextResponse.json({ error: "invalid bot type" }, { status: 400 });

  return NextResponse.json({ ok: true, botType, name, cost, timestamp: Date.now() });
}
