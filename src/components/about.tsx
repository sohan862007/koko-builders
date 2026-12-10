import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

const principles = [
  "Directly employed trades — no chains of subbies",
  "Fixed price agreed before we lift a tool",
  "Photo updates every Friday, whatever the weather",
  "12-month workmanship guarantee on every job",
];

const process = [
  {
    step: "01",
    title: "Survey",
    description:
      "We visit the property, measure up, check services and talk through what you actually want to achieve.",
  },
  {
    step: "02",
    title: "Quote",
    description:
      "A fixed-price, itemised quote with drawings, a build programme and no allowances that quietly grow.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Our own trades on site, one site manager throughout, and a weekly photo log to your phone.",
  },
  {
    step: "04",
    title: "Handover",
    description:
      "Snagging closed out before we leave, certificates handed over, and a 12-month guarantee behind it.",
  },
];

export function AboutSection() {
  return (
    <Section id="about">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About the firm"
              title={
                <>
                  Eighteen years of{" "}
                  <span className="font-serif italic text-fog-300">doing it</span>{" "}
                  properly.
                </>
              }
              description="koko builders started in 2008 with one van and a rule we still keep: build every house like your own family is moving in. Today we run a directly employed team of 24 trades across west London, working for homeowners and small commercial clients who want the job done once."
            />

            <Reveal delay={200}>
              <ul className="mt-9 space-y-3.5">
                {principles.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-brand-400/30 bg-brand-500/15 text-brand-300">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-[15px] leading-relaxed text-fog-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={280}>
              <a
                href="#projects"
                className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-fog-100 transition-colors hover:text-brand-300"
              >
                <span className="link-underline">See how the work turns out</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          {/* image collage */}
          <Reveal delay={140} className="relative">
            <div className="relative ml-6 mt-6 sm:ml-10">
              <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-brand-500/15 via-transparent to-aqua/10 blur-2xl" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd"
                  alt="koko builders trades working on a residential site"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />

                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                      Based in
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-fog-100">
                      Hounslow, west London
                    </p>
                  </div>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.05]">
                    <ArrowUpRight className="h-4 w-4 text-fog-200" />
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-10 -left-10 hidden aspect-[4/3] w-[46%] overflow-hidden rounded-2xl border border-white/10 shadow-card sm:block">
                <Image
                  src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
                  alt="A completed two-storey home extension"
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -right-4 top-8 hidden animate-float rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-card backdrop-blur-xl sm:block">
                <p className="text-2xl font-semibold tracking-tight text-fog-100">
                  18<span className="text-brand-300">yrs</span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-fog-500">
                  On the tools
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* process */}
        <div className="mt-24 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, index) => (
            <Reveal key={item.step} delay={index * 70}>
              <div className="group relative h-full bg-ink-950 p-6 transition-colors duration-500 hover:bg-ink-900 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm italic text-fog-500">
                    {item.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/10 transition-colors duration-500 group-hover:bg-brand-400" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-fog-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fog-400">
                  {item.description}
                </p>
                <span className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand-400 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
