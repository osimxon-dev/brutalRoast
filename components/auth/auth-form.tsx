import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signIn, signUp, signInWithGoogle } from "@/app/auth/actions";

type Props = {
  mode: "login" | "signup";
  error?: string;
  message?: string;
  next?: string | null;
};

const inputClass =
  "h-12 w-full rounded-xl border border-line bg-bg3 px-4 text-base text-fg placeholder:text-fg2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link";
const textLink = "text-link hover:underline underline-offset-4";

export function AuthForm({ mode, error, message, next }: Props) {
  const isLogin = mode === "login";
  const action = isLogin ? signIn : signUp;
  const nextField = next ? <input type="hidden" name="next" value={next} /> : null;

  return (
    <div className="card mx-auto w-full max-w-md px-6 py-10 sm:px-10">
      <h1 className="headline text-[2.5rem]">{isLogin ? "Sign in" : "Create your account"}</h1>
      <p className="mt-3 text-fg2">
        {isLogin ? "Welcome back. Sign in to roast your page." : "Create a free account to roast your page."}
      </p>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-bg3 px-4 py-3 text-[0.9375rem] font-medium text-accent-text">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mt-6 rounded-xl bg-bg3 px-4 py-3 text-[0.9375rem] text-fg">
          {message}
        </p>
      )}

      <form action={signInWithGoogle} className="mt-8">
        {nextField}
        <Button type="submit" variant="outline" className="h-12 w-full bg-bg3 text-base">
          Continue with Google
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-sm text-fg2">
        <span className="h-px flex-1 bg-line" aria-hidden />
        or with email
        <span className="h-px flex-1 bg-line" aria-hidden />
      </div>

      <form action={action} className="flex flex-col gap-4">
        {nextField}
        <label className="flex flex-col gap-2 text-[0.9375rem] font-medium text-fg">
          Email
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-[0.9375rem] font-medium text-fg">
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
          {isLogin ? "Sign in" : "Create account"}
        </Button>
      </form>

      <p className="mt-8 text-[0.9375rem] text-fg2">
        {isLogin ? (
          <>
            No account?{" "}
            <Link href={{ pathname: "/signup", query: next ? { next } : {} }} className={textLink}>
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href={{ pathname: "/login", query: next ? { next } : {} }} className={textLink}>
              Sign in
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
