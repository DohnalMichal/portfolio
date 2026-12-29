import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Brygada_1918 } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";
import { lower } from "@/lib/lower";

// One variable file covers every weight the site uses.
const brygada = Brygada_1918({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: AUTHOR_NAME, template: `%s | ${AUTHOR_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["AI engineer", "software engineer", "AI agents"],
  authors: [{ name: AUTHOR_NAME, url: `${SITE_URL}/` }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,
  manifest: "./manifest.json",
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      {
        url: "/favicon/android-icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      { url: "/favicon/apple-icon-57x57.png", sizes: "57x57" },
      { url: "/favicon/apple-icon-60x60.png", sizes: "60x60" },
      { url: "/favicon/apple-icon-72x72.png", sizes: "72x72" },
      { url: "/favicon/apple-icon-76x76.png", sizes: "76x76" },
      { url: "/favicon/apple-icon-114x114.png", sizes: "114x114" },
      { url: "/favicon/apple-icon-120x120.png", sizes: "120x120" },
      { url: "/favicon/apple-icon-144x144.png", sizes: "144x144" },
      { url: "/favicon/apple-icon-152x152.png", sizes: "152x152" },
      { url: "/favicon/apple-icon-180x180.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-TileImage": "/favicon/ms-icon-144x144.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={brygada.className}>
        <a href="#main-content" className="skip">
          skip to content
        </a>
        <header className="masthead">
          <Link href="/">{lower(AUTHOR_NAME)}</Link>
          <nav aria-label="Main">
            <Link href="/about">about</Link>
            <Link href="/blog">blog</Link>
            <a href="/Michal-Dohnal-CV.pdf">CV</a>
            <a href={SOCIAL_LINKS.linkedin}>linkedin</a>
            <a href={SOCIAL_LINKS.github}>github</a>
          </nav>
        </header>
        {children}
        <SpeedInsights />
        {/* Analytics wait until the browser is idle. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Z985XLXM5T"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z985XLXM5T');
          `}
        </Script>
      </body>
    </html>
  );
}
