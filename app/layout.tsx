import type { Metadata } from "next";
import { Anton, Inter_Tight, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";
import { RevealObserver } from "@/components/RevealObserver";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Navbar wordmark
const spartans = localFont({
  src: "./fonts/spartans.otf",
  variable: "--font-spartans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.schsxcteam.com"),
  title: {
    default: "Sage Creek XC",
    template: "%s · Sage Creek XC",
  },
  description:
    "Sage Creek High School cross country, Carlsbad, CA. 2026 CIF Division IV boys and girls state champions.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${interTight.variable} ${jetbrains.variable} ${spartans.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <RevealObserver />
        <AgentationProvider />
      </body>
    </html>
  );
}
