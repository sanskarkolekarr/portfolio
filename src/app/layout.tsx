import type { Metadata } from "next";
import { Anton, Inter, IBM_Plex_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const caveat = Caveat({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanskar.biz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: `${portfolioData.identity.fullName} — AI Automation & Systems Builder`,
  description: portfolioData.meta.description,
  keywords: [
    "Sanskar Kolekar",
    "sanskar.biz",
    "Flodon",
    "AI Automation",
    "AI Freelancer Pune",
    "n8n",
    "WhatsApp AI Bot",
    "Business Systems",
  ],
  authors: [{ name: portfolioData.identity.fullName, url: siteUrl }],
  creator: portfolioData.identity.fullName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    url: siteUrl,
    title: `${portfolioData.identity.fullName} — AI Automation & Systems Builder`,
    siteName: portfolioData.identity.fullName,
    description: portfolioData.meta.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.identity.fullName} — AI Automation & Systems Builder`,
    description: portfolioData.meta.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: portfolioData.identity.fullName,
      url: siteUrl,
      image: `${siteUrl}/hero-portrait.png`,
      email: "mailto:sanskarkolekarr@gmail.com",
      jobTitle: portfolioData.identity.currentlyValue,
      description: portfolioData.meta.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      affiliation: {
        "@type": "Organization",
        name: "Flodon",
      },
      knowsAbout: [
        "AI Agents",
        "Workflow Automation",
        "n8n",
        "WhatsApp Business Automation",
        "Next.js",
        "Python",
        "FastAPI",
        "Business Systems",
      ],
      sameAs: portfolioData.socials
        .filter((s) => s.href.startsWith("http"))
        .map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: portfolioData.identity.fullName,
      description: portfolioData.meta.description,
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${ibmPlexMono.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-cream antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
