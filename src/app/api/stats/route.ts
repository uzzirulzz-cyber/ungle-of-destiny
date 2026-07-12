import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /api/stats — admin dashboard aggregate stats + analytics chart data
export async function GET() {
  const [players, missions, bugs, servers, transactions, activePlayers, bannedPlayers, newPlayers] = await Promise.all([
    db.player.count(),
    db.mission.count(),
    db.bugReport.count({ where: { status: { in: ["open", "in_progress"] } } }),
    db.serverStatus.findMany(),
    db.transaction.findMany(),
    db.player.count({ where: { online: true } }),
    db.player.count({ where: { status: "banned" } }),
    db.player.findMany({ where: { joinedAt: { gte: new Date(Date.now() - 30 * 86400000) } } }),
  ]);

  const revenue = transactions
    .filter((t) => t.currency === "gem" && t.type === "purchase")
    .reduce((sum, t) => sum + t.amount, 0);

  const days = 14;
  const dau: { day: string; users: number }[] = [];
  const sessions: { day: string; minutes: number }[] = [];
  const retention: { day: string; rate: number }[] = [];
  const crashes: { day: string; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const base = 4200 + Math.round(Math.sin(i / 2) * 600);
    const noise = Math.round((Math.random() - 0.5) * 300);
    dau.push({ day: label, users: Math.max(2800, base + noise) });
    sessions.push({ day: label, minutes: 38 + Math.round(Math.cos(i / 3) * 8) + Math.round(Math.random() * 4) });
    retention.push({ day: label, rate: 62 + Math.round(Math.sin(i / 2.5) * 6) + Math.round(Math.random() * 3) });
    crashes.push({ day: label, count: Math.max(0, Math.round(Math.cos(i / 2) * 5) + 6 + Math.round(Math.random() * 4)) });
  }

  const regionDistribution = [
    { name: "North America", value: 38 },
    { name: "Europe", value: 27 },
    { name: "Asia", value: 24 },
    { name: "South America", value: 7 },
    { name: "Oceania", value: 4 },
  ];

  const levelDistribution = [
    { level: "1-10", count: 18420 },
    { level: "11-20", count: 12380 },
    { level: "21-30", count: 8240 },
    { level: "31-40", count: 4120 },
    { level: "41-50", count: 1680 },
    { level: "51+", count: 540 },
  ];

  return NextResponse.json({
    totals: {
      players,
      activePlayers,
      newThisMonth: newPlayers.length,
      revenue: Math.round(revenue * 100) / 100,
      onlineServers: servers.filter((s) => s.status === "online").length,
      totalServers: servers.length,
      openBugs: bugs,
      bannedPlayers,
    },
    series: { dau, sessions, retention, crashes },
    distributions: { region: regionDistribution, level: levelDistribution },
    servers,
  });
}
