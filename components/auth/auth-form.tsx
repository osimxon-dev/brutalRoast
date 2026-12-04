import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signIn, signUp, signInWithGoogle } from "@/app/auth/actions";

type Props = {
  mode: "login" | "signup";
  error?: string;
  message?: string;
};

const inputClass =
  "h-12 w-full rounded-xl border border-line bg-card2 px-4 text-base text-fg placeholder:text-fg3 focus-visible:border-fg3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30";

export function AuthForm({ mode, error, message }: Props) {
  const isLogin = mode === "login";
  const action = isLogin ? signIn : signUp;

  return (
    <div className="mx-auto w-full max-w-sm px-5 py-16">
      <h1 className="text-3xl font-medium tracking-[-0.02em] text-fg">
        {isLogin ? "Sign in" : "Create your account"}
      </h1>
      <p className="mt-2 text-sm text-fg2">
        {isLogin ? "Welcome back. Sign in to see your roasts." : "Sign up free to roast your site."}
      </p>

      {error && (
        <p role="alert" className="mt-6 rounded-lg border border-danger/40 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mt-6 rounded-lg border border-line px-4 py-3 text-sm text-fg2">
          {message}
        </p>
      )}

      <form action={signInWithGoogle} className="mt-8">
        <Button type="submit" variant="outline" className="h-12 w-full rounded-xl text-base">
          Continue with Google
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-fg3">
        <span className="h-px flex-1 bg-line" aria-hidden />
        or with email
        <span className="h-px flex-1 bg-line" aria-hidden />
      </div>

      <form action={action} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm text-fg2">
          Email
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-fg2">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={isLogin ? "current-password" : "new-password"}
            className={inputClass}
          />
        </label>
        <Button type="submit" className="mt-2 h-12 w-full rounded-xl text-base font-semibold">
          {isLogin ? "Sign in" : "Sign up"}
        </Button>
      </form>

      <p className="mt-8 text-sm text-fg2">
        {isLogin ? (
          <>
            No account?{" "}
            <Link href="/signup" className="text-fg underline underline-offset-4">
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="text-fg underline underline-offset-4">
              Sign in
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
