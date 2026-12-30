import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileContactBar } from "@/components/cta/MobileContactBar";
import { DeferredNatalieChat } from "@/components/chat/DeferredNatalieChat";
import { siteConfig } from "@/lib/data/navigation";
import { jsonLdScriptProps, siteGraphSchema } from "@/lib/seo/schema";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Spring TX REALTOR | Natalie Pilkinton | Buy, Sell, or Invest",
    template: "%s | Natalie Pilkinton",
  },
  description:
    "Buy, sell, or invest in Spring, TX with REALTOR Natalie Pilkinton, HomeRock Realty. She serves Greater Houston north of I-10. Call or text (832) 981-5271.",
  keywords:
    "Spring TX REALTOR, Natalie Pilkinton, Greater Houston, north of I-10, Huntsville, Houston, Conroe, The Woodlands, Tomball, Magnolia, Humble, Klein, Kingwood, HomeRock Realty",
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.brand,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} - ${siteConfig.brand}`,
    title: "Spring TX REALTOR | Natalie Pilkinton | Buy, Sell, or Invest",
    description:
      "Buy, sell, or invest in Spring, TX with REALTOR Natalie Pilkinton. She serves Greater Houston, especially north of I-10 up to Huntsville.",
    images: [
      {
        url: "https://assets.cdn.filesafe.space/p6coQEMK9WucfxjPnduV/media/6a58be7f524a3ec4c61853f3.png",
        width: 1200,
        height: 630,
        alt: "Natalie Pilkinton - Houston REALTOR®",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spring TX REALTOR | Natalie Pilkinton | Buy, Sell, or Invest",
    description:
      "Buy, sell, or invest in Spring, TX with REALTOR Natalie Pilkinton, HomeRock Realty. She serves Greater Houston north of I-10. Call or text (832) 981-5271.",
    images: ["https://assets.cdn.filesafe.space/p6coQEMK9WucfxjPnduV/media/6a58be7f524a3ec4c61853f3.png"],
  },
  icons: {
    icon: '/favicon.png',
  },
  verification: {
    other: {
      "msvalidate.01": "0915688D2D85405725EAAD7EAD59C357",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a1a33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${newsreader.variable} ${inter.variable}`}>
      <head>
        <script {...jsonLdScriptProps(siteGraphSchema())} />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileContactBar />
        <DeferredNatalieChat />
      </body>
    </html>
  );
}
