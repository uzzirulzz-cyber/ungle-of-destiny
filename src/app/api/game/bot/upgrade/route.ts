import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// POST /api/game/bot/upgrade — validate a bot upgrade
// Body: { botId, level }
// Returns: { ok, cost } cost scales with current level
export async function POST(req: NextRequest) {
  const { botId, level } = await req.json().catch(() => ({}));
  if (!botId) return NextResponse.json({ error: "botId required" }, { status: 400 });
  const lvl = level || 1;
  if (lvl >= 10) return NextResponse.json({ error: "max level" }, { status: 400 });
  const cost = Math.round(1200 * Math.pow(1.6, lvl - 1));
  return NextResponse.json({ ok: true, botId, cost, newLevel: lvl + 1, timestamp: Date.now() });
}
