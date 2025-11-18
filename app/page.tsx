import Image from "next/image";

type Feature = { title: string; body: string };
type Step = { title: string; body: string };
type FAQ = { q: string; a: string };

const features: Feature[] = [
  {
    title: "Professional meters, not guesswork",
    body: "We arrive with pro-grade monitors and show you live readings in every room we measure.",
  },
  {
    title: "Designed for families",
    body: "We tailor the visit to kids, pets, allergies, and wildfire smoke — calm, clear, and data-first.",
  },
  {
    title: "Prioritized action plan",
    body: "You leave with a short, realistic plan ordered by impact, not by price tag.",
  },
  {
    title: "Credited to any future package",
    body: "Apply the visit toward future services if you choose to take the next step.",
  },
];

const steps: Step[] = [
  {
    title: "Book your visit",
    body: "Pick a time that fits your schedule and share a few quick details about your home.",
  },
  {
    title: "We measure your home",
    body: "A Bliss Air specialist walks room to room with professional instruments to capture real readings.",
  },
  {
    title: "See your Home Air Score",
    body: "We translate the data into a simple score and visuals you can understand at a glance.",
  },
  {
    title: "Get a clear plan to improve it",
    body: "You get a prioritized action list to keep or raise your score — no pressure, just data.",
  },
];

const faqs: FAQ[] = [
  {
    q: "What is a Home Air Score?",
    a: "A simple rating of your home’s air quality built from the measurements we take during your visit.",
  },
  {
    q: "How long does it take?",
    a: "About 60 minutes, depending on the number of rooms and layout of your home.",
  },
  {
    q: "Do you try to sell me anything?",
    a: "No. The visit is about measurement and education. If upgrades make sense, you’ll know, but there’s no pressure.",
  },
  {
    q: "Do I need to prepare?",
    a: "Just make sure we can access the rooms you care about most. No special cleaning or setup required.",
  },
  {
    q: "What if my air already tests well?",
    a: "Great — we’ll confirm it with data and give you simple tips to keep it that way.",
  },
  {
    q: "Is the visit disruptive?",
    a: "We move efficiently and explain as we go. Most visits feel calm and straightforward.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 scroll-smooth">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProcessSection />
        <FAQSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white shadow-sm">
            BA
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Bliss Air
            </span>
            <span className="text-[11px] text-slate-500">Home Air Score</span>
          </div>
        </div>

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
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-16 md:flex-row md:items-center md:pt-20">
        <div className="flex-1 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-600">
            Bliss Air Home Air Score
          </p>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl"
          >
            Clean air you can measure before we leave.
          </h1>
          <p className="max-w-xl text-base text-slate-600 md:text-lg">
            We help families with kids, pets, allergies, and wildfire smoke get
            hotel-fresh air at home, verified on professional meters.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
            >
              Book Your Home Air Score
            </a>
            <a
              href="tel:YOUR_PHONE_NUMBER"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Call a Specialist
            </a>
          </div>

          <p className="text-xs text-slate-500">
            In-home, 60 minutes. Credited to any package.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-500">
            <Pill>Data-first, not sales-first</Pill>
            <Pill>60-minute in-home visit</Pill>
            <Pill>No-commitment, no-pressure</Pill>
          </div>
        </div>

        <div className="flex-1">
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/70">
            <Image
              src="/hero-living-room.jpg"
              alt="Bright coastal living room with soft daylight and clean air"
              width={1400}
              height={784}
              priority
              className="h-full w-full object-cover"
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 520px, 100vw"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 text-xs text-slate-900 shadow-md backdrop-blur">
              <span className="font-medium">Living room air quality</span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                Passed · 87 / 100
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section
      id="services"
      aria-labelledby="features-heading"
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-10 text-center">
          <h2
            id="features-heading"
            className="mb-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
          >
            What&apos;s included in your Home Air Score visit
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
            One visit, one clear picture of your home&apos;s air — plus a plan
            to make it feel as clean as it looks.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="mb-2 text-sm font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-10 text-center">
          <h2
            id="process-heading"
            className="mb-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
          >
            How it works
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
            Calm, focused, and transparent — from booking to your final Home Air
            Score.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="relative rounded-3xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                {index + 1}
              </div>
              <h3 className="mb-2 text-sm font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-8 text-center">
          <h2
            id="faq-heading"
            className="mb-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
          >
            FAQ
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
            Clear answers to what homeowners ask us most often.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((item) => (
            <article
              key={item.q}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <h3 className="mb-1 text-sm font-semibold text-slate-900">
                {item.q}
              </h3>
              <p className="text-sm text-slate-600">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="book"
      aria-labelledby="cta-heading"
      className="bg-slate-100"
    >
      <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
        <h2
          id="cta-heading"
          className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
        >
          Ready to see how clean your air really is?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-sm text-slate-600 md:text-base">
          Book a 60-minute Home Air Score visit and get real numbers, not
          guesses.
        </p>
        <div className="mb-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://your-booking-link.com"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
          >
            Book Your Home Air Score
          </a>
          <a
            href="tel:YOUR_PHONE_NUMBER"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Call a Specialist
          </a>
        </div>
        <p className="text-xs text-slate-500">
          No commitment. No pressure. Just clear data about your home&apos;s
          air.
        </p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 text-xs text-slate-500 md:flex-row md:items-center">
        <div>
          © {new Date().getFullYear()} Bliss Air. All rights reserved.
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#how-it-works" className="hover:text-slate-700">
            How it works
          </a>
          <a href="#faq" className="hover:text-slate-700">
            FAQ
          </a>
          <a href="mailto:hello@example.com" className="hover:text-slate-700">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1">
      {children}
    </span>
  );
}
