import type { Metadata } from "next";
import {
  Instrument_Serif,
  IBM_Plex_Sans,
  Syne,
  Caveat,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-fun-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://riteshbisen.in"),
  title: {
    default: "Ritesh Bisen | AI & Technology Entrepreneur",
    template: "%s | Ritesh Bisen",
  },
  description:
    "Explore the work, projects and journey of Ritesh Bisen — an AI & Technology Entrepreneur and product builder.",
  keywords: [
    "Ritesh Bisen",
    "AI Entrepreneur",
    "Product Builder",
    "Founder",
    "Varit IQ",
    "Artificial Intelligence",
    "Software Engineering",
    "Raipur",
  ],
  authors: [{ name: "Ritesh Bisen" }],
  creator: "Ritesh Bisen",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Ritesh Bisen | AI & Technology Entrepreneur",
    description:
      "Explore the work, projects and journey of Ritesh Bisen — an AI & Technology Entrepreneur and product builder.",
    siteName: "Ritesh Bisen",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritesh Bisen | AI & Technology Entrepreneur",
    description:
      "Explore the work, projects and journey of Ritesh Bisen — an AI & Technology Entrepreneur and product builder.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('rb-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${ibmPlexSans.variable} ${syne.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent)] selection:text-[#F5F3EF]">
        <div className="grain-overlay" aria-hidden="true" />
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
