import Link from "next/link";
import { signOut } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/supabase/auth-server";

// Server komponent: cookie o'qiydi, shuning uchun chaqiruvchi uni <Suspense> ichiga o'rashi kerak (cacheComponents).
export async function AccountStatus() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <p className="mt-6 text-sm text-fg2">
        <Link href="/login" className="font-semibold text-fg underline decoration-brand decoration-2 underline-offset-4">
          Sign in
        </Link>{" "}
        or{" "}
        <Link href="/signup" className="font-semibold text-fg underline decoration-brand decoration-2 underline-offset-4">
          sign up
        </Link>{" "}
        to roast your site.
      </p>
    );
  }

  return (
    <form action={signOut} className="mt-6 flex flex-wrap items-center gap-3 text-sm text-fg2">
      <span className="min-w-0 truncate">Signed in as {user.email ?? "your account"}</span>
      <Button type="submit" variant="outline" size="sm">
        Sign out
      </Button>
    </form>
  );
}
