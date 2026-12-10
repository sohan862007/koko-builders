import {
  ArrowRight,
  ArrowUpRight,
  Gauge,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "./ui/reveal";
import { CountUp } from "./ui/count-up";

const capabilities = [
  "Product strategy",
  "Brand identity",
  "Web platforms",
  "Mobile apps",
  "AI systems",
  "Design systems",
  "Cloud & DevOps",
  "Growth engineering",
];

const stats = [
  { value: 50, suffix: "+", label: "Products shipped" },
  { value: 12, suffix: "", label: "Senior specialists" },
  { value: 8, suffix: "yrs", label: "Building for the web" },
  { value: 99, suffix: "%", label: "Client retention" },
];

function Sparkline() {
  return (
    <svg
      viewBox="0 0 320 110"
      className="h-[110px] w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="spark-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <path
        d="M0 86 C 26 82, 40 64, 62 66 S 98 82, 120 62 S 156 30, 182 38 S 214 58, 238 40 S 280 12, 320 8 L 320 110 L 0 110 Z"
        fill="url(#spark-fill)"
      />
      <path
        d="M0 86 C 26 82, 40 64, 62 66 S 98 82, 120 62 S 156 30, 182 38 S 214 58, 238 40 S 280 12, 320 8"
        fill="none"
        stroke="url(#spark-line)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="320" cy="8" r="3.5" fill="#22D3EE" />
    </svg>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div
        className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-brand-500/25 via-transparent to-aqua/20 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative rounded-[30px] border border-white/10 bg-ink-900/80 p-2 shadow-card backdrop-blur-xl">
        <div className="rounded-[24px] border border-white/[0.06] bg-ink-950/90">
          {/* window chrome */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.07]" />
            <div className="ml-3 flex-1 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-fog-500">
              app.kokobuilders.co.uk/overview
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          {/* body */}
          <div className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-fog-500">
                  Monthly revenue
                </p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-fog-100">
                  £248,610
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                <TrendingUp className="h-3 w-3" />
                12.4%
              </span>
            </div>

            <Sparkline />

            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                { label: "Sessions", value: "18.2k" },
                { label: "Conversion", value: "4.8%" },
                { label: "Avg. order", value: "£136" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                >
                  <p className="text-[10px] uppercase tracking-[0.14em] text-fog-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-fog-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              {[
                { name: "Organic search", pct: 68 },
                { name: "Direct", pct: 46 },
                { name: "Referral", pct: 29 },
              ].map((row) => (
                <div key={row.name} className="flex items-center gap-3">
                  <span className="w-24 text-[10.5px] text-fog-400">
                    {row.name}
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-brand-500 to-aqua"
                      style={{ width: `${row.pct}%` }}
                    />
                  </span>
                  <span className="text-[10.5px] tabular-nums text-fog-500">
                    {row.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-4 top-16 hidden animate-float items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/90 px-3.5 py-2.5 shadow-card backdrop-blur-xl sm:flex">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300">
          <Gauge className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-fog-500">
            Lighthouse
          </p>
          <p className="text-xs font-medium text-fog-100">100 / 100</p>
        </div>
      </div>

      <div className="absolute -right-3 bottom-10 hidden animate-float-slow items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/90 px-3.5 py-2.5 shadow-card backdrop-blur-xl sm:flex">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-fog-500">
            Deploy time
          </p>
          <p className="text-xs font-medium text-fog-100">12 seconds</p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44"
    >
      {/* background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 grid-lines mask-radial opacity-70" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[130px] animate-aurora" />
        <div className="absolute -right-32 top-24 h-[380px] w-[380px] rounded-full bg-aqua/10 blur-[110px] animate-aurora [animation-delay:-6s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Taking on projects for Q1 2026
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 text-balance text-[clamp(2.85rem,7.2vw,5.4rem)] font-semibold leading-[0.95] tracking-tightest text-fog-100">
                Digital products
                <br className="hidden sm:block" /> built to{" "}
                <span className="font-serif italic text-gradient">outperform</span>.
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-fog-400 sm:text-lg">
                We are a London studio of designers and engineers crafting
                websites, apps and AI systems for ambitious teams. Strategy,
                design and code — under one roof.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#work" className="btn btn-primary group">
                  See our work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a href="#contact" className="btn btn-ghost group">
                  Book a discovery call
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.07] pt-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-2xl font-semibold tracking-tight text-fog-100 sm:text-3xl">
                      <CountUp to={stat.value} suffix={stat.suffix} />
                    </dd>
                    <dd className="mt-1 text-[11.5px] uppercase tracking-[0.14em] text-fog-500">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={220} className="relative">
            <HeroPreview />
          </Reveal>
        </div>
      </div>

      {/* capability marquee */}
      <div className="relative mt-20 border-y border-white/[0.06] py-4">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8 pr-8">
            {[...capabilities, ...capabilities].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-8 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.2em] text-fog-500"
              >
                {item}
                <span className="text-brand-500">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
