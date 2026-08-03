import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import AnalyticsConsent from "./AnalyticsConsent";
import { withBasePath } from "./asset-path";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pradhyumna | Sustainable Energy Systems",
  description:
    "Sustainable energy systems professional connecting engineering, analysis, and implementation.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: withBasePath("/favicon.svg"),
    shortcut: withBasePath("/favicon.svg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={
          {
            "--forest-image": `url("${withBasePath("/images/forest-hero.png")}")`,
          } as CSSProperties
        }
      >
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
