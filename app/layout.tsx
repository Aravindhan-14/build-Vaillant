import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BuildVaillant | Digital Products, Software & AI Solutions",
  description:
    "BuildVaillant is a digital product and AI development studio building websites, software products, SaaS platforms and AI-powered solutions for businesses.",
  openGraph: {
    title: "BuildVaillant | Digital Products, Software & AI Solutions",
    description:
      "BuildVaillant helps businesses design, build, launch and manage digital products, software and AI solutions — backed by 365-day support.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BuildVaillant | Digital Products, Software & AI Solutions",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-body bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
