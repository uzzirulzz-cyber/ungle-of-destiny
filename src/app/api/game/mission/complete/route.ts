import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// POST /api/game/mission/complete — validate a mission completion
// Body: { missionId, missionName, difficulty }
// Returns: { ok, rewards: { gold, xp } } — the client store applies them
export async function POST(req: NextRequest) {
  const { missionId, missionName, difficulty } = await req.json().catch(() => ({}));
  if (!missionId) return NextResponse.json({ error: "missionId required" }, { status: 400 });

  // Reward table by difficulty (server-authoritative)
  const REWARDS: Record<string, { gold: number; xp: number }> = {
    easy: { gold: 280, xp: 420 },
    normal: { gold: 650, xp: 900 },
    hard: { gold: 1450, xp: 1900 },
    extreme: { gold: 3200, xp: 4200 },
  };
  const base = REWARDS[difficulty] || REWARDS.normal;

  // small random variance ±10%
  const variance = (n: number) => Math.round(n * (0.9 + Math.random() * 0.2));
  const rewards = { gold: variance(base.gold), xp: variance(base.xp) };

  return NextResponse.json({
    ok: true,
    missionId,
    missionName,
    rewards,
    timestamp: Date.now(),
  });
}
