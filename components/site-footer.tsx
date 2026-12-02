export function SiteFooter() {
  return (
    <footer className="border-t-2 border-paper/15 bg-ink py-8 text-paper/60">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 text-sm sm:flex-row sm:px-6">
        <p className="font-display font-bold text-paper">
          BrutalRoast<span className="text-brand">.ai</span>
        </p>
        <p>AI feedback is opinionated. Test your changes.</p>
      </div>
    </footer>
  );
}
