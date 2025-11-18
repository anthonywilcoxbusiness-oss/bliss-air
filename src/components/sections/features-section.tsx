import { SectionHeading } from "@/components/ui/section-heading";

const FEATURES = [
  {
    title: "Professional meters, not guesswork",
    body: "We measure particulates, humidity, and more with calibrated instruments, so you see real numbers for your home.",
  },
  {
    title: "Designed for families",
    body: "Especially helpful for homes with kids, pets, allergies, or wildfire smoke concerns.",
  },
  {
    title: "A plan that fits real life",
    body: "We prioritize fixes by impact and cost, so you know exactly where to start.",
  },
  {
    title: "Credited to any package",
    body: "If you move forward with Bliss Air, your Home Air Score visit is credited toward your package.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="services"
      aria-labelledby="features-heading"
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading
          id="features-heading"
          title="What\'s included in your Home Air Score visit"
          description="One visit, one clear picture of your home\'s air — plus a plan to make it feel as clean as it looks."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-100"
            >
              <h3 className="mb-2 text-sm font-semibold text-slate-900">{feature.title}</h3>
              <p className="text-sm text-slate-600">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
