import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { default: "Hidden Manna Music | Scripture to Sound", template: "%s | Hidden Manna Music" },
  description: "Hidden Manna Music — Scripture to Sound.",
  robots: { index: false, follow: false },
  icons: {
    icon: { url: "/images/hidden-manna-music-icon.png", type: "image/png" },
    apple: { url: "/images/hidden-manna-music-icon.png", type: "image/png" },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
