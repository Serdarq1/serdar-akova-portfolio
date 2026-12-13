"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CursorTooltip from "./CursorTooltip";
import { ProjectTile } from "./MediaFrame";
import { getProject } from "@/data/projects";
import Link from "next/link";

const featured = ["amble", "velora", "photo-video"].map((slug) => getProject(slug)!);

export default function Projects() {
  const rootRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const sheet = sheetRef.current;
    if (!root || !sheet) return;

    let ctx: gsap.Context | null = null;
    // Scaling this whole section on scroll is too heavy for phones.
    if (!(window.matchMedia("(min-width: 768px) and (hover: hover)").matches)) return;

    const id = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        tl.fromTo(
          sheet,
          { scale: 0.74, borderRadius: 56 },
          { scale: 1, borderRadius: 0, duration: 0.3, ease: "none" },
          0,
        );
        tl.to(
          sheet,
          { scale: 0.74, borderRadius: 56, duration: 0.3, ease: "none" },
          0.7,
        );
      }, root);
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(id);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={rootRef}
      className="relative w-full bg-[#0f0e0c] py-32 overflow-hidden"
    >
      <div
        ref={sheetRef}
        className="relative mx-auto w-screen min-h-screen bg-white p-2.5 md:p-3.5 flex items-center origin-center"
        style={{ willChange: "transform, border-radius" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-2.5 md:gap-3.5 w-full md:h-[86vh]">
          {featured.map((p, i) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className={`project-card group block cursor-pointer aspect-square md:aspect-auto ${
                i === 0 ? "md:row-span-2" : ""
              }`}
            >
              <ProjectTile project={p} sizes="(min-width: 768px) 50vw, 100vw" />
            </Link>
          ))}
        </div>
      </div>

      <CursorTooltip targetSelector=".project-card" />
    </section>
  );
}
