import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { assertPublicUrl, isPrivateIp } from "@/lib/validate-url";

describe("assertPublicUrl", () => {
  it.each([
    "http://localhost",
    "http://localhost:3000/admin",
    "http://foo.localhost",
    "http://10.0.0.5",
    "http://192.168.1.1",
    "http://172.16.0.1",
    "http://127.0.0.1",
    "http://169.254.169.254/latest/meta-data",
    "http://[::1]",
    "http://[::ffff:10.0.0.1]",
    "http://user:pass@example.com",
    "ftp://example.com",
  ])("rejects %s", async (input) => {
    await expect(assertPublicUrl(input)).rejects.toThrow();
  });

  it("accepts a public IP literal", async () => {
    await expect(assertPublicUrl("http://8.8.8.8")).resolves.toBe("http://8.8.8.8/");
  });
});

describe("isPrivateIp", () => {
  it("flags private ranges and passes public", () => {
    expect(isPrivateIp("10.1.2.3")).toBe(true);
    expect(isPrivateIp("169.254.169.254")).toBe(true);
    expect(isPrivateIp("8.8.8.8")).toBe(false);
  });
});
