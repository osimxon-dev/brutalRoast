import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { signIn, signInWithGoogle, signUp } from "@/app/auth/actions";
import { GET } from "@/app/auth/callback/route";
import { AUTH_NEXT_COOKIE } from "@/lib/safe-next";

const origin = "https://preview.example.com";
const report = "/roast/11111111-1111-4111-8111-111111111111";
const mocks = vi.hoisted(() => ({
  signInWithPassword: vi.fn(),
  signInWithOAuth: vi.fn(),
  signUp: vi.fn(),
  exchangeCodeForSession: vi.fn(),
  setCookie: vi.fn(),
  redirect: vi.fn((url: string): never => { throw new Error(url); }),
}));

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ origin }),
  cookies: async () => ({ set: mocks.setCookie }),
}));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("@/lib/supabase/auth-server", () => ({
  createAuthClient: async () => ({ auth: mocks }),
  getPublishableKey: () => null,
}));

function form(next: string) {
  const data = new FormData();
  data.set("next", next);
  data.set("email", "sample@example.com");
  data.set("password", "test-password");
  return data;
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.signInWithPassword.mockResolvedValue({ error: null });
  mocks.signInWithOAuth.mockResolvedValue({ error: null, data: { url: "https://auth.example.com/authorize" } });
  mocks.signUp.mockResolvedValue({ error: null, data: { session: null } });
  mocks.exchangeCodeForSession.mockResolvedValue({ error: null });
});

describe("auth return destination", () => {
  it.each([[report, report], ["https://example.com", "/roast"]])(
    "validates the submitted email-login return path",
    async (next, expected) => {
      await expect(signIn(form(next))).rejects.toThrow(expected);
      expect(mocks.redirect).toHaveBeenCalledWith(expected);
    },
  );

  it("keeps the report destination on an invalid password", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { code: "invalid_credentials" } });
    await expect(signIn(form(report))).rejects.toThrow("/login");
    const location = new URL(mocks.redirect.mock.calls[0][0], origin);
    expect(location.searchParams.get("next")).toBe(report);
  });

  it("keeps the exact OAuth callback URL and remembers the validated report", async () => {
    await expect(signInWithGoogle(form(report))).rejects.toThrow("https://auth.example.com/authorize");
    expect(mocks.signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: { redirectTo: origin + "/auth/callback" },
    });
    expect(mocks.setCookie).toHaveBeenCalledWith(AUTH_NEXT_COOKIE, report, expect.objectContaining({
      path: "/auth/callback", httpOnly: true, sameSite: "lax", secure: true,
    }));
  });

  it("preserves the report through signup confirmation", async () => {
    await expect(signUp(form(report))).rejects.toThrow("/login?message=check_email");
    expect(mocks.signUp).toHaveBeenCalledWith(expect.objectContaining({
      options: { emailRedirectTo: origin + "/auth/callback" },
    }));
    expect(mocks.setCookie).toHaveBeenCalledWith(AUTH_NEXT_COOKIE, report, expect.anything());
  });

  it("uses and clears the callback cookie once the session is exchanged", async () => {
    const request = new NextRequest(origin + "/auth/callback?code=test-code", {
      headers: { cookie: AUTH_NEXT_COOKIE + "=" + encodeURIComponent(report) },
    });
    const response = await GET(request);
    expect(response.headers.get("location")).toBe(origin + report);
    expect(response.headers.get("set-cookie")).toContain("Max-Age=0");
  });

  it("rejects an external callback return destination", async () => {
    const url = new URL("/auth/callback?code=test-code", origin);
    url.searchParams.set("next", "https://example.com");
    const response = await GET(new NextRequest(url));
    expect(response.headers.get("location")).toBe(origin + "/roast");
  });
});
