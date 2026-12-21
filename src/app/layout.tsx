import type { Metadata, Viewport } from "next";
import { weddingConfig } from "@/config/wedding";
import { THEME_PRESETS } from "@/lib/themes";
import { WeddingProvider } from "@/components/WeddingProvider";
import "./globals.css";

const titleText = `${weddingConfig.groomName} weds ${weddingConfig.brideName} | Wedding Invitation`;
const descText = `You are cordially invited by the ${weddingConfig.varPaksh.familyName} to celebrate the wedding of ${weddingConfig.groomName} & ${weddingConfig.brideName}.`;

export const metadata: Metadata = {
  title: titleText,
  description: descText,
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: titleText,
    description: descText,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: titleText,
    description: descText,
  },
};

export const viewport: Viewport = {
  themeColor:
    THEME_PRESETS[weddingConfig.themePreset]?.primary ?? "#800020",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Great+Vibes&family=Poppins:wght@400;500;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-primary selection:text-surface">
        <WeddingProvider>{children}</WeddingProvider>
      </body>
    </html>
  );
}
