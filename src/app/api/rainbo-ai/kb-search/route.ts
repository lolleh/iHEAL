import { NextResponse } from "next/server";
import { searchRainboKnowledge } from "@/lib/rainbo-ai/knowledge";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { query?: string; district?: string | null } = {};
  try { body = await req.json(); } catch {}
  const query = typeof body.query === "string" ? body.query.slice(0, 500) : "";
  const district = typeof body.district === "string" ? body.district.slice(0, 60) : null;
  if (!query.trim()) return NextResponse.json({ error: "query is required" }, { status: 400 });
  const result = searchRainboKnowledge(query, district, 3);
  return NextResponse.json({ result });
}
