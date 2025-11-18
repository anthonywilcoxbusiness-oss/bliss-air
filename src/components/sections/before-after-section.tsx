import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const BEFORE_ITEMS = [
  "Guessing if your air is clean",
  "Wondering if allergies are from home",
  "No data on what's actually in the air",
  "Unsure what actions to take",
];

const AFTER_ITEMS = [
  "Real PM2.5 and humidity numbers",
  "Know exactly what's affecting your family",
  "Clear, measured air quality score",
  "Specific recommendations based on data",
];

export function BeforeAfterSection() {
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="border-b border-slate-200 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="md:mb-16">
          <SectionHeading
            id="before-after-heading"
            title="Before and after your Home Air Score"
            description="Move from uncertainty to clarity in a single 60-minute visit."
            align="center"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <article className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50">
                <X className="h-5 w-5 text-rose-500" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">Before</h3>
            </div>
            <ul className="space-y-4">
              {BEFORE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-400" strokeWidth={2} />
                  <span className="leading-relaxed text-slate-600">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-blue-200 bg-white p-8 shadow-lg shadow-blue-100 md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                <Check className="h-5 w-5 text-blue-600" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">After</h3>
            </div>
            <ul className="space-y-4">
              {AFTER_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" strokeWidth={2.5} />
                  <span className="font-medium leading-relaxed text-slate-900">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-10 text-center md:mt-12">
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-lg">
            Stop guessing. Start measuring. Book your Home Air Score visit and see the numbers for yourself.
          </p>
        </div>
      </div>
    </section>
  );
}
