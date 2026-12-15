/** Site origin. NEXT_PUBLIC_APP_URL may be set without a protocol (e.g. "example.com"). */
export function appUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || "brutalroast.vercel.app").trim();
  return /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
}
