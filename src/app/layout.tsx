import type { Metadata, Viewport } from "next";
import { Amiri, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Instrument_Serif } from "next/font/google";
import { defaultLocale, dictionary, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { THEME_COLORS, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Fully static pages emit s-maxage=31536000. ISR with 60s is what actually
// shortens HTML Cache-Control; Hostinger's CDN was pinning stale documents.
export const revalidate = 60;

const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const latin = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm",
  display: "swap",
});

const display = Amiri({
  subsets: ["arabic", "latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const defaultCopy = dictionary[defaultLocale];

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: defaultCopy.meta.title,
  description: defaultCopy.meta.description,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    locale: defaultCopy.htmlLang,
    alternateLocale: locales.filter((l) => l !== defaultLocale),
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${body.variable} ${latin.variable} ${display.variable} ${serif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="site-pattern min-h-full flex flex-col">{children}</body>
    </html>
  );
}
