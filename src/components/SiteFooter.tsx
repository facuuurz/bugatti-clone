import {
  LinkedInIcon,
  InstagramIcon,
  XIcon,
  YouTubeIcon,
  FacebookIcon,
} from "@/components/icons";
import { footerColumns, legalLinks } from "@/lib/content";

const socials = [
  { Icon: LinkedInIcon, label: "LinkedIn", href: "https://www.linkedin.com/company/bugatti/" },
  { Icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/bugatti" },
  { Icon: XIcon, label: "X", href: "https://x.com/Bugatti" },
  { Icon: YouTubeIcon, label: "YouTube", href: "https://www.youtube.com/channel/UC2qmmoQdJXLmre794U6zjXw" },
  { Icon: FacebookIcon, label: "Facebook", href: "https://www.facebook.com/bugatti/" },
];

export function SiteFooter() {
  return (
    <footer className="bg-grey-dark/30 px-6 pb-12 pt-16 sm:px-12 sm:pt-20">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h3 className="font-bug-monospace text-[12px] uppercase tracking-[0.2em] text-grey">
              {col.title}
            </h3>
            <ul className="mt-6 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-bug-text text-[15px] text-white transition-opacity hover:opacity-60"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-6">
          <p className="font-bug-text text-[15px] font-bold text-white">
            <sup>&reg;</sup> 2026 BUGATTI Automobiles S.A.S.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bug-text text-[13px] text-white/80">
            {legalLinks.map((l) => (
              <li key={l}>
                <a href="#" className="transition-opacity hover:opacity-60">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-4">
            {socials.map(({ Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bug-monospace text-[12px] uppercase tracking-[0.2em] text-grey">
            Language
          </h3>
          <ul className="mt-6 flex gap-5 font-bug-text text-[15px]">
            <li className="text-grey">English</li>
            <li>
              <a href="#" className="text-white transition-opacity hover:opacity-60">
                Français
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
