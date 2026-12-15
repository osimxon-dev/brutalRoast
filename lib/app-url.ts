/** Site origin. NEXT_PUBLIC_APP_URL may be set without a protocol (e.g. "example.com"). */
export function appUrl(env: Record<string, string | undefined> = process.env): string {
  const raw = env.NEXT_PUBLIC_APP_URL?.trim() || "brutalroast.vercel.app";
  return /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
}
