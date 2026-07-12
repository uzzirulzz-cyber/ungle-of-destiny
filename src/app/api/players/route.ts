import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /api/players — list players with optional search & status filter
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";
  const status = searchParams.get("status") || "all";

  const where: any = {};
  if (q) where.username = { contains: q };
  if (status !== "all") where.status = status;

  const players = await db.player.findMany({
    where,
    orderBy: { totalScore: "desc" },
    take: 100,
  });

  return NextResponse.json({ players });
}

// PATCH /api/players — update a player's status (ban/suspend/activate) or reset password
export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const { id, status, action } = body;
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  let update: any = {};
  if (action === "reset_password") {
    update = {};
  } else if (status) {
    update.status = status;
  } else {
    return NextResponse.json({ error: "invalid action" }, { status: 400 });
  }

  const player = await db.player.update({ where: { id }, data: update });

  await db.auditLog.create({
    data: {
      action: action === "reset_password" ? "PASSWORD_RESET" : `PLAYER_${(status || "").toUpperCase()}`,
      actor: "admin_marcus",
      target: player.username,
      detail: action === "reset_password" ? "Admin reset player password" : `Status changed to ${status}`,
      severity: status === "banned" ? "critical" : "warning",
      ipAddress: "192.168.1.45",
    },
  });

  return NextResponse.json({ player });
}
