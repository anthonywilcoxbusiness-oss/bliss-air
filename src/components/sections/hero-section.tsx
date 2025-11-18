import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 md:flex-row md:items-center md:py-20">
        <div className="flex-1">
          <h1
            id="hero-heading"
            className="mb-5 text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl"
          >
            Clean air you can measure before we leave.
          </h1>
          <p className="mb-8 max-w-xl text-base text-slate-600 md:text-lg">
            We help families with kids, pets, allergies, and wildfire smoke get
            hotel-fresh air at home, verified on professional meters.
          </p>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-500"
            >
              Book Your Home Air Score
            </a>
            <a
              href="tel:YOUR_PHONE_NUMBER"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400"
            >
              Call a Specialist
            </a>
          </div>
          <p className="text-xs text-slate-500">In-home, 60 minutes. Credited to any package.</p>
        </div>

        <div className="flex-1">
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/60">
            <Image
              src="/main-hero-image.jpg"
              alt="Bright coastal living room with soft daylight and clean air"
              width={1600}
              height={896}
              priority
              className="h-full w-full object-cover"
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 480px, 100vw"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 text-xs backdrop-blur">
              <span className="font-medium text-slate-900">Living room air quality</span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                Passed • 87 / 100
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
