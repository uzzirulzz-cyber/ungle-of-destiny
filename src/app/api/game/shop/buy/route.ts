import { NextRequest, NextResponse } from "next/server";
import { SHOP_CATALOG } from "@/app/api/game/shop/catalog/route";

export const dynamic = "force-dynamic";

// POST /api/game/shop/buy — validate a purchase
// Body: { itemId }
// Returns: { ok, item, cost, currency } — client store applies the deduction
export async function POST(req: NextRequest) {
  const { itemId } = await req.json().catch(() => ({}));
  const item = SHOP_CATALOG.find((i) => i.id === itemId);
  if (!item) return NextResponse.json({ error: "item not found" }, { status: 404 });

  return NextResponse.json({
    ok: true,
    item,
    cost: item.cost,
    currency: item.currency,
    timestamp: Date.now(),
  });
}
