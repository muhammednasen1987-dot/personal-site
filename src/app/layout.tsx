import type { Metadata, Viewport } from "next";
import {
  Alexandria,
  IBM_Plex_Mono,
  IBM_Plex_Sans_Arabic,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import { defaultLocale, dictionary, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { THEME_COLORS, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Fully static pages emit s-maxage=31536000. ISR with 60s is what actually
// shortens HTML Cache-Control; Hostinger's CDN was pinning stale documents.
export const revalidate = 60;

const alexandria = Alexandria({
  subsets: ["arabic", "latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-alexandria",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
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
