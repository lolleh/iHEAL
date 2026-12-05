import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_AUDIO_BYTES = 8 * 1024 * 1024;

type WorkersAiResult = { text?: string };

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid voice upload." }, { status: 400 });
  }

  const audio = form.get("audio");
  if (!(audio instanceof File)) {
    return NextResponse.json({ error: "No audio file was supplied." }, { status: 400 });
  }
  if (audio.size === 0) {
    return NextResponse.json({ error: "The voice clip is empty." }, { status: 400 });
  }
  if (audio.size > MAX_AUDIO_BYTES) {
    return NextResponse.json({ error: "Voice clip is too long. Please try a shorter message." }, { status: 413 });
  }

  let ai: { run: (model: string, input: { audio: number[] }) => Promise<WorkersAiResult> } | undefined;
  try {
    const context = await getCloudflareContext({ async: true });
    ai = (context.env as any)?.AI;
  } catch {
    ai = undefined;
  }

  if (!ai) {
    return NextResponse.json(
      { error: "Server transcription is not configured. Browser voice input is still available where supported." },
      { status: 503 },
    );
  }

  try {
    const bytes = new Uint8Array(await audio.arrayBuffer());
    const result = await ai.run("@cf/openai/whisper", { audio: [...bytes] });
    const text = String(result?.text || "").trim();
    if (!text) return NextResponse.json({ error: "No speech detected. Please try again." }, { status: 422 });
    return NextResponse.json({ text });
  } catch {
    return NextResponse.json({ error: "Server transcription failed. Please try again." }, { status: 502 });
  }
}
