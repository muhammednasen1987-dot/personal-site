import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { defaultLocale, dictionary, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { THEME_COLORS, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Fully static pages emit s-maxage=31536000. ISR with 60s is what actually
// shortens HTML Cache-Control; Hostinger's CDN was pinning stale documents.
export const revalidate = 60;

// Self-hosted WOFF2 fonts (originally from Google Fonts, SIL OFL 1.1) so builds
// never depend on build-time network fetches to Google Fonts.
// Subset ordering matches Google Fonts CSS (arabic -> latin-ext -> latin): CSS
// font matching searches matching @font-face rules in reverse declaration order,
// so placing `latin` last guarantees `latin` glyphs win on shared base codepoints
// and `latin-ext` / `arabic` resolve whenever needed.
const alexandria = localFont({
  src: [
    {
      path: "./fonts/alexandria/alexandria-arabic.woff2",
      weight: "500 700",
      style: "normal",
    },
    {
      path: "./fonts/alexandria/alexandria-latin-ext.woff2",
      weight: "500 700",
      style: "normal",
    },
    {
      path: "./fonts/alexandria/alexandria-latin.woff2",
      weight: "500 700",
      style: "normal",
    },
  ],
  variable: "--font-alexandria",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const ibmArabic = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-400-arabic.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-400-latin-ext.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-400-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-500-arabic.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-500-latin-ext.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-500-latin.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-600-arabic.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-600-latin-ext.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-600-latin.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-700-arabic.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-700-latin-ext.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-700-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ibm-arabic",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/space-grotesk/space-grotesk-latin-ext.woff2",
      weight: "500 700",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk/space-grotesk-latin.woff2",
      weight: "500 700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const inter = localFont({
  src: [
    {
      path: "./fonts/inter/inter-latin-ext.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/inter/inter-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const ibmMono = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-mono/ibm-plex-mono-400-latin-ext.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono/ibm-plex-mono-400-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono/ibm-plex-mono-500-latin-ext.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono/ibm-plex-mono-500-latin.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono/ibm-plex-mono-600-latin-ext.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono/ibm-plex-mono-600-latin.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-ibm-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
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
      className={`${alexandria.variable} ${ibmArabic.variable} ${spaceGrotesk.variable} ${inter.variable} ${ibmMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
