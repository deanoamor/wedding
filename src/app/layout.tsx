import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Libre_Bodoni, Manrope } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = localFont({
  src: "./fonts/BricolageGrotesque.woff2",
  variable: "--font-sans",
  weight: "200 800",
  display: "swap",
});
const serif = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const libreBodoni = Libre_Bodoni({ variable: "--font-libre-bodoni", subsets: ["latin"], weight: "400" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const description =
  "Boenda Ida Wedding melayani pernikahan adat Sunda, Betawi, Jawa, Padang, Batak, Mandailing, Aceh, dan nasional di Depok sejak 2011. Paket lengkap: WO, katering prasmanan, dekorasi pelaminan, rias busana adat, dokumentasi, dan MC.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Boenda Ida Wedding — Wedding Organizer & Catering Depok",
    template: "%s | Boenda Ida Wedding",
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "wedding organizer Depok",
    "catering pernikahan Depok",
    "paket pernikahan",
    "jasa wedding organizer",
    "Boenda Ida",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: SITE_NAME,
    title: "Boenda Ida Wedding Organizer",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Pengantin berjalan di antara tamu yang menaburkan kelopak bunga" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Boenda Ida Wedding Organizer",
    description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E6DACD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable} ${libreBodoni.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
