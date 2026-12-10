"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

type Project = {
  title: string;
  location: string;
  category: "Extensions" | "Renovation" | "New build" | "Commercial";
  year: string;
  description: string;
  scope: string[];
  image: string;
  metric: string;
};

const projects: Project[] = [
  {
    title: "Chiswick rear extension",
    location: "Chiswick, W4",
    category: "Extensions",
    year: "2025",
    description:
      "A 6.2-metre rear extension with structural glazing and a flat sedum roof, opening a dark Victorian kitchen onto the garden.",
    scope: ["6.2m extension", "Steel frame", "Sedum roof", "Underfloor heating"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    metric: "6.2m of glazing, 12 weeks",
  },
  {
    title: "Richmond Victorian renovation",
    location: "Richmond, TW9",
    category: "Renovation",
    year: "2025",
    description:
      "Full back-to-brick refurbishment of a four-storey Victorian terrace — new services, restored cornice and a rebuilt staircase.",
    scope: ["Back to brick", "Full rewire", "New plumbing", "Heritage plaster"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    metric: "Four floors, 14 weeks",
  },
  {
    title: "Ealing new build",
    location: "Ealing, W5",
    category: "New build",
    year: "2024",
    description:
      "A five-bedroom detached house on a tight backland plot, built to SAP A with an air-source heat pump and MVHR throughout.",
    scope: ["New foundations", "SAP A", "Heat pump", "MVHR"],
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    metric: "5-bed, 9 months",
  },
  {
    title: "Hounslow kitchen & bathroom",
    location: "Hounslow, TW5",
    category: "Renovation",
    year: "2024",
    description:
      "Two rooms stripped and rebuilt in one programme — new drainage, a walk-in shower and a fully re-plumbed kitchen.",
    scope: ["Walk-in shower", "Re-plumb", "Tiling", "Second fix"],
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    metric: "Two rooms, 5 weeks",
  },
  {
    title: "Kingston commercial fit-out",
    location: "Kingston, KT1",
    category: "Commercial",
    year: "2024",
    description:
      "A 1,800 sq ft clinic refitted out of hours around a live practice, with new partitions, treatment rooms and building-control sign-off.",
    scope: ["Cat B fit-out", "Partitions", "Out-of-hours", "Compliance"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    metric: "1,800 sq ft, 6 weeks",
  },
  {
    title: "Twickenham loft conversion",
    location: "Twickenham, TW1",
    category: "Extensions",
    year: "2023",
    description:
      "A rear dormer with an en-suite and bespoke joinery, built without touching the family's existing roofline for long.",
    scope: ["Rear dormer", "En-suite", "Joinery", "Roof lights"],
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343",
    metric: "Dormer + en-suite, 8 weeks",
  },
];

const filters = ["All", "Extensions", "Renovation", "New build", "Commercial"] as const;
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
    <Section id="projects" className="bg-ink-900/40">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Recent projects"
            title={
              <>
                Work you can{" "}
                <span className="font-serif italic text-fog-300">walk around</span>.
              </>
            }
            description="A snapshot of recent builds across west London — scope, programme and what the client actually got."
          />

          <Reveal delay={200}>
            <div className="flex flex-wrap gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={`min-h-[26px] rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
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
                        <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-fog-400">
                          <MapPin className="h-3 w-3" />
                          {project.location} · {project.metric}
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
                    {project.scope.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-fog-400"
                      >
                        {item}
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
              Want to see the detail? We can arrange a visit to a finished job or a
              live site.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-fog-100"
            >
              <span className="link-underline">Arrange a site visit</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
