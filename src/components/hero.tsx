import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  HardHat,
  Ruler,
} from "lucide-react";
import { Reveal } from "./ui/reveal";
import { CountUp } from "./ui/count-up";

const capabilities = [
  "House extensions",
  "Loft conversions",
  "Full renovations",
  "Kitchens",
  "Bathrooms",
  "Groundworks",
  "Roofing",
  "New builds",
  "Brickwork",
  "Plastering",
  "Commercial fit-out",
  "Garden rooms",
];

const stats = [
  { value: 240, suffix: "+", label: "Projects delivered" },
  { value: 18, suffix: "yrs", label: "Building in London" },
  { value: 24, suffix: "", label: "Directly employed trades" },
  { value: 96, suffix: "%", label: "Finished on time" },
];

const stages = [
  { label: "Strip out", done: true },
  { label: "Foundations", done: true },
  { label: "Structure", done: true },
  { label: "Roof & glazing", active: true },
  { label: "Finishing", done: false },
];

function SitePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div
        className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-brand-500/25 via-transparent to-aqua/20 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-ink-900/80 p-2 shadow-card backdrop-blur-xl">
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.06] bg-ink-950">
          <div className="relative aspect-[4/5] w-full sm:aspect-[5/5.4]">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="A finished rear extension with full-height glazing and a landscaped garden"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 44vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-ink-950/40" />

            {/* top bar */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-fog-100 backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                On site · Week 9 of 12
              </span>
              <span className="rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-fog-200 backdrop-blur-md">
                W4
              </span>
            </div>

            {/* progress card */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-ink-950/75 p-4 backdrop-blur-xl sm:inset-x-4 sm:bottom-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                    Live project
                  </p>
                  <p className="mt-1 text-sm font-medium text-fog-100">
                    Chiswick W4 · Rear extension
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-brand-400/30 bg-brand-500/15 px-2.5 py-1 text-[10.5px] font-medium text-brand-200">
                  75%
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-brand-500 to-aqua" />
              </div>

              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
                {stages.map((stage) => (
                  <span
                    key={stage.label}
                    className={`inline-flex items-center gap-1.5 text-[10px] ${
                      stage.active
                        ? "text-fog-100"
                        : stage.done
                          ? "text-fog-400"
                          : "text-fog-500"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        stage.active
                          ? "bg-aqua"
                          : stage.done
                            ? "bg-brand-400"
                            : "bg-white/15"
                      }`}
                    />
                    {stage.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-5 top-24 hidden animate-float items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/90 px-3.5 py-2.5 shadow-card backdrop-blur-xl sm:flex">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300">
          <BadgeCheck className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-fog-500">
            Fixed price
          </p>
          <p className="text-xs font-medium text-fog-100">No hidden extras</p>
        </div>
      </div>

      <div className="absolute -right-4 bottom-28 hidden animate-float-slow items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/90 px-3.5 py-2.5 shadow-card backdrop-blur-xl sm:flex">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
          <HardHat className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-fog-500">
            Site manager
          </p>
          <p className="text-xs font-medium text-fog-100">Same person, start to finish</p>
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
                Booking projects for spring 2026
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 text-balance text-[clamp(2.85rem,7.2vw,5.4rem)] font-semibold leading-[0.95] tracking-tightest text-fog-100">
                Space to live.
                <br className="hidden sm:block" /> Built to{" "}
                <span className="font-serif italic text-gradient">last</span>.
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-fog-400 sm:text-lg">
                koko builders is a family-run construction firm in west London.
                Extensions, loft conversions, renovations and new builds — built
                by our own trades, priced before we start, and finished properly.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#estimate" className="btn btn-primary group">
                  Estimate your build
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a href="#projects" className="btn btn-ghost group">
                  See recent projects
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
            <SitePreview />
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

      <div className="container-x mt-6 flex items-center justify-center gap-2 text-[11.5px] text-fog-500">
        <Ruler className="h-3.5 w-3.5 text-brand-400" />
        Covering Hounslow, Chiswick, Richmond, Ealing, Kingston and across west London
      </div>
    </section>
  );
}
