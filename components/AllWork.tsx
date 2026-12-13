"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import CursorTooltip from "./CursorTooltip";
import { ProjectTile } from "./MediaFrame";
import { projects } from "@/data/projects";

const filters = ["All", "Products & websites", "Growth & creative"] as const;

export default function AllWork() {
  const rootRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  // The grid changes height, so everything below needs new scroll positions.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  useEffect(() => {
    const root = rootRef.current;
    const headline = headlineRef.current;
    if (!root || !headline) return;

    let ctx: gsap.Context | null = null;
    const startId = window.setTimeout(() => {
    ctx = gsap.context(() => {
      const blur = window.matchMedia("(min-width: 768px) and (hover: hover)").matches; // blur is too heavy for phones
      gsap.fromTo(
        headline,
        { y: 220, opacity: 0.25, ...(blur && { filter: "blur(22px)" }) },
        {
          y: 0,
          ...(blur && { filter: "blur(0px)" }),
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: headline,
            start: "top 95%",
            end: "top 35%",
            scrub: 1,
          },
        },
      );
    }, root);
    }, 300);

    return () => {
      window.clearTimeout(startId);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="all-work"
      ref={rootRef}
      className="relative w-full bg-[#f4f1ea] text-black overflow-hidden"
    >
      <div className="min-h-screen flex items-center justify-center px-6">
        <h2
          ref={headlineRef}
          className="font-instrument-serif text-center text-[clamp(2.5rem,9vw,10rem)] leading-[0.95] tracking-[-0.04em] max-w-[1500px]"
        >
          Creating digital products
          <br />
          that are made <span className="text-indigo-600 ">to last.</span>
        </h2>
      </div>

      <div className="px-2.5 md:px-3.5 pb-32">
        <div
          role="group"
          aria-label="Filter projects"
          className="mx-auto mb-6 md:mb-8 flex w-fit max-w-full gap-1 rounded-full bg-[#fff] p-1.5 font-manrope text-[13px] md:text-[15px] font-medium tracking-tight"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 md:px-5 py-2 whitespace-nowrap cursor-pointer transition-colors ${
                filter === f
                  ? "bg-black text-white"
                  : "text-black/65 hover:text-black"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-3.5">
          {projects
            .filter((p) => filter === "All" || p.group === filter)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="allwork-card group block aspect-square"
              >
                <ProjectTile
                  project={p}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </Link>
            ))}
        </div>
      </div>

      <CursorTooltip targetSelector=".allwork-card" />
    </section>
  );
}
