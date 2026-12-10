"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Bath,
  Building2,
  Hammer,
  Home,
  Layers,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  span: string;
  tags: string[];
  image?: string;
  featured?: boolean;
};

const services: Service[] = [
  {
    title: "Extensions & loft conversions",
    description:
      "Rear, side and wrap-around extensions plus dormer and mansard lofts — designed, priced and built by one team, from foundations to final coat.",
    icon: Home,
    span: "md:col-span-4",
    tags: ["Rear extensions", "Dormer lofts", "Mansard", "Structural glazing"],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    featured: true,
  },
  {
    title: "New builds",
    description:
      "Single plots and small developments, built weather-tight and handed over with all certificates in place.",
    icon: Building2,
    span: "md:col-span-2",
    tags: ["Single plots", "Foundations", "Roofing"],
  },
  {
    title: "Full renovations",
    description:
      "Back-to-brick refurbishment of period and modern homes, including rewires, plumbing and structural work.",
    icon: Hammer,
    span: "md:col-span-2",
    tags: ["Back to brick", "Rewires", "Structural"],
  },
  {
    title: "Kitchens & bathrooms",
    description:
      "Supply and fit, or fit-only — tiling, first and second fix plumbing and electrics handled in-house.",
    icon: Bath,
    span: "md:col-span-2",
    tags: ["Tiling", "First & second fix", "Underfloor heating"],
  },
  {
    title: "Groundworks & foundations",
    description:
      "Excavation, drainage, concrete and steel — the unglamorous part that decides whether a build lasts.",
    icon: Layers,
    span: "md:col-span-2",
    tags: ["Excavation", "Drainage", "Steelwork"],
  },
  {
    title: "Commercial fit-out",
    description:
      "Cafés, clinics, salons and offices refitted around your opening date. Out-of-hours working, building-control sign-off and a programme we actually hold to — so you can open on the day you told your customers.",
    icon: Store,
    span: "md:col-span-6",
    tags: ["Cat A & B", "Out-of-hours", "Shopfronts", "Compliance"],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c",
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  const isWide = service.span === "md:col-span-6";

  return (
    <Reveal delay={index * 60} className={`${service.span} h-full`}>
      <div
        onMouseMove={handleMove}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-500 hover:border-white/20 sm:p-7 ${
          isWide ? "md:flex-row md:items-center md:gap-10" : ""
        }`}
      >
        <div
          className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        {service.image ? (
          <>
            <Image
              src={service.image}
              alt=""
              fill
              sizes={isWide ? "100vw" : "(max-width: 768px) 90vw, 45vw"}
              className="pointer-events-none object-cover opacity-[0.18] transition-opacity duration-700 group-hover:opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/70 to-transparent" />
          </>
        ) : null}

        <div className={`relative flex flex-1 flex-col ${isWide ? "md:max-w-xl" : ""}`}>
          <div className="flex items-start justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand-300 transition-colors duration-500 group-hover:border-brand-400/40 group-hover:bg-brand-500/15">
              <Icon className="h-5 w-5" />
            </span>
            <ArrowUpRight className="h-4 w-4 text-fog-500 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fog-100" />
          </div>

          <h3 className="mt-6 text-lg font-medium tracking-tight text-fog-100 sm:text-xl">
            {service.title}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-fog-400">
            {service.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10.5px] font-medium text-fog-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {isWide ? (
          <div className="relative mt-6 hidden shrink-0 md:mt-0 md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-fog-100 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
            >
              Discuss a fit-out
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

export function ServicesSection() {
  return (
    <Section id="services">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we build"
            title={
              <>
                From the footings{" "}
                <span className="font-serif italic text-fog-300">up</span>.
              </>
            }
            description="Six disciplines, one accountable team. Take a single package or hand us the whole project from demolition to handover."
          />
          <Reveal delay={220}>
            <a href="#contact" className="btn btn-ghost shrink-0">
              Discuss your project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
