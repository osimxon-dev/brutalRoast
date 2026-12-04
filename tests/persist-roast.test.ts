import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";

import { INSERT_ATTEMPTS, persistRoast, type RoastRow } from "@/lib/persist-roast";

type Result = { error: { code?: string; message: string } | null };

// Sintetik fake: har bir jadval uchun insert natijalarini ketma-ket qaytaradi.
function fakeDb(results: Record<string, Result[] | (() => Promise<Result>)>) {
  const calls: Record<string, unknown[]> = {};
  const db = {
    from(table: string) {
      return {
        insert: async (row: unknown) => {
          (calls[table] ??= []).push(row);
          const script = results[table];
          if (typeof script === "function") return script();
          const next = script?.shift();
          return next ?? { error: null };
        },
      };
    },
  };
  return { db: db as unknown as SupabaseClient, calls };
}

const row: RoastRow = {
  id: "11111111-1111-4111-8111-111111111111",
  user_id: "22222222-2222-4222-8222-222222222222",
  url: "https://example.com/",
  screenshot_url: null,
  score: 4.2,
  ai_data: {} as RoastRow["ai_data"],
  flagged: false,
};

describe("persistRoast", () => {
  it("returns ok on first successful insert without touching error_log", async () => {
    const { db, calls } = fakeDb({ roasts: [{ error: null }] });
    await expect(persistRoast(db, row, "req-1", { retryDelayMs: 0 })).resolves.toEqual({ ok: true });
    expect(calls.roasts).toHaveLength(1);
    expect(calls.error_log).toBeUndefined();
  });

  it("retries once after a transient insert error and succeeds", async () => {
    const { db, calls } = fakeDb({
      roasts: [{ error: { code: "08006", message: "connection reset" } }, { error: null }],
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(persistRoast(db, row, "req-2", { retryDelayMs: 0 })).resolves.toEqual({ ok: true });
    expect(calls.roasts).toHaveLength(2);
    expect(calls.error_log).toBeUndefined();
  });

  it("treats a duplicate id (unique violation) as success, so retries never double-insert", async () => {
    const { db, calls } = fakeDb({ roasts: [{ error: { code: "23505", message: "duplicate key" } }] });
    await expect(persistRoast(db, row, "req-3", { retryDelayMs: 0 })).resolves.toEqual({ ok: true });
    expect(calls.roasts).toHaveLength(1);
  });

  it("saves the result to error_log when every insert attempt fails", async () => {
    const { db, calls } = fakeDb({
      roasts: [
        { error: { message: "down 1" } },
        { error: { message: "down 2" } },
      ],
      error_log: [{ error: null }],
    });
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const result = await persistRoast(db, row, "req-4", { retryDelayMs: 0 });

    expect(result).toEqual({ ok: false, message: "down 2" });
    expect(calls.roasts).toHaveLength(INSERT_ATTEMPTS);
    expect(calls.error_log).toHaveLength(1);
    expect(calls.error_log[0]).toMatchObject({
      request_id: "req-4",
      kind: "roast_insert_failed",
      url: row.url,
      payload: row,
    });
    errSpy.mockRestore();
  });

  it("does not throw when error_log is also unavailable, and logs the result with request_id", async () => {
    const { db } = fakeDb({
      roasts: () => Promise.resolve({ error: { message: "down" } }),
      error_log: () => Promise.reject(new Error("table missing")),
    });
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const result = await persistRoast(db, row, "req-5", { retryDelayMs: 0 });

    expect(result.ok).toBe(false);
    const logged = errSpy.mock.calls.map((args) => args.join(" ")).join("\n");
    expect(logged).toContain("UNSAVED_RESULT request_id=req-5");
    errSpy.mockRestore();
  });
});
