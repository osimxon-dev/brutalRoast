/**
 * C5: vision va validatsiya sinovi. 5 sayt x 4 nomzod = 20 qator -> scripts/eval-results.csv
 *
 * Ishga tushirish (kalitlar kerak, haqiqiy so'rovlar yuboriladi va pul sarflanadi):
 *   npx vitest run --config scripts/vitest.eval.config.ts
 *
 * Xavfsiz tekshiruv (tarmoq yo'q, faqat sozlama va reja ko'rsatiladi):
 *   EVAL_DRY_RUN=1 npx vitest run --config scripts/vitest.eval.config.ts
 *
 * Kalitlar `.env.local` dan o'qiladi: GEMINI_API_KEY, EXPERIENTIAL_API_KEY, (ixtiyoriy) MICROLINK_API_KEY.
 * Skript kalit qiymatlarini hech qachon chop etmaydi va CSV ga yozmaydi.
 * Saytlar: EVAL_SITES="https://a.com,https://b.com,..." bilan almashtiriladi (plan 5 ta so'raydi).
 */
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { createExperientialProvider } from "@/lib/providers/experiential";
import { createGeminiProvider } from "@/lib/providers/gemini";
import type { ProviderInput, ProviderOutput, RoastProvider } from "@/lib/providers/types";
import { generateRoastWith } from "@/lib/roast-generate";
import { scrapeSite, type ScrapeResult } from "@/lib/microlink";

// .env.local o'qiladi. Next'ning loadEnvConfig NODE_ENV=test (vitest) da .env.local ni o'tkazib yuboradi,
// shuning uchun Node'ning o'zi ishlatiladi. Muhitda allaqachon berilgan qiymatlarni almashtirmaydi.
const ENV_FILE = path.resolve(process.cwd(), ".env.local");
if (existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);

const DEFAULT_SITES = [
  "https://stripe.com",
  "https://linear.app",
  "https://basecamp.com",
  "https://www.craigslist.org",
  "https://www.notion.com",
];

const OUT_FILE = path.resolve(process.cwd(), "scripts/eval-results.csv");

const CSV_COLUMNS = [
  "model",
  "provider",
  "site",
  "validation_passed",
  "response_ms",
  "calls",
  "image_sent",
  "image_accepted",
  "est_cost_usd",
  "error",
] as const;

type Row = Record<(typeof CSV_COLUMNS)[number], string | number | boolean>;

type Candidate = { label: string; provider: RoastProvider };

/**
 * Nomzodlar. Gemini: joriy to'g'ridan-to'g'ri yo'l (createGeminiProvider standarti; CSV ga haqiqiy yuborilgan
 * apiId yoziladi). Gateway modellari vision=true bilan quriladi, aks holda adapter rasmni jimgina tashlab
 * yuboradi va "rasm qabul qilindi" ustuni ma'nosiz bo'lib qoladi.
 */
function candidates(): Candidate[] {
  return [
    { label: "gemini-direct", provider: createGeminiProvider() },
    { label: "claude-sonnet-5.5", provider: createExperientialProvider("claude-sonnet-5.5", { supportsVision: true }) },
    { label: "gpt-6.1-sol", provider: createExperientialProvider("gpt-6.1-sol", { supportsVision: true }) },
    { label: "gemini-4-argon", provider: createExperientialProvider("gemini-4-argon", { supportsVision: true }) },
  ];
}

/** Sozlama tekshiruvi: tarmoqqa chiqishdan oldin. Qaytariladigan matnda kalit qiymati yo'q. */
function preflight(cands: Candidate[]): string[] {
  const problems: string[] = [];
  for (const c of cands) {
    const missing = c.provider.missingConfig();
    if (missing) problems.push(`${c.label}: ${missing}`);
  }
  return problems;
}

/** Xato matnidan env'dagi sir qiymatlarini olib tashlaydi (log va CSV ga tushmasin). */
function redact(text: string): string {
  let out = text;
  for (const name of ["GEMINI_API_KEY", "EXPERIENTIAL_API_KEY", "MICROLINK_API_KEY", "SUPABASE_SERVICE_ROLE_KEY"]) {
    const v = process.env[name];
    if (v && v.length >= 8) out = out.split(v).join("[redacted]");
  }
  return out.replace(/\s+/g, " ").slice(0, 200);
}

