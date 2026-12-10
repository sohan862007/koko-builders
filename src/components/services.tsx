"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  PenTool,
  Smartphone,
  Workflow,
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
    title: "AI & machine learning",
    description:
      "LLM assistants, retrieval pipelines and predictive models that plug into your existing product and actually ship.",
    icon: BrainCircuit,
    span: "md:col-span-4",
    tags: ["LLM apps", "RAG", "Forecasting", "Computer vision"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    featured: true,
  },
  {
    title: "Web platforms",
    description:
      "Fast, accessible, search-friendly sites and dashboards built with Next.js and TypeScript.",
    icon: Code2,
    span: "md:col-span-2",
    tags: ["Next.js", "React", "Headless CMS"],
  },
  {
    title: "Mobile apps",
    description:
      "Native-quality iOS and Android apps from a single codebase, released straight to the stores.",
    icon: Smartphone,
    span: "md:col-span-2",
    tags: ["React Native", "Expo", "Store launch"],
  },
  {
    title: "Product design",
    description:
      "Research, flows, UI and design systems that make complex products feel effortless.",
    icon: PenTool,
    span: "md:col-span-2",
    tags: ["UX research", "UI design", "Design systems"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure as code, CI/CD and observability so releases are boring and reliable.",
    icon: Cloud,
    span: "md:col-span-2",
    tags: ["AWS", "Terraform", "CI/CD"],
  },
  {
    title: "Automation & integrations",
    description:
      "We connect the tools your team already uses and remove the manual work between them — from CRM syncs to internal ops bots.",
    icon: Workflow,
    span: "md:col-span-6",
    tags: ["Workflow automation", "API integrations", "Internal tools"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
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
              Automate your ops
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
            eyebrow="What we do"
            title={
              <>
                Everything you need to{" "}
                <span className="font-serif italic text-fog-300">launch</span>{" "}
                and grow.
              </>
            }
            description="Six disciplines, one accountable team. Pick a single service or hand us the whole product."
          />
          <Reveal delay={220}>
            <a
              href="#contact"
              className="btn btn-ghost shrink-0"
            >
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
