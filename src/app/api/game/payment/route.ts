import { NextResponse } from "next/server";
import { GEM_PACKS } from "./checkout/route";

export const dynamic = "force-dynamic";

// GET /api/game/payment — list gem packs
export async function GET() {
  return NextResponse.json({ packs: GEM_PACKS });
}
