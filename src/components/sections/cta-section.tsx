export function CTASection() {
  return (
    <section
      id="book"
      aria-labelledby="cta-heading"
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
        <h2
          id="cta-heading"
          className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
        >
          Ready to see your air clearly?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-sm text-slate-600 md:text-base">
          Book a 60-minute Home Air Score visit and leave with real numbers, a clear score, and a plan that fits your home.
        </p>
        <div className="mb-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://your-booking-link.com"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-500"
          >
            Book Your Home Air Score
          </a>
          <a
            href="tel:YOUR_PHONE_NUMBER"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400"
          >
            Call a Specialist
          </a>
        </div>
        <p className="text-xs text-slate-500">
          No commitment. No pressure. Just clear data about your home&apos;s air.
        </p>
      </div>
    </section>
  );
}
