import Link from "next/link";

export function ReportStatus({ title, message }: { title: string; message: string }) {
  return (
    <main id="main" className="flex flex-1 items-center">
      <div className="mx-auto w-full max-w-[80rem] px-5 py-24 text-center sm:px-6 lg:px-10 md:py-32">
        <h1 className="headline mx-auto max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)]">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-[1.1875rem] text-fg2">{message}</p>
        <Link href="/roast" className="btn-primary mt-10">
          Roast a landing page
        </Link>
      </div>
    </main>
  );
}
