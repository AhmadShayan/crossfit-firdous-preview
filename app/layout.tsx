import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://crossfit-firdous-preview.vercel.app"),
  title: "Crossfit Gym Firdous Branch — Gulberg III, Lahore",
  description:
    "Hardcore CrossFit box in the heart of Gulberg III. 4.7★ rated by 242 athletes. Barbells, WODs, coaches who actually coach. Walk in. Leave stronger.",
  openGraph: {
    title: "Crossfit Gym Firdous Branch — Forged in Gulberg",
    description: "4.7★ CrossFit box in Gulberg III. 242 athletes. Real barbells, real coaching.",
    images: ["/photos/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body className="grit antialiased">{children}</body>
    </html>
  );
}
