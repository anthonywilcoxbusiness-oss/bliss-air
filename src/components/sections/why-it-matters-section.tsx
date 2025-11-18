import { SectionHeading } from "@/components/ui/section-heading";

const WHY_POINTS = [
  {
    title: "Sleep & energy",
    body: "Cleaner air supports deeper sleep and clearer mornings — especially in bedrooms.",
  },
  {
    title: "Allergies & breathing",
    body: "Reducing particulates can ease flare-ups for kids, older adults, and anyone with sensitivities.",
  },
  {
    title: "Long-term comfort",
    body: "Dialing in humidity and filtration helps your home feel fresher day after day, season after season.",
  },
];

export function WhyItMattersSection() {
  return (
    <section
      id="why-it-matters"
      aria-labelledby="why-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading
          id="why-heading"
          title={"Air that looks \"fine\" can still be what's holding you back."}
          description="Indoor air quietly collects dust, dander, wildfire smoke, and outdoor pollution. Over time that can impact how rested you feel, how often you're congested, and how comfortable your home actually is."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {WHY_POINTS.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
            >
              <h3 className="mb-2 text-sm font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
