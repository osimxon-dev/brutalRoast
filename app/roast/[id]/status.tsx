import Link from "next/link";

export function ReportStatus({ title, message }: { title: string; message: string }) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-5 py-20">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 text-base text-muted-foreground">{message}</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-brand px-4 font-semibold text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        Roast a landing page
      </Link>
    </main>
  );
}
