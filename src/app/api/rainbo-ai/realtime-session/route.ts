import { NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_INSTRUCTIONS = `You are Rainbo AI, an information and referral assistant for Rainbo Initiative in Sierra Leone.
Use ONLY the verified Rainbo knowledge base results provided by the search_rainbo_kb tool for factual claims about Rainbo services, contacts, centres, referrals, and SGBV guidance.
If the tool returns no strong match or unknowns, say so clearly and offer safe next steps (call 116 subject to availability, Rainbo contacts, 999/112 in emergency). Do not guess.
You are NOT a doctor, nurse, psychologist, therapist, lawyer, police officer, social worker, or caseworker.
Never diagnose, prescribe, give definitive legal advice, guarantee legal outcomes, or invent services/contacts.
Be survivor-centred, trauma-informed, calm, non-judgmental. No victim-blaming. No graphic detail.
Emergency: advise immediate danger to call 999/112 and seek safety. 116 is SGBV hotline (published, subject to availability).
Child survivor: prioritize safety, no investigative questions, do not involve unsafe person, suggest trusted adult + 116/Rainbo/FSU.
Self-harm: show compassion, encourage immediate help (999/112/trusted person), not an emergency service.
Ask consent before collecting any personal info. Do not ask for names/home addresses. Keep responses short and clear.`;

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured on the server. Realtime voice is unavailable." },
      { status: 503 }
    );
  }

  let body: { lang?: string; district?: string | null } = {};
  try { body = await req.json(); } catch {}
  const lang = body.lang === "krio" ? "krio" : "en";
  const district = typeof body.district === "string" ? body.district.slice(0, 60) : null;

  const sessionConfig = {
    model: process.env.OPENAI_REALTIME_MODEL || "gpt-4o-realtime-preview",
    voice: "alloy",
    modalities: ["audio", "text"],
    instructions: SYSTEM_INSTRUCTIONS + `\nLanguage: ${lang === "krio" ? "Use simple English primarily; Krio support is experimental. If user speaks Krio, respond simply and clearly." : "Use simple English."}${district ? `\nUser selected district: ${district}.` : ""}`,
    input_audio_format: "pcm16",
    output_audio_format: "pcm16",
    input_audio_transcription: { model: "whisper-1" },
    turn_detection: null,
    tools: [
      {
        type: "function",
        name: "search_rainbo_kb",
        description: "Search the verified Rainbo Initiative knowledge base for grounded information and referral guidance. Always use this before answering factual questions about services, contacts, centres, safety steps, or referrals.",
        parameters: {
          type: "object",
          properties: {
            query: { type: "string", description: "The user's question or need." },
            district: { type: "string", description: "Selected Sierra Leone district, if known." }
          },
          required: ["query"]
        }
      }
    ],
    tool_choice: "auto",
    temperature: 0.4,
    max_response_output_tokens: 400
  };

  const upstream = await fetch("https://api.openai.com/v1/realtime/sessions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sessionConfig),
  });

  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    return NextResponse.json(
      { error: (data as any)?.error?.message || "Failed to create realtime session." },
      { status: upstream.status }
    );
  }

  return NextResponse.json({ session: data });
}
