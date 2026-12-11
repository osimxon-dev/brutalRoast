import { z } from "zod";

const reportPrefix = "/roast/";
const reportId = z.uuid();

export const AUTH_NEXT_COOKIE = "brutalroast-auth-next";
export const AUTH_CALLBACK_PATH = "/auth/callback";

export function safeNext(value: string | null | undefined): string | null {
  if (!value?.startsWith(reportPrefix) || value.length !== reportPrefix.length + 36) return null;
  return reportId.safeParse(value.slice(reportPrefix.length)).success ? value : null;
}
