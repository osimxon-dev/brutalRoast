import Link from "next/link";

export function ReportStatus({ title, message }: { title: string; message: string }) {
  return (
    <main id="main" className="flex flex-1 items-center">
      <div className="mx-auto w-full max-w-[80rem] px-5 py-16 text-center sm:px-6 lg:px-10 md:py-24">
        <h1 className="headline mx-auto max-w-3xl text-4xl md:text-5xl lg:text-6xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-7 text-fg2">{message}</p>
        <Link href="/roast" className="btn-primary mt-6">
          Roast a landing page
        </Link>
      </div>
    </main>
  );
}
