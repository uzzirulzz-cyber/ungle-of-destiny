import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// POST /api/game/bot/collect — record a bot collection event
// Body: { botId, gold, xp }
export async function POST(req: NextRequest) {
  const { botId, gold, xp } = await req.json().catch(() => ({}));
  if (!botId) return NextResponse.json({ error: "botId required" }, { status: 400 });
  return NextResponse.json({ ok: true, botId, collected: { gold: gold || 0, xp: xp || 0 }, timestamp: Date.now() });
}
