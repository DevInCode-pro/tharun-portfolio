import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Display font for headings
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Clean body font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Monospace font reserved strictly for tiny labels and metadata tags
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tharun-portfolio.vercel.app"),
  title: "Tharun Dev D — Student Developer Portfolio",
  description:
    "CS-adjacent B.Tech AI & Data Science student at CIT Chennai, into algorithms, IoT hardware, and AI. LeetCode Knight (2,064 rating, Top 1.89%).",
  openGraph: {
    title: "Tharun Dev D — Student Developer Portfolio",
    description:
      "CS-adjacent student at CIT Chennai, into algorithms, IoT, and AI. Looking for internships and collabs.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tharun Dev D — Student Developer Portfolio",
    description:
      "CS-adjacent student at CIT Chennai, into algorithms, IoT, and AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-[#FAFAF7] text-[#0F172A] transition-colors duration-200 dark:bg-[#0F172A] dark:text-[#F4F4F4]">
        {children}
      </body>
    </html>
  );
}
