import { describe, expect, it, vi } from "vitest";
import { waitForUnlock } from "@/lib/wait-for-unlock";

const fast = { intervalMs: 0 };

describe("waitForUnlock", () => {
  it("resolves unlocked on the first true", async () => {
    const check = vi.fn().mockResolvedValue(true);
    expect(await waitForUnlock(check, { signal: new AbortController().signal, ...fast })).toBe("unlocked");
    expect(check).toHaveBeenCalledTimes(1);
  });

  it("keeps going after false and after a rejection", async () => {
    const check = vi
      .fn<() => Promise<boolean>>()
      .mockResolvedValueOnce(false)
      .mockRejectedValueOnce(new Error("503"))
      .mockResolvedValueOnce(true);
    expect(await waitForUnlock(check, { signal: new AbortController().signal, ...fast })).toBe("unlocked");
    expect(check).toHaveBeenCalledTimes(3);
  });

  it("times out after exactly `attempts` calls", async () => {
    const check = vi.fn().mockResolvedValue(false);
    expect(await waitForUnlock(check, { signal: new AbortController().signal, attempts: 4, ...fast })).toBe("timeout");
    expect(check).toHaveBeenCalledTimes(4);
  });

  it("defaults to 30 attempts", async () => {
    const check = vi.fn().mockResolvedValue(false);
    expect(await waitForUnlock(check, { signal: new AbortController().signal, ...fast })).toBe("timeout");
    expect(check).toHaveBeenCalledTimes(30);
  });

  it("stops with aborted and makes no further calls once the signal aborts", async () => {
    const controller = new AbortController();
    const check = vi.fn(async () => {
      if (check.mock.calls.length === 2) controller.abort();
      return false;
    });
    expect(await waitForUnlock(check, { signal: controller.signal, ...fast })).toBe("aborted");
    expect(check).toHaveBeenCalledTimes(2);
  });

  it("is aborted at once when the signal is already aborted", async () => {
    const controller = new AbortController();
    controller.abort();
    const check = vi.fn().mockResolvedValue(true);
    expect(await waitForUnlock(check, { signal: controller.signal, ...fast })).toBe("aborted");
    expect(check).not.toHaveBeenCalled();
  });

  it("stops waiting between attempts when aborted", async () => {
    const controller = new AbortController();
    const check = vi.fn().mockResolvedValue(false);
    const result = waitForUnlock(check, { signal: controller.signal, intervalMs: 60_000 });
    await Promise.resolve();
    controller.abort();
    expect(await result).toBe("aborted");
  });
});
