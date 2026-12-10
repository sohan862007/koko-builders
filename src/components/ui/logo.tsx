type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
};

const sizes = {
  sm: { box: "h-7 w-7 rounded-lg text-[15px]", text: "text-[15px]" },
  md: { box: "h-9 w-9 rounded-xl text-lg", text: "text-lg" },
  lg: { box: "h-12 w-12 rounded-2xl text-2xl", text: "text-2xl" },
};

export function Logo({ className = "", size = "md", href = "#home" }: LogoProps) {
  const s = sizes[size];

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="koko builders — home"
    >
      <span
        aria-hidden="true"
        className={`relative grid ${s.box} place-items-center overflow-hidden bg-gradient-to-br from-brand-400 via-brand-500 to-aqua font-bold text-ink-950 shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg]`}
      >
        k
      </span>
      <span className={`flex items-baseline gap-1.5 ${s.text} leading-none`}>
        <span className="font-semibold tracking-tight text-fog-100">koko</span>
        <span className="font-serif italic text-fog-300">builders</span>
      </span>
    </a>
  );
}
