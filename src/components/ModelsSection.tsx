"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { LearnMore } from "@/components/Pill";
import { models } from "@/lib/content";
import type { ModelCard } from "@/types/content";

function ModelTile({ model }: { model: ModelCard }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !model.video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        const v = videoRef.current;
        if (!v || reduce) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [model.video]);

  return (
    <a
      ref={ref}
      href={model.href}
      className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-neutral-950"
    >
      {model.video ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          muted
          loop
          playsInline
          preload="metadata"
          poster={model.image}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={model.video} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={model.image}
          alt={model.name}
          fill
          sizes="(max-width:640px) 100vw, 50vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* top eyebrow + wordmark */}
      <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-10 text-center">
        <span className="eyebrow text-white/90">{model.eyebrow}</span>
        <Image
          src={model.wordmark}
          alt={model.name}
          width={446}
          height={134}
          className="mt-3 h-auto w-[60%] max-w-[300px] [filter:brightness(0)_invert(1)]"
        />
      </div>

      {/* bottom learn more */}
      <div
        className={`absolute inset-x-0 bottom-0 flex justify-center pb-10 transition-opacity duration-300 ${
          inView ? "opacity-100" : "opacity-100"
        } sm:opacity-0 sm:group-hover:opacity-100`}
      >
        <LearnMore />
      </div>
    </a>
  );
}

export function ModelsSection() {
  return (
    <section className="px-6 py-20 sm:px-12 sm:py-28">
      <Reveal>
        <h2 className="font-bug-display text-4xl text-white xl:text-6xl">Our Hyper Sports Cars</h2>
        <div className="mt-10 rounded-sm bg-gradient-to-b from-neutral-900/40 to-black p-3 sm:p-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {models.map((m) => (
              <ModelTile key={m.slug} model={m} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
