"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Media, Project } from "@/data/projects";

// Plays only while on screen, so a page full of clips stays smooth.
function Clip({ media }: { media: Media }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.autoplay = false;
      el.pause();
      return;
    }
    el.muted = true; // React leaves this out of server HTML; autoplay needs it
    const io = new IntersectionObserver((entries) => {
      // Changes can arrive batched; only the latest one counts.
      if (entries[entries.length - 1].isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={media.src}
      aria-label={media.alt}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="absolute inset-0 w-full h-full object-cover"
      style={{ objectPosition: media.position }}
    />
  );
}

const Fill = ({
  media,
  sizes,
  eager,
  className = "object-cover",
}: {
  media: Media;
  sizes: string;
  eager?: boolean;
  className?: string;
}) =>
  media.type === "video" ? (
    <Clip media={media} />
  ) : (
    <Image
      src={media.src}
      alt={media.alt ?? ""}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={className}
      style={{ objectPosition: media.position }}
    />
  );

/** Fills its (relative, tinted) parent with one or more framed media. */
export default function MediaFrame({
  media,
  sizes,
  eager,
}: {
  media: Media[];
  sizes: string;
  eager?: boolean;
}) {
  const [first] = media;
  const shared = { sizes, eager };

  switch (first.frame) {
    case "phone":
      return (
        <div className="absolute inset-0 flex items-center justify-center gap-[5%]">
          {media.map((m) => (
            <div
              key={m.src}
              className="relative h-[82%] shrink-0 overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
              style={{
                aspectRatio: m.ratio ?? 0.4535,
                borderRadius: "9% / 4.2%",
              }}
            >
              <Fill media={m} {...shared} />
            </div>
          ))}
        </div>
      );

    case "screen":
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="relative w-[84%] overflow-hidden rounded-xl md:rounded-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
            style={{ aspectRatio: first.ratio ?? 1.6 }}
          >
            <Fill media={first} {...shared} />
          </div>
        </div>
      );

    case "bleed":
      return (
        <div
          className="absolute left-[9%] top-[14%] h-[90%] overflow-hidden rounded-tl-xl md:rounded-tl-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
          style={{ aspectRatio: first.ratio ?? 1.6 }}
        >
          <Fill media={first} sizes="(min-width:768px) 80vw, 120vw" eager={eager} />
        </div>
      );

    case "blend":
      return (
        <Fill media={first} {...shared} className="object-contain object-bottom" />
      );

    default:
      return <Fill media={first} {...shared} />;
  }
}

/** The project card: cover, second image on hover, name always readable. */
export function ProjectTile({
  project,
  className = "",
  sizes,
  eager,
}: {
  project: Project;
  className?: string;
  sizes: string;
  eager?: boolean;
}) {
  const layer = "absolute inset-0";
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[22px] md:rounded-[28px] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[0.97] motion-reduce:transition-none ${className}`}
      style={{ background: project.tint }}
    >
      <div className={layer}>
        <MediaFrame media={project.cover} sizes={sizes} eager={eager} />
      </div>
      <div
        className={`${layer} hidden md:block opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
        style={{ background: project.tint }}
        aria-hidden
      >
        <MediaFrame media={[project.coverHover]} sizes={sizes} />
      </div>
      <span className="absolute left-4 bottom-4 md:left-5 md:bottom-5 rounded-full bg-[#fff] px-4 py-2 font-manrope text-sm font-medium tracking-tight text-black shadow-[0_2px_12px_rgba(0,0,0,0.12)]">
        {project.title}
      </span>
    </div>
  );
}
