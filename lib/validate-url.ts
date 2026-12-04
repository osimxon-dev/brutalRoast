import "server-only";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { z } from "zod";

function isPrivateIPv4(ip: string): boolean {
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    a >= 224
  );
}

function isPrivateIPv6(ip: string): boolean {
  const v = ip.toLowerCase();
  if (v === "::" || v === "::1") return true;
  if (v.startsWith("::ffff:")) {
    const mapped = v.slice(7);
    return isIP(mapped) === 4 ? isPrivateIPv4(mapped) : true;
  }
  return /^(fc|fd|fe[89ab])/.test(v);
}

export function isPrivateIp(ip: string): boolean {
  const kind = isIP(ip);
  if (kind === 4) return isPrivateIPv4(ip);
  if (kind === 6) return isPrivateIPv6(ip);
  return true;
}

export const urlSchema = z
  .string()
  .trim()
  .min(1, "Enter your site address.")
  .max(2048, "That address is too long.")
  .transform((v) => (/^https?:\/\//i.test(v) ? v : `https://${v}`))
  .pipe(z.url({ protocol: /^https?$/, error: "Enter a valid site address." }));

const PRIVATE_ADDRESS = "Private and internal addresses are not allowed.";

/** Returns normalized URL string, or throws Error with a user-facing message. */
export async function assertPublicUrl(input: string): Promise<string> {
  const parsed = urlSchema.safeParse(input);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Enter a valid site address.");
  const u = new URL(parsed.data);
  if (u.username || u.password) throw new Error("The address must not contain a username or password.");

  const host = u.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error(PRIVATE_ADDRESS);
  }
  if (isIP(host)) {
    if (isPrivateIp(host)) throw new Error(PRIVATE_ADDRESS);
    return u.toString();
  }
  if (!host.includes(".")) throw new Error("Enter a full domain, like example.com.");

  let addrs: { address: string }[];
  try {
    addrs = await lookup(host, { all: true });
  } catch {
    throw new Error("We could not find that domain.");
  }
  if (addrs.length === 0 || addrs.some((a) => isPrivateIp(a.address))) {
    throw new Error(PRIVATE_ADDRESS);
  }
  return u.toString();
}
