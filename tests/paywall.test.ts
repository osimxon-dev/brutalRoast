import { describe, expect, it } from "vitest";
import { paywallState, type PaywallState } from "@/lib/paywall";

const cases: Array<[boolean, boolean, boolean, boolean, boolean, PaywallState]> = [
  // enabled, signedIn, isOwner, hasSolution, returning, state
  [false, true, true, false, false, "coming-soon"],
  [false, true, true, false, true, "coming-soon"],
  [false, true, false, false, false, "coming-soon"],
  [false, false, false, false, false, "coming-soon"],
  [false, true, true, true, false, "unlocked"],
  [true, true, true, false, false, "unlock"],
  [true, true, true, false, true, "confirming"],
  [true, true, true, true, false, "unlocked"],
  [true, true, true, true, true, "unlocked"],
  [true, true, false, false, false, "not-owner"],
  [true, true, false, false, true, "not-owner"],
  [true, false, false, false, false, "signed-out"],
  [true, false, false, false, true, "signed-out"],
];

describe("paywallState", () => {
  it.each(cases)(
    "enabled=%s signedIn=%s isOwner=%s hasSolution=%s returning=%s -> %s",
    (enabled, signedIn, isOwner, hasSolution, returning, state) => {
      expect(paywallState({ enabled, signedIn, isOwner, hasSolution, returning })).toBe(state);
    },
  );
});
