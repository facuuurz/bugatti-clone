import { SiteHeader } from "@/components/SiteHeader";
import { HeroReel } from "@/components/HeroReel";
import { MaisonSection } from "@/components/MaisonSection";
import { QuoteBand } from "@/components/QuoteBand";
import { ModelsSection } from "@/components/ModelsSection";
import { SurMesureSection } from "@/components/SurMesureSection";
import { LiveSection } from "@/components/LiveSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:font-bug-monospace focus:text-[12px] focus:uppercase focus:text-black"
      >
        Skip to content
      </a>
      <h1 className="sr-only">BUGATTI — Official Website</h1>
      <SiteHeader />
      <main id="main">
        <HeroReel
          href="/en/solitaire/fkp-hommage"
          video="/videos/fkp-hommage.mp4"
          wordmark="/logos/veyron-fkp.svg"
          wordmarkAlt="Veyron"
          wordmarkClass="[filter:brightness(0)_invert(1)]"
          eyebrow="Honoring the Veyron and its visionary creator"
          cta="Witness the legend"
        />

        <HeroReel
          href="/en/solitaire/overview"
          video="/videos/solitaire.mp4"
          wordmark="/logos/solitaire.svg"
          wordmarkAlt="Solitaire"
          wordmarkClass="[filter:brightness(0)_invert(1)] w-[320px] sm:w-[480px]"
          eyebrow="Rooted in tradition. Built to leave a legacy."
          cta="Discover the Programme Solitaire"
        />

        <MaisonSection />
        <QuoteBand />
        <ModelsSection />
        <SurMesureSection />
        <LiveSection />
      </main>
      <SiteFooter />
    </>
  );
}
