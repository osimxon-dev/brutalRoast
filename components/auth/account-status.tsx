import Link from "next/link";
import { signOut } from "@/app/auth/actions";
import { getCurrentUser } from "@/lib/supabase/auth-server";
import { AccountMenu } from "@/components/auth/account-menu";

type Variant = "page" | "header" | "menu";

const headerLink =
  "inline-flex min-h-11 items-center rounded-full px-3 text-[0.8125rem] text-fg/80 transition-colors hover:text-fg";
const textLink = "text-link hover:underline underline-offset-4";

/** Tizimga kirmagan holat. Suspense fallback sifatida ham ishlatiladi. */
export function SignInLink({ variant = "page" }: { variant?: Variant }) {
  if (variant === "header") {
    return (
      <Link href="/login" className={headerLink}>
        Sign in
      </Link>
    );
  }
  if (variant === "menu") {
    return (
      <p className="text-lg text-fg2">
        <Link href="/login" className={`${textLink} inline-flex min-h-11 items-center`}>
          Sign in
        </Link>{" "}
        or{" "}
        <Link href="/signup" className={`${textLink} inline-flex min-h-11 items-center`}>
          create an account
        </Link>
      </p>
    );
  }
  return (
    <p className="text-[0.9375rem] text-fg2">
      <Link href="/login" className={textLink}>
        Sign in
      </Link>{" "}
      or{" "}
      <Link href="/signup" className={textLink}>
        create a free account
      </Link>{" "}
      to roast your page.
    </p>
  );
}

// Server komponent: cookie o'qiydi, shuning uchun chaqiruvchi uni <Suspense> ichiga o'rashi kerak (cacheComponents).
export async function AccountStatus({ variant = "page" }: { variant?: Variant }) {
  const user = await getCurrentUser();
  if (!user) return <SignInLink variant={variant} />;

  // Header va mobil menyuda email ko'rsatilmaydi: faqat akkaunt menyusi / "Sign out".
  if (variant === "header") return <AccountMenu action={signOut} />;

  if (variant === "menu") {
    return (
      <form action={signOut} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg text-fg2">
        <span>Signed in</span>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-fg transition-colors hover:bg-bg2"
        >
          Sign out
        </button>
      </form>
    );
  }

  const email = user.email ?? "your account";

  return (
    <form action={signOut} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem] text-fg2">
      <span className="min-w-0 truncate">Signed in as {email}</span>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-fg transition-colors hover:bg-bg2"
      >
        Sign out
      </button>
    </form>
  );
}
