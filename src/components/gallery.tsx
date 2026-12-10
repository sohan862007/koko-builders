"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./ui/reveal";

type Shot = { src: string; alt: string; label: string };

const shots: Shot[] = [
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
    alt: "A koko builders site mid-construction with scaffolding and concrete",
    label: "On site",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd",
    alt: "Two trades in hard hats working on a residential build",
    label: "The crew",
  },
  {
    src: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15",
    alt: "A crane lifting materials above a London construction site",
    label: "Steel going up",
  },
  {
    src: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343",
    alt: "A finished contemporary home extension at dusk",
    label: "Handover day",
  },
  {
    src: "https://images.unsplash.com/photo-1541976590-713941681591",
    alt: "Builders checking drawings together on site",
    label: "Setting out",
  },
  {
    src: "https://images.unsplash.com/photo-1505798577917-a65157d3320a",
    alt: "A bricklayer working on an exterior wall",
    label: "Brickwork",
  },
  {
    src: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77",
    alt: "Engineers reviewing plans in a workshop",
    label: "First fix",
  },
  {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12",
    alt: "A site engineer inspecting work under construction",
    label: "Quality check",
  },
];

function Row({ items, reverse = false }: { items: Shot[]; reverse?: boolean }) {
  return (
    <div className="group/row mask-fade-x overflow-hidden">
      <div
        className="flex w-max animate-marquee group-hover/row:[animation-play-state:paused]"
        style={{
          animationDirection: reverse ? "reverse" : "normal",
          animationDuration: reverse ? "52s" : "44s",
        }}
      >
        {[...items, ...items].map((shot, index) => (
          <figure
            key={`${shot.label}-${index}`}
            className="group/card relative mr-4 aspect-[4/3] w-[220px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 transition-colors duration-500 hover:border-white/20 sm:w-[290px]"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(max-width: 640px) 220px, 290px"
              className="object-cover grayscale-[40%] transition-all duration-700 ease-out group-hover/card:scale-[1.06] group-hover/card:grayscale-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
            <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-1.5 items-center justify-between text-[10.5px] font-medium uppercase tracking-[0.16em] text-fog-100 opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100">
              {shot.label}
              <span className="text-brand-300">✦</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function SiteGallery() {
  return (
    <section
      aria-label="Photos from koko builders sites"
      className="relative overflow-hidden border-t border-white/[0.06] py-16 sm:py-20"
    >
      <div className="container-x mb-8 flex items-end justify-between gap-6">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            From the site
          </span>
        </Reveal>
        <Reveal delay={120} className="hidden sm:block">
          <p className="text-[12px] text-fog-500">
            Eighteen years. Hundreds of early starts. No skipped steps.
          </p>
        </Reveal>
      </div>

      <div className="space-y-4">
        <Row items={shots} />
        <Row items={[...shots].reverse()} reverse />
      </div>

      <div className="container-x mt-8 flex justify-center">
        <Reveal delay={80}>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-fog-200 transition-colors hover:text-brand-300"
          >
            <span className="link-underline">Walk a live site with us</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
