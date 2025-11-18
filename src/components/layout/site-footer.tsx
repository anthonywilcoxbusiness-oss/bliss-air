export function SiteFooter() {
  return (
    <footer className="bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 text-xs text-slate-500 md:flex-row md:items-center">
        <div>© {new Date().getFullYear()} Bliss Air. All rights reserved.</div>
        <div className="flex flex-wrap gap-4">
          <a href="#how-it-works" className="transition hover:text-slate-800">
            How It Works
          </a>
          <a href="#faq" className="transition hover:text-slate-800">
            FAQ
          </a>
          <a
            href="mailto:hello@example.com"
            className="transition hover:text-slate-800"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
