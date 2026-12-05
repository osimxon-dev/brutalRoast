// Login/sign up sahifasiga URL orqali faqat kod uzatiladi (?error=invalid_credentials).
// Matn shu yerda belgilanadi: aks holda har kim ?error=<istalgan matn> havolasi bilan
// bizning sahifamizda soxta xabar ko'rsata oladi (content spoofing).

export const AUTH_ERRORS = {
  invalid_input: "Enter a valid email and a password of at least 8 characters.",
  invalid_credentials: "Wrong email or password.",
  email_not_confirmed: "Confirm your email first. Check your inbox for the link.",
  user_exists: "An account with this email already exists. Sign in instead.",
  weak_password: "Choose a stronger password.",
  rate_limited: "Too many attempts. Try again in a few minutes.",
  google_failed: "Google sign-in failed. Please try again.",
  link_invalid: "This link has expired or was already used. If you already confirmed your email, just sign in.",
  signup_failed: "Could not create your account. Please try again.",
  email_invalid: "Supabase rejected this email address. Use a real email address.",
  signup_disabled: "Sign-up is currently disabled.",
  unavailable: "Sign-in is temporarily unavailable. Please try again later.",
} as const;

export const AUTH_NOTICES = {
  check_email: "Check your email. We sent you a confirmation link.",
  sign_in_to_roast: "Sign in to roast your site.",
} as const;

export type AuthErrorCode = keyof typeof AUTH_ERRORS;
export type AuthNoticeCode = keyof typeof AUTH_NOTICES;

function lookup<T extends Record<string, string>>(table: T, code: string | undefined): string | undefined {
  // Object.hasOwn: "toString" kabi prototip kalitlari matn bo'lib chiqmasligi uchun.
  return code && Object.hasOwn(table, code) ? table[code] : undefined;
}

export const authErrorText = (code?: string) => lookup(AUTH_ERRORS, code);
export const authNoticeText = (code?: string) => lookup(AUTH_NOTICES, code);

/** Supabase AuthError kodini bizning kodga o'giradi. */
export function fromSupabaseError(code: string | undefined, fallback: AuthErrorCode): AuthErrorCode {
  switch (code) {
    case "invalid_credentials":
      return "invalid_credentials";
    case "email_not_confirmed":
      return "email_not_confirmed";
    case "user_already_exists":
    case "email_exists":
      return "user_exists";
    case "weak_password":
      return "weak_password";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "rate_limited";
    case "email_address_invalid":
      return "email_invalid";
    case "signup_disabled":
      return "signup_disabled";
    default:
      return fallback;
  }
}
