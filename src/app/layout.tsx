import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NeuralBackground } from "@/components/background/NeuralBackground";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://tharun-portfolio-theta.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAF9" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} — Portfolio`,
  description: PROFILE.heroSubtitle,
  openGraph: {
    title: `${PROFILE.name} — Portfolio`,
    description: PROFILE.heroSubtitle,
    url: SITE_URL,
    siteName: PROFILE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Portfolio`,
    description: PROFILE.heroSubtitle,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  email: `mailto:${PROFILE.email}`,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: PROFILE.location,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PROFILE.education.institution,
  },
  sameAs: [PROFILE.links.github, PROFILE.links.linkedin, PROFILE.links.leetcode],
  knowsAbout: ["C++17", "Python 3", "SQL", "Git", "GitHub", ...PROFILE.exploring],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('neural-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full text-text antialiased">
        <NeuralBackground />
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-pill focus:bg-accent focus:px-4 focus:py-2 focus:text-14 focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        {children}
        {process.env.NEXT_PUBLIC_VERCEL_ENV ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
