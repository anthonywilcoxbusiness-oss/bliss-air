interface SectionHeadingProps {
  id?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  id,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignmentClasses =
    align === "center"
      ? "mx-auto text-center"
      : "text-left";

  return (
    <div className={`mb-8 ${alignmentClasses}`}>
      <h2
        id={id}
        className="mb-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
