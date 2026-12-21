import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./marker-cluster.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pakketpuntenviewer - Alle pakketpunten in Nederland op de kaart",
  description: "Bekijk en vergelijk alle 18.000+ pakketpunten en pakketautomaten in Nederland. DHL, PostNL, DPD, InPost, Budbee, GLS, Amazon, VintedGo, ViaTim, FedEx en De Buren op een interactieve kaart per gemeente.",
  openGraph: {
    title: "Pakketpuntenviewer - Alle pakketpunten in Nederland",
    description: "Bekijk en vergelijk alle 18.000+ pakketpunten en pakketautomaten in Nederland van 10 vervoerders op een interactieve kaart per gemeente.",
    type: "website",
    locale: "nl_NL",
    url: "https://pakketpuntenviewer.nl",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Pakketpunten",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {/* Simple Analytics: privacy-first, no cookies. Visits are recorded under the
            page's hostname, so only pakketpuntenviewer.nl and
            convenant.pakketpuntenviewer.nl (sites in the dashboard) count. */}
        <Script src="https://scripts.simpleanalyticscdn.com/latest.js" strategy="afterInteractive" />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerPolicy="no-referrer-when-downgrade" />
        </noscript>
      </body>
    </html>
  );
}
