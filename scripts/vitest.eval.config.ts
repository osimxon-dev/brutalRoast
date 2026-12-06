import { defineConfig } from "vitest/config";
import path from "node:path";

// Faqat eval skripti uchun: `npx vitest run --config scripts/vitest.eval.config.ts`.
// `npm test` bu konfigni ishlatmaydi (asosiy vitest.config.ts faqat tests/ ni oladi).
export default defineConfig({
  resolve: {
    alias: {
      "server-only": path.resolve(__dirname, "server-only-stub.ts"),
      "@": path.resolve(__dirname, ".."),
    },
  },
  test: {
    include: ["scripts/eval-models.ts"],
    testTimeout: 30 * 60_000,
    fileParallelism: false,
  },
});
