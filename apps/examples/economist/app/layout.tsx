import "./globals.css";

import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  Newsreader,
  Roboto,
  Roboto_Condensed,
} from "next/font/google";

const newsreader = Newsreader({
  display: "swap",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "600", "700"],
});

const roboto = Roboto({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
});

const robotoCondensed = Roboto_Condensed({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
  weight: ["400", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  description:
    "Système de design éditorial inspiré de The Economist, bâti sur les primitives accessibles @ui-sdk/react.",
  title: "@coss/economist — Design System éditorial",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      className={`${newsreader.variable} ${roboto.variable} ${robotoCondensed.variable} ${plexMono.variable}`}
      lang="fr"
    >
      <body>{children}</body>
    </html>
  );
}
