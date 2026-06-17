import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-manrope",
});

const cormorant = Cormorant_Garamond({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Forever Love Story | Luxury Digital Love Album",
  description:
    "A cinematic luxury love story with love timeline, engagement memories, interactive gallery, love letter, music, and forever screen.",
  keywords: [
    "luxury love album",
    "digital love album",
    "cinematic love story",
    "love gallery",
    "love story website",
  ],
  openGraph: {
    description:
      "A premium cinematic love album crafted as an emotional love story experience.",
    images: [
      {
        alt: "Couple sharing a quiet kiss on a spiral staircase",
        height: 1600,
        url: "https://images.unsplash.com/photo-1744300313580-f0d4b98116e9?auto=format&fit=crop&w=1600&q=85",
        width: 1200,
      },
    ],
    title: "Forever Love Story",
    type: "website",
  },
  robots: {
    follow: true,
    index: true,
  },
  twitter: {
    card: "summary_large_image",
    description: "A cinematic luxury love album crafted as a love story.",
    images: [
      "https://images.unsplash.com/photo-1744300313580-f0d4b98116e9?auto=format&fit=crop&w=1600&q=85",
    ],
    title: "Forever Love Story",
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
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden">{children}</body>
    </html>
  );
}