function csvCell(v: string | number | boolean): string {
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function toCsv(rows: Row[]): string {
  const lines = [CSV_COLUMNS.join(",")];
  for (const r of rows) lines.push(CSV_COLUMNS.map((c) => csvCell(r[c])).join(","));
  return lines.join("\n") + "\n";
}

/** Provayderni o'raydi: rasm yuborildimi, nechta chaqiriq bo'ldi va rasmli chaqiriq xatosiz tugadimi. */
function observe(provider: RoastProvider) {
  const seen = { calls: 0, imageSent: false, imageOkCalls: 0 };
  const wrapped: RoastProvider = {
    ...provider,
    async generate(input: ProviderInput, signal?: AbortSignal): Promise<ProviderOutput> {
      seen.calls++;
      const withImage = Boolean(input.image) && provider.supportsVision;
      if (withImage) seen.imageSent = true;
      const out = await provider.generate(input, signal);
      if (withImage) seen.imageOkCalls++;
      return out;
    },
  };
  return { wrapped, seen };
}

async function runOne(c: Candidate, site: string, scraped: ScrapeResult): Promise<Row> {
  const { wrapped, seen } = observe(c.provider);
  const started = Date.now();
  let passed = false;
  let error = "";
  try {
    await generateRoastWith(wrapped, site, scraped);
    passed = true;
  } catch (e) {
    error = redact(e instanceof Error ? `${e.name}: ${e.message}` : String(e));
  }
  return {
    model: c.provider.apiId,
    provider: c.provider.name,
    site,
    validation_passed: passed,
    response_ms: Date.now() - started,
    calls: seen.calls,
    image_sent: seen.imageSent,
    // Rasm yuborilgan va provayder kamida bitta rasmli chaqiriqni xatosiz qabul qilgan.
    image_accepted: seen.imageSent && seen.imageOkCalls > 0,
    // Provayder javobida usage yo'q va interfeys kengaytirilmagan: narx usage sahifasidan qo'lda to'ldiriladi.
    est_cost_usd: "",
    error,
  };
}

describe("eval-models", () => {
  it("runs the vision and validation eval", async () => {
    const sites = (process.env.EVAL_SITES ? process.env.EVAL_SITES.split(",") : DEFAULT_SITES)
      .map((s) => s.trim())
      .filter(Boolean);
    const cands = candidates();
    const dry = process.env.EVAL_DRY_RUN === "1";

    console.log(
      `[eval] ${cands.length} candidates x ${sites.length} sites = ${cands.length * sites.length} rows` +
        (dry ? " (DRY RUN: no network)" : ""),
    );
    for (const c of cands) console.log(`[eval] candidate ${c.label} -> ${c.provider.name}/${c.provider.apiId}`);

    const problems = preflight(cands);
    if (problems.length > 0) {
      console.error(`[eval] preflight failed, nothing was sent:\n  ${problems.join("\n  ")}`);
      console.error("[eval] put the keys in .env.local (never commit them), then run again.");
    }
    expect(problems, "preflight: missing configuration").toEqual([]);

    if (dry) {
      console.log("[eval] preflight ok. Dry run ends here; scripts/eval-results.csv was not written.");
      return;
    }

    const rows: Row[] = [];
    for (const site of sites) {
      let scraped: ScrapeResult;
      try {
        scraped = await scrapeSite(site);
      } catch (e) {
        const error = redact(`scrape failed: ${e instanceof Error ? e.message : String(e)}`);
        console.error(`[eval] ${site}: ${error}`);
        for (const c of cands) {
          rows.push({
            model: c.provider.apiId,
            provider: c.provider.name,
            site,
            validation_passed: false,
            response_ms: 0,
            calls: 0,
            image_sent: false,
            image_accepted: false,
            est_cost_usd: "",
            error,
          });
        }
        continue;
      }
      for (const c of cands) {
        const row = await runOne(c, site, scraped);
        rows.push(row);
        console.log(
          `[eval] ${c.label} ${site} valid=${row.validation_passed} ${row.response_ms}ms image_accepted=${row.image_accepted}`,
        );
      }
    }

    writeFileSync(OUT_FILE, toCsv(rows));
    console.log(`[eval] wrote ${rows.length} rows to scripts/eval-results.csv`);
  });
});
