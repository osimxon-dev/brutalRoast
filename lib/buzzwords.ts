/**
 * Sarlavhadagi bo'sh, hamma ishlatadigan so'zlarni topadigan oddiy tekshiruv.
 * Bu AI emas: faqat so'zlarni sanaydi. To'liq roast butun sahifani o'qiydi.
 */

const NOTES: Record<string, string> = {
  "future of work": "whose future?",
  "next level": "which level?",
  "all-in-one": "one what?",
  "ai-powered": "so is everyone",
  "state-of-the-art": "show it",
  "best-in-class": "says who?",
  "world-class": "says who?",
  "end-to-end": "of what?",
  "cutting-edge": "dated already",
  "cutting edge": "dated already",
  "next-gen": "dated already",
  "next-generation": "dated already",
  "game-changing": "prove it",
  "game changer": "prove it",
  "game-changer": "prove it",
  "blazing fast": "how fast?",
  revolutionizing: "what changes?",
  revolutionize: "what changes?",
  revolutionary: "what changes?",
  seamless: "says who?",
  seamlessly: "says who?",
  synergy: "delete this",
  innovative: "show, don't tell",
  leverage: "use",
  empower: "help how?",
  empowering: "help how?",
  platform: "doing what?",
  solution: "to which problem?",
  solutions: "to which problem?",
  unlock: "open what?",
  transform: "into what?",
  transforming: "into what?",
  streamline: "cut what?",
  robust: "vague",
  scalable: "vague",
  disrupt: "prove it",
  disruptive: "prove it",
  supercharge: "by how much?",
  effortless: "really?",
  effortlessly: "really?",
  holistic: "vague",
  paradigm: "delete this",
  reimagine: "how?",
  reimagined: "how?",
  elevate: "to what?",
  unleash: "unleash what?",
  harness: "use",
  ecosystem: "vague",
  frictionless: "says who?",
  powerful: "show it",
  smart: "how?",
  journey: "vague",
};

const PHRASES = Object.keys(NOTES).sort((a, b) => b.length - a.length);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERN = new RegExp(`(?<![\\w-])(${PHRASES.map(escape).join("|")})(?![\\w-])`, "gi");

export type Piece = { text: string; note?: string };

export type HeadlineCheck = {
  pieces: Piece[];
  buzzwords: string[];
  words: number;
  hasNumber: boolean;
  score: number;
  verdict: string;
};

export function checkHeadline(input: string): HeadlineCheck {
  const text = input.slice(0, 200);
  const pieces: Piece[] = [];
  const buzzwords: string[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    const start = m.index ?? 0;
    if (start > last) pieces.push({ text: text.slice(last, start) });
    pieces.push({ text: m[0], note: NOTES[m[0].toLowerCase()] });
    buzzwords.push(m[0].toLowerCase());
    last = start + m[0].length;
  }
  if (last < text.length) pieces.push({ text: text.slice(last) });

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const hasNumber = /\d/.test(text);

  let score = 10 - buzzwords.length * 1.6;
  if (words > 12) score -= 1.5;
  if (words > 0 && words < 3) score -= 2;
  if (!hasNumber) score -= 0.5;
  score = words === 0 ? 0 : Math.round(Math.min(10, Math.max(1, score)) * 10) / 10;

  let verdict = "Type a headline";
  if (words > 0) {
    if (buzzwords.length >= 3) verdict = "Buzzword soup";
    else if (buzzwords.length > 0) verdict = "Says less than it thinks";
    else if (words > 12) verdict = "Clear, but too long";
    else verdict = hasNumber ? "Concrete. Keep it" : "Clean. A number would help";
  }

  return { pieces, buzzwords, words, hasNumber, score, verdict };
}
