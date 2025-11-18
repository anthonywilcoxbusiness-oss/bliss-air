import { SectionHeading } from "@/components/ui/section-heading";

const FAQS = [
  {
    q: "What exactly is a Home Air Score?",
    a: "It's a simple, easy-to-read rating of your home's air quality based on the measurements we take during your visit.",
  },
  {
    q: "Is this just a sales pitch for equipment?",
    a: "No. The visit is built around measurement, education, and recommendations. If upgrades make sense, we'll explain them — but there is no high-pressure pitch.",
  },
  {
    q: "How long does the visit take?",
    a: "Most homes take about 60 minutes, depending on size, layout, and how many rooms you'd like us to test.",
  },
  {
    q: "Do I need to clean or prep anything?",
    a: "No special prep is required. Just make sure we can access the main rooms you care about — especially bedrooms and living spaces.",
  },
  {
    q: "What if our air already tests well?",
    a: "That's great news. We'll confirm it with data and give you maintenance tips so it stays that way.",
  },
  {
    q: "What happens if we want to improve things?",
    a: "You'll leave with a written, prioritized plan. If you choose Bliss Air to help, your visit is credited toward your package.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading
          id="faq-heading"
          title="Questions, answered."
          description="A Home Air Score visit is designed to be simple and transparent. Here's what most people ask before they book."
        />
        <div className="space-y-4">
          {FAQS.map((item) => (
            <article
              key={item.q}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
            >
              <h3 className="mb-1 text-sm font-semibold text-slate-900">{item.q}</h3>
              <p className="text-sm text-slate-600">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
