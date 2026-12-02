import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryDeskProvider } from "@/components/EnquiryDeskProvider";
import { EVENT_JSON_LD } from "@/data/summit-data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1427",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://accs.asia"),
  title: {
    default: "ASIA ACC Summit 2027 | AI, Cloud & Cybersecurity, Colombo",
    template: "%s | ASIA ACC Summit 2027",
  },
  description:
    "Explore AI, cloud and cybersecurity at ASIA ACC Summit 2027 in Colombo on 23 January. Free student admission and corporate partnership opportunities.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "ASIA ACC Summit 2027",
    "AI Cloud Cybersecurity Summit Sri Lanka",
    "Colombo Technology Conference 2027",
    "Codezela Career Accelerator",
    "Codezela Technologies",
    "SITC Campus",
    "UCFM Tower Colombo",
    "Sri Lanka Student Tech Summit",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://accs.asia/",
    siteName: "ASIA ACC Summit 2027",
    title: "ASIA ACC Summit 2027 | AI, Cloud & Cybersecurity, Colombo",
    description:
      "Saturday, 23 January 2027 · Main Auditorium, UCFM Tower, Colombo. Free student admission and corporate partnership opportunities.",
    images: [
      {
        url: "/brand/social-og.jpg",
        width: 1200,
        height: 630,
        alt: "ASIA ACC Summit 2027 — AI, Cloud & Cybersecurity Summit in Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ASIA ACC Summit 2027 | AI, Cloud & Cybersecurity, Colombo",
    description:
      "Saturday, 23 January 2027 · Main Auditorium, UCFM Tower, Colombo. Organised by Codezela Career Accelerator.",
    images: ["/brand/social-og.jpg"],
  },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#182438] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT_JSON_LD) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <EnquiryDeskProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </EnquiryDeskProvider>
      </body>
    </html>
  );
}
