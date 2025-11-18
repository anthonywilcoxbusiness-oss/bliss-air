// app/page.tsx

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 scroll-smooth">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <WhyItMattersSection />
        <ProcessSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl bg-cyan-400/15 ring-1 ring-cyan-400/50" />
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0.18em] text-slate-100 uppercase">
              Bliss Air
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Home Air Score
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#how-it-works" className="transition-colors hover:text-white">
            How it works
          </a>
          <a
            href="#why-it-matters"
            className="transition-colors hover:text-white"
          >
            Why air quality matters
          </a>
          <a href="#faq" className="transition-colors hover:text-white">
            FAQ
          </a>
          <a
            href="#book"
            className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-white"
          >
            Book Home Air Score
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-slate-800/80 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.26),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(15,23,42,0.96),_rgba(15,23,42,1))]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 md:flex-row md:items-center md:py-24">
        {/* Text */}
        <div className="flex-1">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">
            Home Air Score™ by Bliss Air
          </p>
          <h1
            id="hero-heading"
            className="mb-5 text-balance text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl"
          >
            A health checkup for your home&apos;s air.
          </h1>
          <p className="mb-8 max-w-lg text-base text-slate-300 md:text-lg">
            In a 60-minute visit, we measure what&apos;s in your air, room by
            room, and turn it into a clear Home Air Score with a plan to make it
            better. No guessing. No pressure. Just data.
          </p>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-slate-50 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-50/15 transition-transform hover:-translate-y-0.5 hover:bg-white"
            >
              Book My Home Air Score
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-slate-600/80 px-7 py-3 text-sm font-medium text-slate-50 transition-colors hover:border-slate-200 hover:text-slate-100"
            >
              See how it works
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-400">
            <HeroPill>Data-first, not sales-first</HeroPill>
            <HeroPill>60-minute in-home visit</HeroPill>
            <HeroPill>No-commitment, no-pressure</HeroPill>
          </div>
        </div>

        {/* Visual */}
        <div className="flex-1">
          <div className="relative mx-auto max-w-md rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-[0_32px_120px_rgba(8,47,73,0.8)]">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                Today&apos;s Home Air Score
              </span>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                Live readings
              </span>
            </div>

            <div className="mb-6 flex items-end gap-4">
              <div>
                <div className="text-5xl font-semibold text-cyan-300">87</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  out of 100
                </div>
              </div>
              <p className="text-xs text-slate-400">
                Above average. A few targeted improvements could raise your
                score into the optimal range.
              </p>
            </div>

            <div className="space-y-3 text-xs text-slate-200">
              <MetricRow label="Fine particulates (PM2.5)" value="Moderate" />
              <MetricRow label="Humidity balance" value="Slightly dry" />
              <MetricRow label="Air turnover" value="Needs improvement" />
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-900/90 px-3 py-2 text-[11px] text-slate-400">
              <span>Estimated improvement with plan</span>
              <span className="font-semibold text-cyan-300">+8–12 points</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1">
      {children}
    </span>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-900/90 px-3 py-2">
      <span className="text-slate-400">{label}</span>
      <span className="text-slate-50">{value}</span>
    </div>
  );
}

