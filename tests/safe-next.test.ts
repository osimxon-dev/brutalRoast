import { describe, expect, it } from "vitest";
import { safeNext } from "@/lib/safe-next";

describe("safeNext", () => {
  const report = "/roast/11111111-1111-4111-8111-111111111111";

  it("accepts a report path with a UUID", () => {
    expect(safeNext(report)).toBe(report);
  });

  it.each([
    undefined, null, "", "/roast", "/pricing", "/roast/bad-id",
    "//example.com", "https://example.com", "/\\example.com", "javascript:alert(1)",
    `${report}/`, `${report}?checkout_id=x`, `${report}#fix`, `${report}\n`,
    report.replace("/roast/", "/%72oast/"),
  ])("rejects %j", (value) => {
    expect(safeNext(value)).toBeNull();
  });
});
