export type WaitResult = "unlocked" | "timeout" | "aborted";

type Options = {
  signal: AbortSignal;
  /** Eng ko'pi bilan nechta tekshiruv. Standart 30. */
  attempts?: number;
  /** Tekshiruvlar orasidagi kutish, ms. Standart 2000. */
  intervalMs?: number;
};

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve();
    const done = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal.addEventListener("abort", done, { once: true });
  });
}

/**
 * To'lovdan keyin webhook kechikishi mumkin: `check` true qaytarguncha qisqa oraliqlarda takrorlaydi.
 * Rad etilgan `check` "hali emas" hisoblanadi (503 yoki tarmoq xatosi to'xtatmaydi).
 */
export async function waitForUnlock(
  check: () => Promise<boolean>,
  { signal, attempts = 30, intervalMs = 2000 }: Options,
): Promise<WaitResult> {
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (signal.aborted) return "aborted";

    let unlocked = false;
    try {
      unlocked = await check();
    } catch {
      unlocked = false;
    }

    if (signal.aborted) return "aborted";
    if (unlocked) return "unlocked";
    if (attempt < attempts - 1) await sleep(intervalMs, signal);
  }
  return "timeout";
}
