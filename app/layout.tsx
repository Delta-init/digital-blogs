import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import "react-quill-new/dist/quill.snow.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Delta Institutions | Journal",
  description:
    "Essays, research and perspectives from Delta Institutions on markets, learning and craft.",
  keywords: "delta institutions, blog, journal, markets, research",
  openGraph: {
    title: "Delta Institutions | Journal",
    description:
      "Essays, research and perspectives from Delta Institutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Delta Institutions | Journal",
    description:
      "Essays, research and perspectives from Delta Institutions.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
