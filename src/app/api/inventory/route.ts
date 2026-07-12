import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const [inventory, achievements, recipes] = await Promise.all([
    db.inventoryItem.findMany({ orderBy: { value: "desc" } }),
    db.achievement.findMany({ orderBy: { unlocked: "asc" } }),
    db.craftingRecipe.findMany({ orderBy: { craftTime: "asc" } }),
  ]);
  return NextResponse.json({ inventory, achievements, recipes });
}
