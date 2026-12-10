"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

type Project = {
  title: string;
  category: "AI" | "Web" | "Mobile" | "Data";
  year: string;
  description: string;
  tech: string[];
  image: string;
  metric: string;
};

const projects: Project[] = [
  {
    title: "NeuroPulse",
    category: "AI",
    year: "2025",
    description:
      "An AI forecasting platform that gives operations teams a live view of demand, staffing and revenue.",
    tech: ["Next.js", "Python", "TensorFlow", "Postgres"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    metric: "31% fewer stock-outs",
  },
  {
    title: "ShopFlow",
    category: "Web",
    year: "2025",
    description:
      "A headless commerce rebuild for a UK retailer — 1.4s load times and a checkout that finally converts.",
    tech: ["Next.js", "Stripe", "Sanity", "Vercel"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    metric: "+42% checkout conversion",
  },
  {
    title: "MetaChat",
    category: "Mobile",
    year: "2024",
    description:
      "An encrypted team messaging app with on-device AI summaries and a calm, focused interface.",
    tech: ["React Native", "WebSocket", "Expo", "Supabase"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",
    metric: "180k messages / day",
  },
  {
    title: "AgriSense",
    category: "Data",
    year: "2024",
    description:
      "Field sensors and a live dashboard helping growers cut water use without touching yield.",
    tech: ["Python", "MQTT", "TimescaleDB", "React"],
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449",
    metric: "26% less water used",
  },
  {
    title: "FinGuard",
    category: "Web",
    year: "2023",
    description:
      "A compliance workspace that turns weeks of manual reporting into a single automated run.",
    tech: ["TypeScript", "Go", "Postgres", "AWS"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
    metric: "12 hrs saved / week",
  },
  {
    title: "EduLive",
    category: "Web",
    year: "2023",
    description:
      "A live-classroom platform built for low-bandwidth regions, with offline-first lesson playback.",
    tech: ["React", "WebRTC", "Node.js", "Redis"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    metric: "94% lesson completion",
  },
];

const filters = ["All", "AI", "Web", "Mobile", "Data"] as const;
type Filter = (typeof filters)[number];

function tiltHandlers() {
  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${(
      px * 3.5
    ).toFixed(2)}deg) rotateX(${(-py * 3.5).toFixed(2)}deg)`;
  };

  const handleLeave = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = "";
  };

  return { onMouseMove: handleMove, onMouseLeave: handleLeave };
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <Section id="work" className="bg-ink-900/40">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Products that earn their{" "}
                <span className="font-serif italic text-fog-300">keep</span>.
              </>
            }
            description="A snapshot of recent launches. Every engagement starts with the number we are trying to move."
          />

          <Reveal delay={200}>
            <div className="flex flex-wrap gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                    filter === item
                      ? "bg-fog-100 text-ink-950"
                      : "text-fog-400 hover:text-fog-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {visible.map((project, index) => (
            <Reveal key={project.title} delay={index * 60}>
              <article
                {...tiltHandlers()}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-950 transition-all duration-500 ease-out will-change-transform hover:border-white/20"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.description}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 46vw"
                    className="object-cover grayscale-[45%] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent opacity-90" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-fog-200 backdrop-blur-md">
                      {project.category}
                    </span>
                    <a
                      href="#contact"
                      aria-label={`Ask about ${project.title}`}
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-fog-100 backdrop-blur-md transition-all duration-300 hover:scale-105 group-hover:bg-fog-100 group-hover:text-ink-950"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-medium tracking-tight text-fog-100">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-fog-400">
                          {project.metric}
                        </p>
                      </div>
                      <span className="font-serif text-sm italic text-fog-400">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-relaxed text-fog-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-fog-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] px-6 py-6 sm:flex-row">
            <p className="text-sm text-fog-400">
              Want the full case studies, including the numbers behind them?
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-fog-100"
            >
              <span className="link-underline">Request the portfolio</span>
              <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
