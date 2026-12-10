"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

const testimonials = [
  {
    quote:
      "We had been quoted six months by two other firms. koko gave us a fixed price, a twelve-week programme and hit it. The Friday photos meant we never once had to chase anyone for an update.",
    name: "Priya & Tom Shah",
    role: "Homeowners",
    company: "Chiswick, W4",
    initials: "PS",
    metric: "Delivered in 12 weeks, on budget",
  },
  {
    quote:
      "They found the original cornice under three layers of boarding and put it back properly. That tells you everything about how they treat a period house — and how they treat your money.",
    name: "Eleanor Whitfield",
    role: "Homeowner",
    company: "Richmond, TW9",
    initials: "EW",
    metric: "Four floors, 14 weeks",
  },
  {
    quote:
      "Building a house while living abroad is not something I would recommend — unless you have a builder who sends photos every single Friday. Nothing was ever hidden, and the final account matched the quote.",
    name: "Daniel Okafor",
    role: "Homeowner",
    company: "Ealing, W5",
    initials: "DO",
    metric: "Quote matched final invoice",
  },
  {
    quote:
      "Small job, treated like it mattered. They protected the stairs, cleaned up every evening and the tiling is genuinely perfect. We have already booked them for the loft.",
    name: "Aisha Rahman",
    role: "Homeowner",
    company: "Hounslow, TW5",
    initials: "AR",
    metric: "Two rooms, five weeks",
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [active, paused]);

  const go = (direction: number) => {
    setActive(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length
    );
  };

  return (
    <Section id="testimonials">
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Homeowner words"
            title={
              <>
                The part where{" "}
                <span className="font-serif italic text-fog-300">they</span> talk
                about us.
              </>
            }
          />

          <Reveal delay={180}>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-fog-200 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-fog-200 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div
            className="mt-12 grid"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="carousel"
            role="region"
            aria-label="Homeowner testimonials"
          >
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className={`col-start-1 row-start-1 transition-all duration-700 ease-out ${
                  index === active
                    ? "translate-x-0 opacity-100"
                    : "pointer-events-none translate-x-6 opacity-0"
                }`}
                aria-hidden={index !== active}
              >
                <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 lg:p-12">
                  <div
                    className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/15 blur-3xl"
                    aria-hidden="true"
                  />

                  <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-brand-300">
                          <Quote className="h-4 w-4" />
                        </span>
                        <div
                          className="flex gap-0.5"
                          role="img"
                          aria-label="5 out of 5 stars"
                        >
                          {Array.from({ length: 5 }).map((_, star) => (
                            <Star
                              key={star}
                              className="h-3.5 w-3.5 fill-brand-300 text-brand-300"
                            />
                          ))}
                        </div>
                      </div>

                      <blockquote className="mt-6 text-pretty text-xl font-light leading-relaxed tracking-tight text-fog-100 sm:text-2xl">
                        “{item.quote}”
                      </blockquote>

                      <div className="mt-7 flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-aqua text-sm font-semibold text-ink-950">
                          {item.initials}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-fog-100">
                            {item.name}
                          </p>
                          <p className="text-[12px] text-fog-500">
                            {item.role}, {item.company}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-ink-950/60 p-6">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                        Outcome
                      </p>
                      <p className="mt-3 font-serif text-2xl italic text-gradient-brand">
                        {item.metric}
                      </p>
                      <div className="mt-5 h-px w-full bg-white/[0.07]" />
                      <p className="mt-5 text-[12px] leading-relaxed text-fog-500">
                        Checked at handover and reviewed again at the twelve-month
                        guarantee visit.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-4 flex items-center justify-center gap-1">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show testimonial from ${item.name}`}
              aria-current={index === active}
              className="group grid h-8 place-items-center px-1"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-500 ${
                  index === active
                    ? "w-8 bg-fog-100"
                    : "w-4 bg-white/15 group-hover:bg-white/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
