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
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-N2C2XP987C"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;

              var analyticsAllowed = false;
              try {
                analyticsAllowed = window.localStorage.getItem('portfolio-analytics-consent') === 'accepted';
              } catch (error) {}

              gtag('consent', 'default', {
                analytics_storage: analyticsAllowed ? 'granted' : 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500
              });
              gtag('js', new Date());
              gtag('config', 'G-N2C2XP987C', {
                anonymize_ip: true,
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `,
          }}
        />
      </head>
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
