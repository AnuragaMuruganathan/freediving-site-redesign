import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import { courseTitle, courses } from "@/lib/courses";
import { site } from "@/lib/site";
import "./globals.css";

// Jost is the closest open-licence match to the geometric face of the logo wordmark.
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Freediving Amed — Freediving & Yoga in Amed, Bali",
  description:
    "Beachfront freediving school in Amed, Bali. Molchanovs courses from beginner to instructor, small groups of max three, yoga and a welcoming community.",
  openGraph: {
    title: "Freediving Amed — Freediving & Yoga in Amed, Bali",
    description: "Molchanovs freediving courses from beginner to instructor, right on the beach in Amed.",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  image: `${site.url}/img/og.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Amed", addressRegion: "Bali", addressCountry: "ID" },
  sameAs: [site.instagram],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Freediving courses",
    itemListElement: courses.map((c) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Course", name: courseTitle(c), description: c.intro },
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={jost.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-ocean px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
