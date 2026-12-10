"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./ui/reveal";

type Shot = { src: string; alt: string; label: string };

const shots: Shot[] = [
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    alt: "The koko builders studio in London",
    label: "The studio",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    alt: "Designers and engineers reviewing work together",
    label: "Design review",
  },
  {
    src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    alt: "Code on a monitor during a build session",
    label: "Build day",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998",
    alt: "Team sketching product flows on a whiteboard",
    label: "Discovery sprint",
  },
  {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    alt: "The team working at their desks",
    label: "Deep work",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
    alt: "A product designer working on interface details",
    label: "Interface craft",
  },
  {
    src: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    alt: "A project kick-off meeting",
    label: "Kick-off",
  },
  {
    src: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
    alt: "Design and brand artefacts laid out on a desk",
    label: "Brand work",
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

export function StudioGallery() {
  return (
    <section
      aria-label="Inside the koko builders studio"
      className="relative overflow-hidden border-t border-white/[0.06] py-16 sm:py-20"
    >
      <div className="container-x mb-8 flex items-end justify-between gap-6">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Inside the studio
          </span>
        </Reveal>
        <Reveal delay={120} className="hidden sm:block">
          <p className="text-[12px] text-fog-500">
            One small team. Eight years. A lot of shipped product.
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
            <span className="link-underline">Come and see the studio</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
