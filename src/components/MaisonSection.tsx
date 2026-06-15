import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { LearnMore } from "@/components/Pill";
import { maisonCards } from "@/lib/content";

export function MaisonSection() {
  return (
    <section className="px-6 py-20 sm:px-12 sm:py-28">
      <Reveal>
        <h2 className="font-bug-display text-4xl text-white xl:text-6xl">La Maison BUGATTI</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-5">
          {maisonCards.map((card) => (
            <a key={card.title} href={card.href} className="group block">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm bg-neutral-900">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width:640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-bug-display text-2xl text-white">{card.title}</h3>
              <div className="mt-3">
                <LearnMore />
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
