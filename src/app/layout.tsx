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
    default: "koko builders — Construction & renovation in London",
    template: "%s — koko builders",
  },
  description:
    "koko builders is a family-run construction firm in west London. Extensions, loft conversions, full renovations, new builds and commercial fit-outs — fixed-price quotes, directly employed trades, 12-month guarantee.",
  keywords: [
    "builders London",
    "construction company London",
    "house extension",
    "loft conversion",
    "home renovation",
    "kitchen fitting",
    "new build",
    "commercial fit out",
    "Hounslow",
    "United Kingdom",
  ],
  openGraph: {
    title: "koko builders — Construction & renovation in London",
    description:
      "Extensions, loft conversions, renovations and new builds across west London. Fixed-price quotes, directly employed trades, finished to a standard we'd accept at home.",
    type: "website",
    locale: "en_GB",
    siteName: "koko builders",
  },
  twitter: {
    card: "summary_large_image",
    title: "koko builders — Construction & renovation in London",
    description:
      "Extensions, loft conversions, renovations and new builds across west London.",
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
