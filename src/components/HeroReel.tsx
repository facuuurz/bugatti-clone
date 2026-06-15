"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Pill } from "@/components/Pill";

interface HeroReelProps {
  href: string;
  video: string;
  poster?: string;
  wordmark: string;
  wordmarkAlt: string;
  wordmarkClass?: string;
  eyebrow: string;
  cta: string;
  /** show big display heading under the wordmark (FKP hero) */
  heading?: string;
}

export function HeroReel({
  href,
  video,
  poster,
  wordmark,
  wordmarkAlt,
  wordmarkClass = "",
  eyebrow,
  cta,
  heading,
}: HeroReelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      v.removeAttribute("autoplay");
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <a href={href} className="group relative block h-[100svh] w-full overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={video} type="video/mp4" />
      </video>

      <div className="bg-media-scrim absolute inset-0" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <Image
          src={wordmark}
          alt={wordmarkAlt}
          width={520}
          height={150}
          priority
          className={`h-auto w-[280px] sm:w-[420px] ${wordmarkClass}`}
        />
        {heading && (
          <h1 className="mt-6 font-bug-display text-4xl tracking-wide text-white sm:text-6xl">
            {heading}
          </h1>
        )}
        <p className="eyebrow mt-5 text-grey-light">{eyebrow}</p>
        <Pill className="mt-8">{cta}</Pill>
      </div>
    </a>
  );
}
