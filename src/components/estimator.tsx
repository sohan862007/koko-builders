"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bath,
  Building2,
  CalendarClock,
  Check,
  Hammer,
  Home,
  Ruler,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

type ProjectType = {
  id: string;
  label: string;
  icon: LucideIcon;
  rateLow: number;
  rateHigh: number;
  weeksBase: number;
  weeksDiv: number;
};

const projectTypes: ProjectType[] = [
  {
    id: "extension",
    label: "Extension",
    icon: Home,
    rateLow: 1900,
    rateHigh: 2800,
    weeksBase: 6,
    weeksDiv: 14,
  },
  {
    id: "loft",
    label: "Loft conversion",
    icon: Ruler,
    rateLow: 1750,
    rateHigh: 2500,
    weeksBase: 5,
    weeksDiv: 16,
  },
  {
    id: "renovation",
    label: "Full renovation",
    icon: Hammer,
    rateLow: 1300,
    rateHigh: 2100,
    weeksBase: 5,
    weeksDiv: 12,
  },
  {
    id: "newbuild",
    label: "New build",
    icon: Building2,
    rateLow: 2300,
    rateHigh: 3400,
    weeksBase: 8,
    weeksDiv: 10,
  },
  {
    id: "kitchen",
    label: "Kitchen or bathroom",
    icon: Bath,
    rateLow: 1800,
    rateHigh: 2900,
    weeksBase: 3,
    weeksDiv: 18,
  },
];

type Finish = {
  id: string;
  label: string;
  note: string;
  multiplier: number;
  extraWeeks: number;
};

const finishes: Finish[] = [
  {
    id: "standard",
    label: "Standard",
    note: "Solid, sensible spec",
    multiplier: 1,
    extraWeeks: 0,
  },
  {
    id: "premium",
    label: "Premium",
    note: "Better materials, more joinery",
    multiplier: 1.15,
    extraWeeks: 1,
  },
  {
    id: "bespoke",
    label: "Bespoke",
    note: "Architect-led, one-off details",
    multiplier: 1.35,
    extraWeeks: 3,
  },
];

const roundTo = (value: number, step: number) =>
  Math.round(value / step) * step;

const gbp = (value: number) => `£${value.toLocaleString("en-GB")}`;

