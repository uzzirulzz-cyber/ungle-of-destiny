import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const players = await db.player.findMany({
    where: { status: "active" },
    orderBy: { totalScore: "desc" },
    take: 50,
    select: {
      id: true,
      username: true,
      level: true,
      totalScore: true,
      country: true,
      avatar: true,
      playtimeHours: true,
      online: true,
    },
  });
  const leaderboard = players.map((p, i) => ({ ...p, rank: i + 1 }));
  return NextResponse.json({ leaderboard });
}
