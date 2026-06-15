import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { LearnMore } from "@/components/Pill";

export function SurMesureSection() {
  return (
    <section className="px-6 py-20 sm:px-12 sm:py-28">
      <Reveal>
        <h2 className="font-bug-display text-4xl text-white xl:text-6xl">BUGATTI Sur Mesure</h2>
        <p className="mt-4 font-bug-text text-base text-white">
          The pinnacle of automotive engineering and ultra-luxury lifestyle.
        </p>

        <a
          href="/en/about/sur-mesure"
          className="group mt-10 grid grid-cols-1 overflow-hidden rounded-sm bg-neutral-950 md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[560px]">
            <Image
              src="/images/heritage-macaron.jpg"
              alt="a person wearing gloves is painting a bugatti logo"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-14">
            <div>
              <h3 className="font-bug-display text-3xl leading-tight text-white sm:text-5xl">
                Heritage, Craftsmanship and Innovation
              </h3>
              <p className="mt-6 max-w-md font-bug-monospace text-[12px] leading-5 text-grey">
                At BUGATTI, we translate our customers&rsquo; visions to create unique pieces of
                personalized automotive art.
              </p>
            </div>
            <LearnMore>Learn more about Sur Mesure</LearnMore>
          </div>
        </a>
      </Reveal>
    </section>
  );
}
