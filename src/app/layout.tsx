import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Syne } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/Components/v2/SiteHeader";
import ScrollToTop from "@/Components/common/ScrollToTop";
import SiteFooter from "@/Components/v2/SiteFooter";
import Backdrop from "@/Components/v2/fx/Backdrop";
import { PALETTE, PALETTE_THEME_COLOR } from "@/config/palette";
import Strings from "@/constants/strings";
import GoogleAnalytics from "@/Components/core/GoogleAnalytics";
import ErrorBoundary from "@/Components/common/ErrorBoundary";
import { Suspense } from "react";

import ChatWidget from "@/Components/UI/ChatWidget";
import KBarWrapper from "@/Components/core/KBarWrapper";

import { baseURL } from "@/utils/api";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next"
import VisitorTracker from "@/Components/core/VisitorTracker";
import Script from "next/script";

const baseUrl = baseURL;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Mono labels and the serif accent are small and below the main text, so they
// aren't preloaded; that leaves bandwidth for the two faces the hero needs.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// Display faces: Syne for headlines, Instrument Serif italic for accents
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic", // only used for italic accents
  display: "swap",
  preload: false,
});

export const viewport = {
  themeColor: PALETTE_THEME_COLOR[PALETTE],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Utkarsh Sorathia | Full Stack Developer (MERN & Next.js)",
  description:
    "Full Stack Developer specializing in Next.js, React, and the MERN stack — building production-ready web apps and writing about real-world development.",
  authors: [{ name: "Utkarsh Sorathia", url: baseUrl }],
  creator: "Utkarsh Sorathia",
  publisher: "Utkarsh Sorathia",
  applicationName: "Utkarsh Sorathia Portfolio",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: [
    {
      url: "/favicon-16x16.png",
      rel: "icon",
      sizes: "16x16",
      type: "image/png",
    },
    {
      url: "/favicon-32x32.png",
      rel: "icon",
      sizes: "32x32",
      type: "image/png",
    },
    {
      url: "/favicon.ico",
      rel: "icon",
      sizes: "any",
      type: "image/x-icon",
    },
    {
      url: "/android-chrome-192x192.png",
      rel: "apple-touch-icon",
      sizes: "192x192",
      type: "image/png",
    },
  ],
  manifest: "/manifest.json",
  keywords: [
    "Utkarsh Sorathia",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Web Developer India"
  ],
  openGraph: {
    title: "Utkarsh Sorathia | Full Stack Developer (MERN & Next.js)",
    description:
      "Full Stack Developer specializing in Next.js, React, and the MERN stack — building production-ready web apps and writing about real-world development.",
    url: baseUrl,
    siteName: "Utkarsh Sorathia Portfolio",
    images: [
      {
        // Generated 1200×630 social card (src/app/og/route.tsx)
        url: `${baseUrl}/og`,
        alt: "Utkarsh Sorathia - Full Stack Developer Portfolio",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utkarsh Sorathia | Full Stack Developer (MERN & Next.js)",
    description:
      "Full Stack Developer specializing in Next.js, React, and the MERN stack — building production-ready web apps and writing about real-world development.",
    images: [`${baseUrl}/og`],
    creator: "@utkarshsor03",
    site: "@utkarshsor03",
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Utkarsh Sorathia",
    "geo.region": "IN-GJ",
    "geo.placename": "Surat, Gujarat, India",
    "geo.position": "21.1702; 72.8311",
    "ICBM": "21.1702, 72.8311",
  },
  // No canonical here: it would be inherited by every page that doesn't set its own.
  alternates: {
    types: {
      "application/rss+xml": `${baseUrl}/rss.xml`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. password managers, dark-mode) can inject
    // attributes onto <html> and <body>, causing false hydration mismatches. This suppresses those.
    <html lang="en" data-palette={PALETTE} className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${syne.variable}`} suppressHydrationWarning>
      <head>

        <link rel="preconnect" href="https://cdn.sanity.io" />

        <link rel="me" href="https://www.wikidata.org/wiki/Q137171536" />
        <link rel="me" href={Strings.githubLink} />
        <link rel="me" href={Strings.linkedInLink} />
        <link rel="me" href={Strings.twitterLink} />
        <link rel="me" href={Strings.instagramLink} />
        <link rel="me" href={Strings.upworkLink} />
        <link rel="alternate" type="application/rss+xml" title="Utkarsh Sorathia Blog RSS Feed" href={`${baseUrl}/rss.xml`} />

      </head>
      <body className="flex flex-col min-h-screen antialiased" suppressHydrationWarning>
        <KBarWrapper>
          <VisitorTracker />
          {/* reCAPTCHA loads on demand from the forms (see useGoogleReCaptcha) */}
          {process.env.NEXT_PUBLIC_NAVIGATIONPULSE_PID && (
            <Script
              src="https://app.navigationpulse.com/navigationpulse.min.js"
              data-pid={process.env.NEXT_PUBLIC_NAVIGATIONPULSE_PID}
              data-console="true"
              strategy="afterInteractive"
            />
          )}
          <Backdrop>
            <SiteHeader />
            <main id="main-content" className="flex-grow">{children}</main>
            <Analytics />
            <SpeedInsights />
            <SiteFooter />
          </Backdrop>
          <ScrollToTop />
          <ErrorBoundary>
            <Suspense fallback={null}>
              <GoogleAnalytics />
            </Suspense>
            <ChatWidget />
          </ErrorBoundary>
        </KBarWrapper>
      </body>
    </html>
  );
}
