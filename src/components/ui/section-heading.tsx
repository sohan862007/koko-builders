import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      <Reveal>
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h2 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] tracking-tightest text-fog-100 sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={160}>
          <p
            className={`mt-5 max-w-2xl text-pretty text-base leading-relaxed text-fog-400 sm:text-lg ${
              isCenter ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-28 border-t border-white/[0.06] py-20 sm:py-28 lg:py-32 ${className}`}
    >
      {children}
    </section>
  );
}
