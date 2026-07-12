import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const [announcements, transactions, auditLogs, servers, bugs] = await Promise.all([
    db.announcement.findMany({ orderBy: { createdAt: "desc" } }),
    db.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    db.auditLog.findMany({ orderBy: { timestamp: "desc" }, take: 50 }),
    db.serverStatus.findMany(),
    db.bugReport.findMany({ orderBy: { createdAt: "desc" } }),
  ]);
  return NextResponse.json({ announcements, transactions, auditLogs, servers, bugs });
}
