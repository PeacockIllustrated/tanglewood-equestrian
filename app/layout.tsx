import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, Inter_Tight, EB_Garamond } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

/*
  Trajan Pro is the brand face, self-hosted from public/fonts. It is the exact
  letterform in the wordmark, and it is capitals only, so sentence-case strings
  render as capitals by design.
*/
const trajan = localFont({
  variable: "--font-trajan",
  src: [
    { path: "../public/fonts/TrajanPro-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/TrajanPro-Bold.otf", weight: "700", style: "normal" },
  ],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["500", "600"],
  display: "swap",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  style: ["italic"],
  weight: ["400"],
  display: "swap",
});

/*
  The canonical and Open Graph URL are deferred until the live domain is
  confirmed (see docs/KNOWN_ISSUES.md). metadataBase reads from an environment
  variable so the intended domain can be switched on without a code change.
*/
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tanglewoodequestrian.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Tanglewood Equestrian, an exceptional experience for horse and rider",
  description:
    "A premium equestrian centre in the Northumberland countryside near Morpeth. Livery, coaching and community, delivered without compromise.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Tanglewood Equestrian",
    title: "Tanglewood Equestrian",
    description:
      "A premium home for horse and rider in the Northumberland countryside.",
    // The share image comes from app/opengraph-image.tsx, composed in the
    // brand system rather than a raw hero crop.
  },
};

/*
  The root layout carries only what every part of the product shares: fonts,
  global styles, the skip link, smooth scrolling and the film grain. The
  marketing page's chrome (nav, scroll progress, the visit footer) lives in
  app/(site)/layout.tsx; the unlisted yard preview carries its own shell in
  app/yard/layout.tsx.
*/
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${trajan.variable} ${inter.variable} ${interTight.variable} ${garamond.variable}`}
    >
      <body>
        {/* React hoists this to <head>: the preload scrim's mark is the
            first meaningful paint, so it loads at the highest priority. */}
        <link
          rel="preload"
          as="image"
          href="/logos/twe-icon-reversed.svg"
          fetchPriority="high"
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        {/* Filmic texture over everything; static, decorative, non-interactive. */}
        <div className="film-grain" aria-hidden="true" />
        <SmoothScroll />
      </body>
    </html>
  );
}
