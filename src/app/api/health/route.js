import { NextResponse } from "next/server";
import { dbStatus } from "../../../lib/db";
export const dynamic = "force-dynamic";
export async function GET() { return NextResponse.json({ ok: true, app: "NEXORA ERP", db: dbStatus(), time: new Date().toISOString() }); }
