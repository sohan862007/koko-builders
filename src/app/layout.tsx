import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kokobuilders.co.uk"),
  title: {
    default: "koko builders — Digital product studio",
    template: "%s — koko builders",
  },
  description:
    "koko builders is a London-based digital product studio. We design and build high-performance websites, mobile apps and AI systems for ambitious teams.",
  keywords: [
    "digital studio",
    "web development",
    "app development",
    "product design",
    "AI",
    "London",
    "United Kingdom",
  ],
  openGraph: {
    title: "koko builders — Digital product studio",
    description:
      "We design and build high-performance websites, mobile apps and AI systems for ambitious teams.",
    type: "website",
    locale: "en_GB",
    siteName: "koko builders",
  },
  twitter: {
    card: "summary_large_image",
    title: "koko builders — Digital product studio",
    description:
      "We design and build high-performance websites, mobile apps and AI systems.",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%238B5CF6'/%3E%3Ctext x='16' y='23' font-family='Arial,Helvetica,sans-serif' font-size='19' font-weight='700' fill='%2306070A' text-anchor='middle'%3Ek%3C/text%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-ink-950 font-sans text-fog-100 antialiased">
        {children}
      </body>
    </html>
  );
}
