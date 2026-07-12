import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Admin credentials (server-side only — never exposed to client)
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "123playbeat";

// POST /api/admin/login — validate admin credentials
// Body: { username, password }
// Returns: { ok, token, admin } on success, { error } on failure
export async function POST(req: NextRequest) {
  const { username, password } = await req.json().catch(() => ({}));

  if (!username || !password) {
    return NextResponse.json({ error: "Username and password required" }, { status: 400 });
  }

  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  // Generate a simple session token (not JWT, but sufficient for client-side gating)
  const token = `admin_${Buffer.from(`${Date.now()}_${Math.random()}`).toString("base64").replace(/[/+=]/g, "")}`;

  return NextResponse.json({
    ok: true,
    token,
    admin: { username: ADMIN_USERNAME, role: "Super Admin" },
    timestamp: Date.now(),
  });
}
