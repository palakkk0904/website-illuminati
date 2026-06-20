import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, IBM_Plex_Serif, IBM_Plex_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ConditionalShell from "@/components/ConditionalShell";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexSerif = IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

// Brand wordmark font — "Illuminati Consulting" everywhere uses IBM Plex Sans (semibold)
const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://illuminaticonsulting.ai'),
  title: {
    template: "%s | Illuminati Consulting",
    default: "Illuminati Consulting — Insights. Action. Value.",
  },
  description:
    "Illuminati Consulting is an AI-first advisory firm helping enterprises harness Generative AI, Agentic AI, and Machine Learning to unlock measurable business value.",
  keywords: [
    "AI consulting", "Generative AI", "Agentic AI", "Machine Learning",
    "AI strategy", "Enterprise AI", "AI governance", "AI training", "Illuminati Consulting",
  ],
  authors: [{ name: "Illuminati Consulting" }],
  creator: "Illuminati Consulting",
  openGraph: {
    type: "website", locale: "en_US",
    url: "https://illuminaticonsulting.ai",
    siteName: "Illuminati Consulting",
    title: "Illuminati Consulting — Insights. Action. Value.",
    description: "AI-first advisory firm specialising in Gen AI, Agentic AI, ML strategy, and enterprise transformation.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Illuminati Consulting — Insights. Action. Value.",
    description: "AI strategy, Gen AI, Agentic AI, and ML consulting for enterprises.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${ibmPlexSerif.variable} ${ibmPlexSans.variable} ${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased bg-cream-50 text-navy-800">
        <ConditionalShell>{children}</ConditionalShell>
      </body>
    </html>
  );
}
