import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StarField from "@/components/effects/StarField";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Ronin Nexus — Anime Samurai Arcade",
  description:
    "A medieval samurai-era anime gaming portal with animated sakura petals, arcade trials, leaderboards, XP, and achievements.",
  keywords: ["anime gaming", "samurai", "browser games", "leaderboard", "arcade", "ronin"],
  openGraph: {
    title: "Ronin Nexus — Anime Samurai Arcade",
    description: "Free browser games in a moonlit samurai anime theme.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark`}>
      <body className="flex flex-col min-h-screen pt-16 overflow-x-hidden">
        <StarField />
        <Navbar />
        <main className="flex-grow flex flex-col relative z-10">{children}</main>
        <Footer />

        {/* Ambient glow orbs */}
        <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-30%] left-[-15%] w-[60%] h-[60%] rounded-full bg-sakura/[0.05] blur-[180px]" />
          <div className="absolute bottom-[-30%] right-[-15%] w-[60%] h-[60%] rounded-full bg-lantern/[0.04] blur-[180px]" />
          <div className="absolute top-[40%] left-[50%] w-[40%] h-[40%] rounded-full bg-gold/[0.025] blur-[200px]" />
        </div>
      </body>
    </html>
  );
}
