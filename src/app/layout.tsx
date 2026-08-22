import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKYRIFT X1 — The Sky. Redefined.",
  description: "Autonomous aerial intelligence engineered for the next generation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
