"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const items = [
  {
    title: "App & Web Development",
    body: "iOS and Apple Watch apps in Swift, and web platforms in Next.js, TypeScript and Python. I handle the design, code, auth, payments and launch. Amble is live on the App Store, and Velora is used by multiple paying salons.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 6l-5 6 5 6" />
        <path d="M15 6l5 6-5 6" />
      </svg>
    ),
  },
  {
    title: "Social Media & Paid Ads",
    body: "Organic growth and Meta Ads run from the same data. I grew an Instagram page from 700K to 11M monthly views in three months, and I manage campaigns for e-commerce brands, beauty salons and cafes, from tracking setup to weekly reporting.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M7.5 7.5L11 16.5" />
        <path d="M16.5 7.5L13 16.5" />
        <path d="M8 6h8" />
      </svg>
    ),
  },
  {
    title: "Content Production",
    body: "On-location photo and video shoots, short-form editing, color and ad creatives. I write hook-first scripts and cut fast in Premiere Pro and CapCut, with AI image tools to test more variations every week.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.2" />
      </svg>
    ),
  },
  {
    title: "AI Workflows & Analytics",
    body: "Automations that take routine work off a small team. Claude, Slack, Sentry, PostHog, n8n and the OpenAI API connected into systems that triage bugs, draft support replies and report on what users do.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" />
      </svg>
    ),
  },
];

export default function Expertise() {
  const rootRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    let ctx: gsap.Context | null = null;
    const id = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const totalScroll = () => track.scrollWidth - window.innerWidth;

        // Blur on a strip this wide is too heavy for phones; they get the fade only.
        const blur = window.matchMedia("(min-width: 768px) and (hover: hover)").matches;
        gsap.set(track, { filter: blur ? "blur(18px)" : "none", opacity: 0.55 });

        gsap.to(track, {
          ...(blur && { filter: "blur(0px)" }),
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        });

        // One timeline for slides and line, so the scrub smoothing can't split them.
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: root,
              pin: true,
              scrub: 1,
              start: "top top",
              end: () => `+=${totalScroll()}`,
              invalidateOnRefresh: true,
            },
          })
          .to(track, { x: () => -totalScroll() }, 0)
          .fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1 }, 0);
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
      ref={rootRef}
      className="relative w-full h-screen overflow-hidden bg-black text-white"
    >
      <div
        ref={trackRef}
        className="relative z-10 h-full pt-32 pb-10 flex flex-nowrap"
        style={{ width: `${(items.length + 1) * 100}vw` }}
      >
        <div className="w-screen h-full shrink-0 flex flex-col items-start justify-center px-6 md:px-16 text-left">
          <h2
            className="font-instrument-serif font-medium leading-[0.95]"
            style={{
              fontSize: "clamp(3rem, min(11vw, 22vh), 12rem)",
              letterSpacing: "-0.04em",
            }}
          >
            <span className="italic font-normal pr-[0.02em]">W</span>hat{" "}
            <span className="italic font-light">I</span>{" "}
            <span className="italic font-normal pr-[0.02em]">D</span>o
          </h2>
          <p className="mt-10 font-manrope text-base md:text-lg text-white/65 tracking-tight max-w-2xl leading-relaxed">
            I work on both halves of a product: making it, and making people care about it. Over the past few years I&apos;ve launched my own iOS app and SaaS platform, built websites and portals for clients, and run social media, ads and shoots for more than a dozen brands.
          </p>
          <span className="mt-12 inline-flex items-center gap-3 font-manrope text-xs tracking-tight text-white/40">
            <svg
              width="28"
              height="10"
              viewBox="0 0 28 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            >
              <path d="M1 5h26M22 1l5 4-5 4" />
            </svg>
          </span>
        </div>

        {items.map((it, i) => (
          <div
            key={i}
            className="w-screen h-full shrink-0 flex items-center px-6 md:px-16"
          >
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-8">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white/80">
                  <span className="w-6 h-6 block">{it.icon}</span>
                </span>
                <p className="font-manrope text-xs uppercase tracking-tight text-white/40">
                  0{i + 1} / 0{items.length}
                </p>
              </div>
              <h3 className="font-instrument-serif text-5xl md:text-7xl tracking-tight leading-[0.95]">
                {it.title}
              </h3>
              <div className="h-px bg-white/20 my-8 w-2/3" />
              <p className="font-manrope text-base md:text-lg text-white/65 tracking-tight leading-relaxed">
                {it.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute top-28 left-0 right-0 z-20 px-6 md:px-16 flex items-center gap-8">
        <span className="font-manrope text-xs uppercase tracking-tight text-white/45 whitespace-nowrap">
          Expertise
        </span>
        <div className="relative flex-1 h-px bg-white/12">
          {items.map((_, i) => (
            <span
              key={i}
              className="absolute top-1/2 -translate-y-1/2 w-px h-2 bg-white/20"
              style={{ left: `${((i + 1) / items.length) * 100}%` }}
            />
          ))}
          <div
            ref={progressRef}
            className="absolute left-0 top-0 h-px w-full origin-left bg-white"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
