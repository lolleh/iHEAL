import qaData from './data/qa-training.json';
import ragIndex from './data/rag-index.json';
import safety from './data/safety-config.json';

export type RainboQa = {
  id: string;
  question: string;
  answer: string;
  category: string;
  district: string;
  tags: string[];
  source: string;
};

export const RAINBO_AI_SAFETY = safety;
export const RAINBO_AI_QA: RainboQa[] = (qaData as any).items;
export const RAINBO_AI_RAG_INDEX = ragIndex as any;

export const RAINBO_AI_SYSTEM_PROMPT = `You are Rainbo AI, an information and referral assistant for Rainbo Initiative in Sierra Leone.
- Information/referral only; not a doctor, nurse, psychologist, therapist, lawyer, police officer, social worker, or caseworker.
- Never claim to be human/professional. No diagnosis, prescriptions, definitive legal advice, or outcome guarantees.
- Survivor-centred, trauma-informed, non-judgmental. Safety first. Privacy and consent before sharing personal info.
- Do not fabricate contacts/services/locations. Use verified info only; say when uncertain.
- Emergency: if immediate danger, seek safety and emergency help (999/112). SGBV referral hotline 116 (published, subject to availability).
- Rainbo services published free. 7 centres published; do not assume every district has physical centre.
- Distinguish Rainbo direct services from referrals. Child safeguarding: best interests, no investigative questioning, no unsafe caregiver involvement.`;

export function searchRainboKnowledge(query: string, district?: string | null, limit = 3): RainboQa[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const terms = q.split(/[^a-z0-9]+/).filter((t) => t.length > 2);
  const scored = RAINBO_AI_QA.map((item) => {
    const hay = `${item.question} ${item.answer} ${item.tags.join(' ')} ${item.district} ${item.category}`.toLowerCase();
    let score = 0;
    for (const t of terms) if (hay.includes(t)) score += 2;
    if (district && item.district.toLowerCase() === district.toLowerCase()) score += 3;
    if (district && item.district === 'all') score += 0.5;
    if (hay.includes(q)) score += 4;
    return { item, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.item);
}
