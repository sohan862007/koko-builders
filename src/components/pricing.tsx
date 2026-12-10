"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

type Plan = {
  name: string;
  tagline: string;
  total: number;
  perSqm: number;
  unit: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Small works",
    tagline: "One room, one job, done properly.",
    total: 12500,
    perSqm: 1750,
    unit: "project",
    features: [
      "Strip out and waste removal",
      "First and second fix electrics",
      "Plumbing, tiling and finishes",
      "Plastering and decoration",
      "Typically 3–6 weeks on site",
      "12-month workmanship guarantee",
    ],
    cta: "Price a small job",
  },
  {
    name: "Full renovation",
    tagline: "Whole-house refurbishment, start to finish.",
    total: 68000,
    perSqm: 1650,
    unit: "project",
    features: [
      "Everything in small works",
      "Structural work and steel beams",
      "Full rewire and re-plumb",
      "Kitchen and bathroom installation",
      "Weekly photo updates",
      "Typically 10–16 weeks on site",
      "Dedicated site manager",
    ],
    cta: "Plan a renovation",
    popular: true,
  },
  {
    name: "New build & extensions",
    tagline: "Groundworks to handover, one contract.",
    total: 95000,
    perSqm: 2400,
    unit: "project",
    features: [
      "Architectural and structural coordination",
      "Groundworks and foundations",
      "Roofing, glazing and brickwork",
      "Building control and SAP compliance",
      "Dedicated site manager",
      "Typically 12–30 weeks on site",
      "12-month workmanship guarantee",
    ],
    cta: "Discuss a build",
  },
];

const included = [
  "Fixed price agreed in writing",
  "Directly employed trades",
  "Weekly photo updates",
  "12-month guarantee",
];

export function PricingSection() {
  const [perSqm, setPerSqm] = useState(false);

  return (
    <Section id="pricing" className="bg-ink-900/40">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            eyebrow="Guide pricing"
            title={
              <>
                Real numbers,{" "}
                <span className="font-serif italic text-fog-300">no</span>{" "}
                theatre.
              </>
            }
            description="Starting points based on recent west London jobs. View a typical project total or a per-square-metre rate — then we sharpen it after the survey."
          />

          <Reveal delay={200}>
            <div className="mt-9 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5">
              <button
                type="button"
                onClick={() => setPerSqm(false)}
                aria-pressed={!perSqm}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-all duration-300 ${
                  !perSqm ? "bg-fog-100 text-ink-950" : "text-fog-400 hover:text-fog-100"
                }`}
              >
                Project total
              </button>
              <button
                type="button"
                onClick={() => setPerSqm(true)}
                aria-pressed={perSqm}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-all duration-300 ${
                  perSqm ? "bg-fog-100 text-ink-950" : "text-fog-400 hover:text-fog-100"
                }`}
              >
                Per m²
              </button>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const price = perSqm ? plan.perSqm : plan.total;
            const unit = perSqm ? "m²" : plan.unit;

            return (
              <Reveal key={plan.name} delay={index * 80} className="h-full">
                <div
                  className={`relative h-full rounded-3xl p-px ${
                    plan.popular
                      ? "bg-gradient-to-b from-brand-400/70 via-brand-500/25 to-transparent shadow-glow"
                      : "bg-white/[0.08]"
                  }`}
                >
                  <div
                    className={`flex h-full flex-col rounded-[23px] p-7 ${
                      plan.popular ? "bg-ink-950" : "bg-ink-950/80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-medium tracking-tight text-fog-100">
                          {plan.name}
                        </h3>
                        <p className="mt-1.5 max-w-[15rem] text-[13px] leading-relaxed text-fog-500">
                          {plan.tagline}
                        </p>
                      </div>
                      {plan.popular ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand-400/30 bg-brand-500/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-brand-300">
                          <Sparkles className="h-3 w-3" />
                          Popular
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-7 flex items-end gap-1.5">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-fog-500">
                        from
                      </span>
                      <span className="text-4xl font-semibold tracking-tight text-fog-100 tabular-nums">
                        £{price.toLocaleString("en-GB")}
                      </span>
                      <span className="pb-1 text-sm text-fog-500">/{unit}</span>
                    </div>
                    <p className="mt-1.5 h-5 text-[11.5px] text-fog-500">
                      {perSqm
                        ? `Typical ${plan.total >= 90000 ? "new build or extension" : plan.total >= 60000 ? "whole-house renovation" : "one-room overhaul"}`
                        : "Indicative starting point for a typical job"}
                    </p>

                    <a
                      href="#contact"
                      className={`btn mt-6 w-full ${
                        plan.popular ? "btn-primary" : "btn-ghost"
                      }`}
                    >
                      {plan.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <div className="my-6 h-px w-full bg-white/[0.07]" />

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                              plan.popular
                                ? "bg-brand-500/20 text-brand-300"
                                : "bg-white/[0.06] text-fog-300"
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span className="text-[13px] leading-relaxed text-fog-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:flex-row">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[12px] text-fog-400"
                >
                  <Check className="h-3.5 w-3.5 text-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-[11.5px] text-fog-500">
              Guide prices exclude VAT. Final quote follows a site survey.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
