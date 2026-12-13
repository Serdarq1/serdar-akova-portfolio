"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import type { Project, Section } from "@/data/projects";
import { projects } from "@/data/projects";
import Footer from "./Footer";
import MediaFrame from "./MediaFrame";

const Arrow = ({ d, size = 14 }: { d: string; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);
const OUT = "M7 17L17 7M17 7H8M17 7V16";

const PANEL = "rounded-[22px] md:rounded-[28px]";

const SectionTitle = ({ children }: { children: string }) => (
  <h2 className="font-instrument-serif text-center text-4xl md:text-6xl tracking-[-0.02em] leading-[1.05] pt-20 md:pt-32 pb-8 md:pb-12">
    {children}
  </h2>
);

const rowLayout: Record<number, { grid: string; card: string; sizes: string }> = {
  1: { grid: "grid-cols-1", card: "", sizes: "100vw" },
  2: {
    grid: "grid-cols-1 sm:grid-cols-2",
    card: "aspect-[4/5]",
    sizes: "(min-width:640px) 50vw, 100vw",
  },
  3: {
    grid: "grid-cols-1 sm:grid-cols-3",
    card: "aspect-[3/4]",
    sizes: "(min-width:640px) 33vw, 100vw",
  },
  4: {
    grid: "grid-cols-2 lg:grid-cols-4",
    card: "aspect-[9/16]",
    sizes: "(min-width:1024px) 25vw, 50vw",
  },
};

const Highlights = ({
  items,
  tint,
}: {
  items: Extract<Section, { kind: "highlights" }>["items"];
  tint: string;
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  const go = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const mid = track.scrollLeft + track.clientWidth / 2;
    const cards = Array.from(track.children) as HTMLElement[];
    setIndex(
      cards.findIndex((c) => mid < c.offsetLeft + c.clientWidth + 10),
    );
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full bg-black/8 text-black cursor-pointer transition-opacity disabled:opacity-30 disabled:cursor-default";

  return (
    <section className="project-section pb-20 md:pb-32" aria-label="Highlights">
      <SectionTitle>Highlights</SectionTitle>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative flex gap-2.5 md:gap-5 overflow-x-auto snap-x snap-mandatory px-[max(5vw,calc((100vw-1200px)/2))]"
      >
        {items.map((h) => (
          <article
            key={h.title}
            className={`snap-center shrink-0 w-[90vw] max-w-[1200px] grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-[#fff] ${PANEL}`}
          >
            <div
              className="relative overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[480px]"
              style={{ background: tint }}
            >
              <MediaFrame media={[h.media]} sizes="(min-width:768px) 600px, 90vw" />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-14">
              <h3 className="font-instrument-serif text-3xl md:text-5xl tracking-[-0.02em] leading-[1.05]">
                {h.title}
              </h3>
              <p className="mt-5 font-manrope text-base md:text-lg leading-relaxed tracking-tight text-black/70">
                {h.body}
              </p>
            </div>
          </article>
        ))}
      </div>
      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Previous highlight"
            className={arrow}
            disabled={index <= 0}
            onClick={() => go(index - 1)}
          >
            <Arrow d="M15 5l-7 7 7 7" size={18} />
          </button>
          <div className="flex gap-2" aria-hidden>
            {items.map((h, i) => (
              <span
                key={h.title}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-black" : "w-2 bg-black/20"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next highlight"
            className={arrow}
            disabled={index >= items.length - 1}
            onClick={() => go(index + 1)}
          >
            <Arrow d="M9 5l7 7-7 7" size={18} />
          </button>
        </div>
      )}
    </section>
  );
};

const renderSection = (section: Section, i: number, tint: string) => {
  switch (section.kind) {
    case "row": {
      const l = rowLayout[section.items.length];
      return (
        <section key={i} className={`px-2.5 ${i ? "project-section" : ""}`}>
          {section.title && <SectionTitle>{section.title}</SectionTitle>}
          <div className={`grid gap-2.5 ${l.grid}`}>
            {section.items.map((m) => (
              <div
                key={m.src}
                className={`relative overflow-hidden ${PANEL} ${l.card}`}
                style={{
                  background: tint,
                  aspectRatio:
                    section.items.length === 1
                      ? m.frame
                        ? 1.6
                        : (m.ratio ?? 1.6)
                      : undefined,
                }}
              >
                <MediaFrame media={[m]} sizes={l.sizes} eager={i === 0} />
              </div>
            ))}
          </div>
        </section>
      );
    }

    case "highlights":
      return <Highlights key={i} items={section.items} tint={tint} />;

    case "facts":
      return (
        <section key={i} className="project-section px-2.5">
          <SectionTitle>{section.title}</SectionTitle>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {section.items.map((f) => (
              <div
                key={f.value}
                className={`flex flex-col justify-between gap-10 md:min-h-[300px] bg-[#fff] p-7 md:p-9 ${PANEL}`}
              >
                <dt className="order-2 max-w-xs font-manrope text-base md:text-lg leading-snug text-black/70 tracking-tight">
                  {f.label}
                </dt>
                <dd className="order-1 font-instrument-serif text-5xl md:text-6xl tracking-[-0.03em] leading-none">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      );
  }
};

export default function ProjectPage({ project }: { project: Project }) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const arrowCursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const hero = heroRef.current;
    const head = headRef.current;
    if (!overlay || !hero || !head) return;

    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.set(overlay, { yPercent: 100, opacity: 1 });
      gsap.set(hero, { opacity: 0, scale: 1.12 });
      gsap.set(head.querySelectorAll(".reveal"), { opacity: 0, y: 20 });

      const tl = gsap.timeline();
      tl.to(overlay, {
        yPercent: 0,
        duration: 0.55,
        ease: "power3.out",
      })
        .to(
          overlay,
          {
            yPercent: 65,
            opacity: 0,
            duration: 0.95,
            ease: "power3.inOut",
          },
          "+=0.05",
        )
        .to(
          hero,
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
          },
          "<",
        )
        .to(
          head.querySelectorAll(".reveal"),
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.05,
          },
          "-=0.55",
        );
    });

    return () => ctx.revert();
  }, [project.slug]);

  useEffect(() => {
    const cursor = arrowCursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, {
      opacity: 0,
      scale: 0,
      xPercent: -50,
      yPercent: -50,
    });
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("mousemove", move);

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(".arrow-cursor-target"),
    );

    const enter = (el: HTMLElement) => (e: MouseEvent) => {
      el.style.cursor = "none";
      gsap.set(cursor, { x: e.clientX, y: e.clientY });
      gsap.to(cursor, {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });
    };
    const leave = (el: HTMLElement) => () => {
      el.style.cursor = "";
      gsap.to(cursor, {
        opacity: 0,
        scale: 0,
        duration: 0.25,
        ease: "power3.in",
        overwrite: "auto",
      });
    };

    const handlers = targets.map((el) => {
      const onEnter = enter(el);
      const onLeave = leave(el);
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
      return { el, onEnter, onLeave };
    });

    return () => {
      window.removeEventListener("mousemove", move);
      handlers.forEach(({ el, onEnter, onLeave }) => {
        el.style.cursor = "";
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [project.slug]);

  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const id = window.setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>(".project-section")
          .forEach((section) => {
            gsap.from(section, {
              opacity: 0,
              y: 40,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
              },
            });
          });

        ScrollTrigger.refresh();
      });
    }, 400);

    return () => {
      window.clearTimeout(id);
      ctx?.revert();
    };
  }, [project.slug]);

  return (
    <main className="relative w-full bg-[#f4f1ea] text-black overflow-x-hidden">
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[200] bg-[#f4f1ea] pointer-events-none"
        aria-hidden
      />

      <div className="fixed top-0 left-0 w-full z-50 px-5 sm:px-8 md:px-12 py-5 md:py-6 flex items-center justify-between font-manrope text-[0.78rem] tracking-tight bg-[#f4f1ea]/95 md:bg-[#f4f1ea]/40 md:backdrop-blur-xl border-b border-black/5">
        <Link
          href="/#all-work"
          className="group inline-flex items-center gap-2 uppercase tracking-tight text-black"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:-translate-x-1"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          All Work
        </Link>
        <Link
          href="/"
          className="uppercase tracking-tight font-medium text-black"
        >
          Serdar Akova
        </Link>
        <a
          href="mailto:serdar.akova5@gmail.com"
          className="arrow-cursor-target hidden md:inline-flex items-center rounded-full bg-black text-white px-5 py-2 uppercase tracking-tight"
        >
          Contact
        </a>
      </div>

      <div ref={heroRef} className="px-2.5 pt-[78px] md:pt-[92px]">
        <section
          ref={headRef}
          className={`${PANEL} ${project.dark ? "text-white" : "text-black"}`}
          style={{ background: project.tint }}
        >
          <div className="flex min-h-[46vh] md:min-h-[54vh] flex-col items-center justify-center px-5 py-16 text-center">
            <h1 className="reveal font-instrument-serif text-[clamp(3.25rem,10vw,10rem)] leading-[0.92] tracking-[-0.035em]">
              {project.title}
            </h1>
            <p className="reveal mt-5 md:mt-7 max-w-2xl font-manrope text-lg md:text-2xl leading-snug tracking-tight opacity-75">
              {project.tagline}
            </p>
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                className={`reveal arrow-cursor-target mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-manrope text-[15px] font-medium tracking-tight ${
                  project.dark ? "bg-white text-black" : "bg-black text-white"
                }`}
              >
                {project.websiteLabel ?? "Visit website"}
                <Arrow d={OUT} />
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 p-6 md:p-9 font-manrope text-base leading-relaxed tracking-tight">
            <div className="reveal md:col-span-2">
              <p className="text-sm opacity-60 mb-1.5">Date</p>
              <p>{project.date}</p>
            </div>
            <div className="reveal md:col-span-2">
              <p className="text-sm opacity-60 mb-1.5">Location</p>
              <p>{project.location}</p>
            </div>
            <div className="reveal col-span-2 md:col-span-4">
              <p className="text-sm opacity-60 mb-2">Services</p>
              <ul className="flex flex-wrap gap-1.5 text-[15px]">
                {project.services.map((sv) => (
                  <li key={sv} className="rounded-full border border-current px-3.5 py-0.5">
                    {sv}
                  </li>
                ))}
              </ul>
            </div>
            {project.intro && (
              <div className="reveal col-span-2 md:col-span-4">
                <p className="text-sm opacity-60 mb-1.5">About</p>
                <p>{project.intro}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="space-y-2.5 pt-2.5">
        {project.sections.map((section, i) =>
          renderSection(section, i, project.tint),
        )}
      </div>

      <section className="px-2.5 pb-20 md:pb-28">
        <SectionTitle>More work</SectionTitle>
        <ul className="border-b border-black/15">
          {projects
            .filter((p) => p.slug !== project.slug)
            .map((p) => (
              <li key={p.slug} className="border-t border-black/15">
                <Link
                  href={`/work/${p.slug}`}
                  className="group relative grid grid-cols-[1fr_auto] md:grid-cols-12 items-baseline gap-x-6 gap-y-1 px-3 md:px-5 py-5 md:py-6 font-manrope tracking-tight transition-colors hover:bg-black/4"
                >
                  <span className="md:col-span-4 text-lg font-medium">{p.title}</span>
                  <span className="order-3 col-span-2 md:order-none md:col-span-6 text-black/65">
                    {p.tagline}
                  </span>
                  <span className="md:col-span-2 text-right text-sm md:text-base text-black/65">
                    {p.date}
                  </span>
                  <span
                    className="pointer-events-none absolute right-[18%] top-1/2 z-10 hidden md:block h-52 w-52 -translate-y-1/2 overflow-hidden rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{ background: p.tint }}
                    aria-hidden
                  >
                    <MediaFrame media={p.cover} sizes="208px" />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <Footer />

      <div
        ref={arrowCursorRef}
        className="fixed top-0 left-0 z-[300] pointer-events-none flex items-center justify-center w-9 h-9 rounded-full bg-black text-white"
        aria-hidden
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 17L17 7M17 7H8M17 7V16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </main>
  );
}
