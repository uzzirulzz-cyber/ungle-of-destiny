import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const messages = await db.chatMessage.findMany({
    orderBy: { timestamp: "asc" },
    take: 100,
  });
  return NextResponse.json({ messages });
}

export async function POST(req: NextRequest) {
  const { playerName, avatar, message, channel } = await req.json();
  if (!message?.trim()) return NextResponse.json({ error: "empty message" }, { status: 400 });
  const msg = await db.chatMessage.create({
    data: {
      playerName: playerName || "EthanPrime",
      avatar: avatar || "🧭",
      message: message.trim().slice(0, 280),
      channel: channel || "global",
    },
  });
  return NextResponse.json({ message: msg });
}
