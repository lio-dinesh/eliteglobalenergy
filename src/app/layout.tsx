import type { Metadata } from "next";
import { Rajdhani, Rubik } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Motion";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TiltController } from "@/components/Tilt";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/lib/site";
import "./globals.css";

const heading = Rajdhani({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading" });
const body = Rubik({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: `${site.name} — Solar & Renewable Energy Solutions`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <RevealObserver />
        <TiltController />
        <SmoothScroll />
      </body>
    </html>
  );
}
