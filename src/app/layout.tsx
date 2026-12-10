import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "koko builders - Digital Innovation Studio",
  description: "Premium digital innovation studio specializing in AI, software development, creative design, and digital experiences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}