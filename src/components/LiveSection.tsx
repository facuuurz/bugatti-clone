import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { PlayIcon, HeartIcon, CommentIcon } from "@/components/icons";
import { liveCards } from "@/lib/content";

export function LiveSection() {
  return (
    <section className="px-6 py-20 sm:px-12 sm:py-28">
      <Reveal>
        <h2 className="font-bug-display text-4xl text-white xl:text-6xl">BUGATTI Live</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {liveCards.map((card, i) => (
            <div
              key={i}
              className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-neutral-900"
            >
              <Image
                src={card.image}
                alt="BUGATTI social post"
                fill
                sizes="(max-width:640px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              {card.isVideo && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 text-black">
                    <PlayIcon className="ml-0.5 h-6 w-6" />
                  </span>
                </div>
              )}
              <div className="absolute bottom-3 left-3 flex items-center gap-4 font-bug-monospace text-[12px] text-white">
                <span className="flex items-center gap-1.5">
                  <HeartIcon className="h-4 w-4" />
                  {card.likes}
                </span>
                <span className="flex items-center gap-1.5">
                  <CommentIcon className="h-4 w-4" />
                  {card.comments}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
