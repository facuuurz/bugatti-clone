import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function QuoteBand() {
  return (
    <section className="flex justify-center px-6 py-16 sm:py-24">
      <Reveal className="w-full max-w-5xl">
        <Image
          src="/logos/quote-if-comparable.svg"
          alt="If comparable, it is no longer Bugatti."
          width={1246}
          height={232}
          className="mx-auto h-auto w-full [filter:brightness(0)_invert(1)]"
        />
      </Reveal>
    </section>
  );
}
