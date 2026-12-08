import { type KnowledgeEntry, knowledge } from "@/data/knowledge";

export interface Reply {
  text: string;
  chips?: readonly string[];
  /** Offer a WhatsApp hand-over. */
  handover: boolean;
}

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `;

/** Exact word, plural, or one typo in longer words. */
function similar(a: string, b: string): boolean {
  if (a === b || a === `${b}s` || b === `${a}s`) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (x: string, skip: number) => x.slice(i + skip);
  return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1);
}

function score(input: string, entry: KnowledgeEntry): number {
  const words = input.trim().split(" ");
  return entry.keywords.reduce((total, keyword) => {
    const key = normalise(keyword).trim();
    if (key.includes(" ")) return total + (input.includes(` ${key} `) ? 4 : 0);
    return total + (words.some((w) => similar(w, key)) ? 2 : 0);
  }, 0);
}

const SMALL_TALK = new Set(["greeting", "thanks"]);
const HANDOVER = new Set(["contact", "booking", "location", "cancellation", "payment", "timing"]);

export function answer(question: string): Reply {
  const input = normalise(question);
  const best = knowledge
    .map((entry) => ({ entry, points: score(input, entry) }))
    .filter((r) => r.points > 0)
    // Greetings and thanks lose to any real topic.
    .map((r) => (SMALL_TALK.has(r.entry.id) ? { ...r, points: 1 } : r))
    .sort((a, b) => b.points - a.points)[0]?.entry;

  if (!best) {
    return {
      text: "I don't have a reliable answer for that. We'll confirm on call or WhatsApp.",
      chips: ["Packages", "Stays", "Contact details"],
      handover: true,
    };
  }
  return { text: best.answer, chips: best.chips, handover: HANDOVER.has(best.id) };
}