function FeaturesSection() {
  const features = [
    {
      title: "Real-time particulate analysis",
      body: "We use professional-grade monitors to show you what’s in your air as we move through each room.",
    },
    {
      title: "Room-by-room clarity",
      body: "You see which spaces are healthiest, which need help, and why — with clear numbers, not vague guesses.",
    },
    {
      title: "A plan you’ll actually use",
      body: "We turn your Home Air Score into a short, prioritized list of changes that fit real life and real budgets.",
    },
    {
      title: "Specialists, not sales reps",
      body: "Your visit is led by a Bliss Air specialist whose job is to explain, not pressure you into upgrades.",
    },
  ];

  return (
    <section
      aria-labelledby="features-heading"
      className="border-b border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-8 text-center">
          <h2
            id="features-heading"
            className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            What you get in every visit
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 md:text-base">
            A Home Air Score visit is designed to feel more like a wellness
            checkup than a sales appointment. Calm, focused, and clearly
            explained.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((f) => (
            <article
              key={f.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 transition-transform hover:-translate-y-1 hover:border-slate-200/60"
            >
              <h3 className="mb-2 text-sm font-semibold text-slate-50">
                {f.title}
              </h3>
              <p className="text-sm text-slate-400">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyItMattersSection() {
  return (
    <section
      id="why-it-matters"
      aria-labelledby="why-heading"
      className="border-b border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-8 max-w-3xl">
          <h2
            id="why-heading"
            className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            The air that feels &ldquo;fine&rdquo; can still be holding you back.
          </h2>
          <p className="text-sm text-slate-400 md:text-base">
            Indoor air can quietly become more polluted than the air outside.
            Over time, that can influence how deeply you sleep, how clearly you
            think, and how your body feels — even if you don&apos;t notice it
            day to day.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <WhyCard
            title="Sleep & energy"
            body="Cleaner air supports more restful sleep and more consistent daytime energy."
          />
          <WhyCard
            title="Breathing & allergies"
            body="Reducing particulates can ease irritation, especially for kids, older adults, and anyone with sensitivities."
          />
          <WhyCard
            title="Long-term health"
            body="Lowering exposure to pollutants is an investment in how you feel years from now, not just today."
          />
        </div>
      </div>
    </section>
  );
}

function WhyCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
      <h3 className="mb-2 text-sm font-semibold text-slate-50">{title}</h3>
      <p className="text-sm text-slate-400">{body}</p>
    </article>
  );
}

function ProcessSection() {
  const steps = [
    {
      title: "Book your visit",
      body: "Choose a time that works for you and tell us a few basics about your home.",
    },
    {
      title: "We come to you",
      body: "A Bliss Air specialist arrives on time with professional measurement tools.",
    },
    {
      title: "We measure your air",
      body: "We take readings in key rooms, explain what the numbers mean, and answer questions.",
    },
    {
      title: "You get your Home Air Score",
      body: "We give you your score, plus a prioritized plan to improve and maintain it.",
    },
  ];

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="border-b border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-8 text-center">
          <h2
            id="process-heading"
            className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Simple, calm, and clear.
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 md:text-base">
            No disruption. No overwhelm. Just a guided walk-through of your
            home&apos;s air, from first reading to final score.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((step, i) => (
            <article
              key={step.title}
              className="relative rounded-3xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <div className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-semibold text-cyan-300">
                {i + 1}
              </div>
              <h3 className="mb-2 text-sm font-semibold text-slate-50">
                {step.title}
              </h3>
              <p className="text-sm text-slate-400">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="testimonials-heading"
              className="text-2xl font-semibold tracking-tight md:text-3xl"
            >
              What homeowners are saying
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 md:text-base">
              Early Home Air Score visits have already helped families see their
              homes in a new way — through the air they&apos;re breathing.
            </p>
          </div>
          <div className="text-xs text-slate-400">
            ⭐ Data-first, no-pressure visits
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <TestimonialCard
            quote="We finally understood what was going on with our son’s allergies. The visit felt calm, not salesy."
            name="Sarah M."
            role="Parent & homeowner"
          />
          <TestimonialCard
            quote="The tech walked us through every reading in plain language. I never felt rushed or pushed."
            name="Daniel R."
            role="Homeowner"
          />
          <TestimonialCard
            quote="Seeing the numbers change from room to room was eye-opening. Now we know exactly where to focus."
            name="Alicia K."
            role="Townhome owner"
          />
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
      <p className="mb-4 text-sm text-slate-100">&ldquo;{quote}&rdquo;</p>
      <div className="mt-auto text-xs text-slate-400">
        <div className="font-semibold text-slate-50">{name}</div>
        <div>{role}</div>
      </div>
    </article>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "What is a Home Air Score?",
      a: "It’s a simple, easy-to-read rating of your home’s air quality, based on the measurements we take during your visit.",
    },
    {
      q: "Are you going to try to sell me something?",
      a: "No. The visit is built around measurement, education, and recommendations. If upgrades make sense, you’ll know, but there is no high-pressure pitch.",
    },
    {
      q: "How long does it take?",
      a: "Most visits take about 60 minutes, depending on the size and layout of your home and how many rooms you’d like us to measure.",
    },
    {
      q: "Do I need to prepare anything?",
      a: "Just make sure we can access the main rooms you care about — bedrooms, living areas, and any spaces with concerns. No special cleaning or setup is required.",
    },
    {
      q: "What if my air already tests well?",
      a: "That’s great news. We’ll confirm it with data and give you a few simple suggestions to help keep it that way.",
    },
    {
      q: "Will this disrupt my day?",
      a: "The visit is designed to be minimally disruptive. We move efficiently through your home and walk you through results as we go.",
    },
  ];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2
          id="faq-heading"
          className="mb-4 text-2xl font-semibold tracking-tight md:text-3xl"
        >
          Questions, answered.
        </h2>
        <p className="mb-8 max-w-2xl text-sm text-slate-400 md:text-base">
          A Home Air Score visit is meant to feel straightforward and
          transparent. Here are answers to the questions we hear most often.
        </p>
        <div className="space-y-4">
          {faqs.map((item) => (
            <article
              key={item.q}
              className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <h3 className="mb-1 text-sm font-semibold text-slate-50">
                {item.q}
              </h3>
              <p className="text-sm text-slate-400">{item.a}</p>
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
      className="border-b border-slate-800/80 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.26),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(15,23,42,1),_rgba(15,23,42,1))]"
    >
      <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
        <h2
          id="cta-heading"
          className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl"
        >
          The health of your air shouldn&apos;t be a mystery.
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-sm text-slate-300 md:text-base">
          Book a 60-minute Home Air Score visit and see your home&apos;s air
          the way your body feels it — through real numbers, clear visuals, and
          a plan you can trust.
        </p>
        <div className="mb-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://your-booking-link.com"
            className="inline-flex items-center justify-center rounded-full bg-slate-50 px-8 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-50/20 transition-transform hover:-translate-y-0.5 hover:bg-white"
          >
            Book My Home Air Score
          </a>
          <a
            href="tel:YOUR_PHONE_NUMBER"
            className="inline-flex items-center justify-center rounded-full border border-slate-500 px-8 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-slate-200 hover:text-slate-50"
          >
            Talk with a specialist
          </a>
        </div>
        <p className="text-xs text-slate-400">
          No commitment. No pressure. Just clear data about your home&apos;s
          air.
        </p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-slate-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 text-xs text-slate-500 md:flex-row md:items-center">
        <div>© {new Date().getFullYear()} Bliss Air. All rights reserved.</div>
        <div className="flex flex-wrap gap-4">
          <a href="#how-it-works" className="hover:text-slate-300">
            How it works
          </a>
          <a href="#faq" className="hover:text-slate-300">
            FAQ
          </a>
          <a
            href="mailto:hello@example.com"
            className="hover:text-slate-300"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}