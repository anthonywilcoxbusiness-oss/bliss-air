import { SectionHeading } from "@/components/ui/section-heading";

const TESTIMONIALS = [
  {
    quote:
      "We finally understood what was going on with our son's allergies. The visit felt calm, not salesy.",
    name: "Sarah M.",
    role: "Parent & homeowner",
  },
  {
    quote:
      "Seeing the numbers on the screen made everything click. The plan felt realistic, not overwhelming.",
    name: "Daniel R.",
    role: "Homeowner",
  },
  {
    quote:
      "Room-by-room readings showed us exactly where to focus. Our home feels noticeably fresher.",
    name: "Alicia K.",
    role: "Townhome owner",
  },
];

export function SocialProofSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="testimonials-heading"
            title="What homeowners are saying"
            description="Early Home Air Score visits have helped families understand their air and feel confident about the steps they're taking."
          />
          <div className="text-xs text-slate-500">⭐ Data-first, no-pressure visits</div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-100">
      <p className="mb-4 text-sm text-slate-900">&ldquo;{quote}&rdquo;</p>
      <div className="mt-auto text-xs text-slate-500">
        <div className="font-semibold text-slate-900">{name}</div>
        <div>{role}</div>
      </div>
    </article>
  );
}
