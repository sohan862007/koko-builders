"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

type Plan = {
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  features: string[];
  cta: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For founders validating a first product.",
    monthly: 29,
    yearly: 23,
    features: [
      "One active project",
      "Up to 5 pages or screens",
      "Design + build",
      "2 revision rounds",
      "Email support",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Studio",
    tagline: "For teams shipping and iterating monthly.",
    monthly: 79,
    yearly: 63,
    features: [
      "Two active projects",
      "Unlimited pages & screens",
      "Design system included",
      "Unlimited revisions",
      "Priority support (24h)",
      "Monthly analytics report",
    ],
    cta: "Choose Studio",
    popular: true,
  },
  {
    name: "Scale",
    tagline: "For companies that need a product partner.",
    monthly: 199,
    yearly: 159,
    features: [
      "Dedicated squad",
      "Unlimited projects",
      "AI & cloud engineering",
      "Dedicated Slack channel",
      "Same-day support",
      "Quarterly strategy review",
      "SLA guarantee",
    ],
    cta: "Talk to us",
  },
];

const included = [
  "No lock-in contracts",
  "UK-based team",
  "Weekly progress demos",
  "You own all IP",
];

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <Section id="pricing" className="bg-ink-900/40">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title={
              <>
                Simple plans,{" "}
                <span className="font-serif italic text-fog-300">no</span>{" "}
                surprises.
              </>
            }
            description="Transparent monthly pricing in pounds. Switch to annual billing and save 20%."
          />

          <Reveal delay={200}>
            <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5">
              <button
                type="button"
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition-all duration-300 ${
                  !yearly ? "bg-fog-100 text-ink-950" : "text-fog-400 hover:text-fog-100"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition-all duration-300 ${
                  yearly ? "bg-fog-100 text-ink-950" : "text-fog-400 hover:text-fog-100"
                }`}
              >
                Yearly
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    yearly
                      ? "bg-emerald-500/15 text-emerald-600"
                      : "bg-emerald-400/10 text-emerald-300"
                  }`}
                >
                  -20%
                </span>
              </button>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const total = price * 12;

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
                      <span className="text-4xl font-semibold tracking-tight text-fog-100 tabular-nums">
                        £{price}
                      </span>
                      <span className="pb-1 text-sm text-fog-500">/month</span>
                    </div>
                    <p className="mt-1.5 h-5 text-[11.5px] text-fog-500">
                      {yearly
                        ? `Billed £${total.toLocaleString("en-GB")} yearly`
                        : "Billed monthly, cancel anytime"}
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
            <p className="text-[11.5px] text-fog-500">Prices exclude VAT.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
