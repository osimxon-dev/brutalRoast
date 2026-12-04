import { describe, expect, it } from "vitest";
import { supabaseOrigin } from "@/lib/supabase/url";

describe("supabaseOrigin", () => {
  it("keeps the project origin as is", () => {
    expect(supabaseOrigin("https://abc.supabase.co")).toBe("https://abc.supabase.co");
  });

  it("drops a path such as /rest/v1 or a trailing slash", () => {
    expect(supabaseOrigin("https://abc.supabase.co/rest/v1")).toBe("https://abc.supabase.co");
    expect(supabaseOrigin("https://abc.supabase.co/rest/v1/")).toBe("https://abc.supabase.co");
    expect(supabaseOrigin("https://abc.supabase.co/")).toBe("https://abc.supabase.co");
  });

  it("trims surrounding whitespace", () => {
    expect(supabaseOrigin("  https://abc.supabase.co\n")).toBe("https://abc.supabase.co");
  });

  it("returns null for missing or invalid values", () => {
    expect(supabaseOrigin(undefined)).toBeNull();
    expect(supabaseOrigin("")).toBeNull();
    expect(supabaseOrigin("not a url")).toBeNull();
  });
});
