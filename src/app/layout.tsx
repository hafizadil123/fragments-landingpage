import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import CookieBanner from "./components/CookieBanner";
import DeferredChatWidget from "./components/DeferredChatWidget";
import JsonLd from "./components/JsonLd";
import WebVitals from "./components/WebVitals";
import GoogleAnalytics from "./components/GoogleAnalytics";
import GoogleTagManager from "./components/GoogleTagManager";
import MicrosoftClarity from "./components/MicrosoftClarity";
import AdSenseLoader from "./components/AdSenseLoader";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  SITE_NAME,
  TARGET_LOCALES,
} from "@/lib/seo-constants";
import { getMetadataBase, hasPublicSiteUrl } from "@/lib/site";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const fontSerif = Lora({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  fallback: ["Georgia", "Cambria", "Times New Roman", "Times", "serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eff6ff",
};

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: hasPublicSiteUrl()
    ? {
        canonical: getMetadataBase(),
        languages: Object.fromEntries(
          TARGET_LOCALES.map((locale) => [locale.code, "/"])
        ),
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    ...(hasPublicSiteUrl()
      ? {
          url: getMetadataBase(),
          images: [
            {
              url: "/logo-no-bg.png",
              width: 512,
              height: 512,
              alt: SITE_NAME,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    ...(hasPublicSiteUrl()
      ? {
          images: ["/logo-no-bg.png"],
        }
      : {}),
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-no-bg.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/logo-no-bg.png",
  },
  manifest: "/manifest.json",
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-stone-50">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
      </head>
      <body className={`${fontSans.variable} ${fontSerif.variable} font-sans antialiased bg-stone-50 text-slate-900`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <WebVitals />
        <JsonLd />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <ToastContainer />
        <CookieBanner />
        <GoogleTagManager />
        <MicrosoftClarity />
        <GoogleAnalytics />
        <AdSenseLoader />
        <DeferredChatWidget />
      </body>
    </html>
  );
}
