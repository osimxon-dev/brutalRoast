import Link from "next/link";

export function ReportStatus({ title, message }: { title: string; message: string }) {
  return (
    <main id="main" className="paper-ruled flex flex-1 items-center bg-bg [--margin-x:1.25rem] sm:[--margin-x:2.25rem]">
      <div className="mx-auto w-full max-w-[90rem] px-5 py-24 sm:px-8 sm:pl-14">
        <h1 className="display max-w-4xl text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg text-fg2">{message}</p>
        <Link href="/roast" className="btn-ink mt-10">
          Roast a landing page
        </Link>
      </div>
    </main>
  );
}
