import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Onam 2026 — Athapookkalam Colorizer",
  description:
    "A modern Kerala heritage landing page for Onam 2026 with an interactive Athapookkalam floral pattern colorizer.",
  keywords: ["Onam 2026", "Athapookkalam", "Kerala", "Sadhya", "Vallam Kali", "Pulikali"],
  openGraph: {
    title: "Onam 2026 — Athapookkalam Colorizer",
    description: "Design a floral pookkalam and explore Kerala's harvest festival.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${jakarta.variable} dark`}>
      <body className="min-h-screen overflow-x-hidden bg-[#0C1B13] font-sans text-[#FDFBF7]">
        {children}
      </body>
    </html>
  );
}
