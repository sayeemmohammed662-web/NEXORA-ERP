import { NextResponse } from "next/server";
import { ADMIN_EMAIL, ADMIN_PASS, tokenFor, authedUser, dbStatus, readState } from "../../../lib/db";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const user = await authedUser(req);
  return NextResponse.json(user ? { ok: true, user, db: dbStatus() } : { ok: false });
}
export async function POST(req) {
  const { email, password } = await req.json().catch(() => ({}));
  const em = (email || "").trim().toLowerCase();
  let user = null;
  if (em === ADMIN_EMAIL && password === ADMIN_PASS) user = { name: "Super Admin", email: em, role: "Super Admin" };
  else {
    try {
      const s = await readState();
      const u = (s.users || []).find((x) => (x.email || "").toLowerCase() === em && x.password === password && x.status !== "Inactive");
      if (u) user = { name: u.name, email: u.email, role: u.role, branch: u.branch };
    } catch (e) { return NextResponse.json({ ok: false, error: "Database connection failed. Check DATABASE_URL." }, { status: 500 }); }
  }
  if (!user) return NextResponse.json({ ok: false, error: "Invalid email or password" }, { status: 401 });
  const r = NextResponse.json({ ok: true, user });
  r.cookies.set("nx_auth", tokenFor(em, password), { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  return r;
}
export async function DELETE() {
  const r = NextResponse.json({ ok: true });
  r.cookies.set("nx_auth", "", { httpOnly: true, path: "/", maxAge: 0 });
  return r;
}
