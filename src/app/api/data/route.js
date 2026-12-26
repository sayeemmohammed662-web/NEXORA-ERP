import { NextResponse } from "next/server";
import { readState, writeState, authedUser } from "../../../lib/db";
import { seedState } from "../../../lib/seed";
export const dynamic = "force-dynamic";
const dbError = (e) => { console.error("db", e && e.message); return NextResponse.json({ error: "Database connection failed. Check DATABASE_URL on the server; your data is not lost." }, { status: 500 }); };
export async function GET(req) {
  if (!(await authedUser(req))) return NextResponse.json({ error: "Please log in" }, { status: 401 });
  try { return NextResponse.json(await readState()); } catch (e) { return dbError(e); }
}
export async function POST(req) {
  const user = await authedUser(req);
  if (!user) return NextResponse.json({ error: "Please log in" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  try {
    if (body.__reset) {
      if (!["Super Admin", "Business Owner"].includes(user.role)) return NextResponse.json({ error: "Only Super Admin / Business Owner can reset" }, { status: 403 });
      const s = seedState(); await writeState(s); return NextResponse.json(s);
    }
    if (!Array.isArray(body.products) || !body.company) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    await writeState(body);
    return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (e) { return dbError(e); }
}
