import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Bugatti proprietary fonts — self-hosted from the original site, used for
// fidelity replication of the clone only.
const bugDisplay = localFont({
  src: "../../public/fonts/BUGATTIDisplay-Regular.woff2",
  variable: "--font-bug-display",
  weight: "400",
  display: "swap",
});

const bugText = localFont({
  src: [
    { path: "../../public/fonts/BUGATTIText-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/BUGATTIText-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-bug-text",
  display: "swap",
});

const bugMono = localFont({
  src: "../../public/fonts/BUGATTIMonospace-Regular.woff2",
  variable: "--font-bug-monospace",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Official BUGATTI Website | BUGATTI",
  description:
    "Discover the home of BUGATTI. Experience the incomparable nature of the hyper luxury brand and all its offering. From Molsheim to the racetracks.",
  icons: { icon: "/seo/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bugDisplay.variable} ${bugText.variable} ${bugMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-white">{children}</body>
    </html>
  );
}
