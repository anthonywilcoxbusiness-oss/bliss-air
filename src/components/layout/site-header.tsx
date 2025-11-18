interface SiteHeaderProps {
  showNav?: boolean;
}

export function SiteHeader({ showNav = true }: SiteHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            BA
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Bliss Air
            </span>
            <span className="text-[11px] text-slate-500">Professional air care</span>
          </div>
        </div>

        {showNav && (
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#top" className="transition hover:text-slate-900">
              Home
            </a>
            <a href="#how-it-works" className="transition hover:text-slate-900">
              How It Works
            </a>
            <a href="#services" className="transition hover:text-slate-900">
              Services
            </a>
            <a
              href="#book"
              className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-black"
            >
              Book Air Audit
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
