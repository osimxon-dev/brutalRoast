import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signIn, signUp, signInWithGoogle } from "@/app/auth/actions";

type Props = {
  mode: "login" | "signup";
  error?: string;
  message?: string;
};

const inputClass =
  "h-12 w-full border-2 border-ink bg-card2 px-4 font-mono text-base text-fg placeholder:text-fg3 transition-shadow focus-visible:shadow-[4px_4px_0_var(--color-brand)] focus-visible:outline-none";

export function AuthForm({ mode, error, message }: Props) {
  const isLogin = mode === "login";
  const action = isLogin ? signIn : signUp;

  return (
    <div className="card-ink mx-auto w-full max-w-md px-6 py-10 sm:px-10">
      <h1 className="display text-4xl text-fg">
        {isLogin ? "Sign in" : "Create your account"}
      </h1>
      <p className="mt-2 text-sm text-fg2">
        {isLogin ? "Welcome back. Sign in to see your roasts." : "Sign up free to roast your site."}
      </p>

      {error && (
        <p role="alert" className="mt-6 border-2 border-danger px-4 py-3 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mt-6 border-2 border-ink bg-bg px-4 py-3 text-sm text-fg">
          {message}
        </p>
      )}

      <form action={signInWithGoogle} className="mt-8">
        <Button type="submit" variant="outline" className="h-12 w-full text-base">
          Continue with Google
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 font-mono text-xs text-fg2">
        <span className="h-0.5 flex-1 bg-ink" aria-hidden />
        or with email
        <span className="h-0.5 flex-1 bg-ink" aria-hidden />
      </div>

      <form action={action} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm font-semibold text-fg">
          Email
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-fg">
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
        <Button type="submit" className="mt-2 h-12 w-full text-base">
          {isLogin ? "Sign in" : "Sign up"}
        </Button>
      </form>

      <p className="mt-8 text-sm text-fg2">
        {isLogin ? (
          <>
            No account?{" "}
            <Link href="/signup" className="font-semibold text-fg underline decoration-brand decoration-2 underline-offset-4">
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-fg underline decoration-brand decoration-2 underline-offset-4">
              Sign in
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