export function EstimatorSection() {
  const [typeId, setTypeId] = useState(projectTypes[0].id);
  const [area, setArea] = useState(40);
  const [finishId, setFinishId] = useState(finishes[1].id);

  const type = projectTypes.find((item) => item.id === typeId) ?? projectTypes[0];
  const finish = finishes.find((item) => item.id === finishId) ?? finishes[1];

  const result = useMemo(() => {
    const low = roundTo(area * type.rateLow * finish.multiplier, 500);
    const high = roundTo(area * type.rateHigh * finish.multiplier, 500);
    const weeksMid = Math.round(type.weeksBase + area / type.weeksDiv + finish.extraWeeks);
    const weeksLow = Math.max(3, weeksMid - 1);
    const weeksHigh = weeksMid + 2;

    const perSqmLow = Math.round((low / area) / 10) * 10;
    const perSqmHigh = Math.round((high / area) / 10) * 10;

    return { low, high, weeksLow, weeksHigh, perSqmLow, perSqmHigh };
  }, [area, type, finish]);

  const progress = ((area - 10) / (150 - 10)) * 100;

  return (
    <Section id="estimate">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[120px]" />
      </div>

      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Cost estimator"
            title={
              <>
                What will it{" "}
                <span className="font-serif italic text-fog-300">cost</span>?
              </>
            }
            description="Move the slider for a realistic west London range in seconds. It is a starting point, not a quote — the fixed price comes after we have seen the property."
          />

          <Reveal delay={200}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[12px] text-fog-400">
              <ShieldCheck className="h-4 w-4 text-brand-300" />
              No email needed to use this
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          {/* controls */}
          <Reveal>
            <div className="card h-full p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-fog-100">
                  1. What are you building?
                </h3>
                <span className="font-serif text-xs italic text-fog-500">
                  Step one
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                {projectTypes.map((item) => {
                  const Icon = item.icon;
                  const selected = item.id === typeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTypeId(item.id)}
                      aria-pressed={selected}
                      className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-[13px] font-medium transition-all duration-300 ${
                        selected
                          ? "border-brand-400/50 bg-brand-500/15 text-fog-100"
                          : "border-white/[0.08] bg-white/[0.02] text-fog-400 hover:border-white/20 hover:text-fog-100"
                      } ${item.id === "kitchen" ? "col-span-2" : ""}`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          selected ? "text-brand-300" : "text-fog-500"
                        }`}
                      />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <h3 className="text-sm font-medium text-fog-100">
                  2. Floor area
                </h3>
                <span className="font-serif text-xs italic text-fog-500">
                  Step two
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-semibold tracking-tight text-fog-100 tabular-nums">
                    {area}
                    <span className="ml-1 text-base font-normal text-fog-500">
                      m²
                    </span>
                  </span>
                  <span className="text-[11px] text-fog-500">
                    Not sure? Leave it at 40 m²
                  </span>
                </div>

                <input
                  type="range"
                  min={10}
                  max={150}
                  step={1}
                  value={area}
                  onChange={(event) => setArea(Number(event.target.value))}
                  aria-label="Floor area in square metres"
                  aria-valuetext={`${area} square metres`}
                  className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 outline-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ink-950 [&::-webkit-slider-thumb]:bg-fog-100 [&::-webkit-slider-thumb]:shadow-[0_0_0_4px_rgba(139,92,246,0.25)]"
                  style={{
                    backgroundImage: `linear-gradient(to right, #8B5CF6 0%, #22D3EE ${progress}%, rgba(255,255,255,0.08) ${progress}%, rgba(255,255,255,0.08) 100%)`,
                  }}
                />

                <div className="mt-2 flex justify-between text-[10.5px] tabular-nums text-fog-500">
                  <span>10 m²</span>
                  <span>150 m²</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[20, 40, 60, 90].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setArea(preset)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                        area === preset
                          ? "border-brand-400/40 bg-brand-500/15 text-brand-200"
                          : "border-white/[0.08] bg-white/[0.02] text-fog-400 hover:text-fog-100"
                      }`}
                    >
                      {preset} m²
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <h3 className="text-sm font-medium text-fog-100">
                  3. Finish level
                </h3>
                <span className="font-serif text-xs italic text-fog-500">
                  Step three
                </span>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {finishes.map((item) => {
                  const selected = item.id === finishId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFinishId(item.id)}
                      aria-pressed={selected}
                      className={`flex flex-col rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 ${
                        selected
                          ? "border-brand-400/50 bg-brand-500/15"
                          : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
                      }`}
                    >
                      <span
                        className={`text-[13px] font-medium ${
                          selected ? "text-fog-100" : "text-fog-300"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-[10.5px] leading-snug text-fog-400">
                        {item.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* result */}
          <Reveal delay={120}>
            <div className="relative h-full rounded-3xl p-px bg-gradient-to-b from-brand-400/60 via-brand-500/20 to-transparent shadow-glow">
              <div className="flex h-full flex-col rounded-[23px] bg-ink-950 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                    Indicative cost
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    London rates
                  </span>
                </div>

                <div aria-live="polite" className="mt-4 min-h-[72px]">
                  <p className="text-[clamp(1.75rem,4.4vw,2.6rem)] font-semibold leading-none tracking-tight text-fog-100 tabular-nums">
                    {gbp(result.low)}
                    <span className="mx-2 text-fog-500">–</span>
                    {gbp(result.high)}
                  </p>
                  <p className="mt-2 text-[12px] text-fog-500">
                    Roughly {gbp(result.perSqmLow)} – {gbp(result.perSqmHigh)} per
                    m², excluding VAT
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                    <CalendarClock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-fog-500">
                      Estimated programme
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-fog-100">
                      {result.weeksLow}–{result.weeksHigh} weeks on site
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                    Where the money goes
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {[
                      { label: "Labour & trades", pct: 46 },
                      { label: "Materials & fittings", pct: 42 },
                      { label: "Professional fees", pct: 12 },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center gap-3">
                        <span className="w-32 text-[11px] text-fog-400">
                          {row.label}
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

                <ul className="mt-6 space-y-2">
                  {[
                    "Fixed-price quote after the survey",
                    "Weekly photo updates throughout",
                    "12-month workmanship guarantee",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span className="text-[12px] leading-relaxed text-fog-400">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <a href="#contact" className="btn btn-primary group w-full">
                    Book a site visit
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <p className="mt-3 text-center text-[10.5px] leading-relaxed text-fog-500">
                    Estimates only. Structural work, access and finishes can move
                    the final figure — we confirm it in writing.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
