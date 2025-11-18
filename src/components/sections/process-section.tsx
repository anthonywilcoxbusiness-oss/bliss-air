import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  {
    title: "Book your visit",
    body: "Choose a time that works for you and tell us a few basics about your home.",
  },
  {
    title: "We arrive on time",
    body: "A Bliss Air specialist brings professional meters and walks your home with you.",
  },
  {
    title: "We measure your air",
    body: "Room by room, we collect readings and explain what each number means.",
  },
  {
    title: "You get your score & plan",
    body: "We share your Home Air Score and a prioritized, written plan to improve it.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading
          id="process-heading"
          title="How your Home Air Score visit works"
          description="A calm, four-step process built to give you answers — not anxiety."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-4">
          {STEPS.map((step, index) => (
            <article
              key={step.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                {index + 1}
              </div>
              <h3 className="mb-2 text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
