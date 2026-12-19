import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BottomNav, FloatingWhatsApp } from "@/components/bottom-nav";
import "./globals.css";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Hariom Food Machinery & Tools | Namkeen & Snacks Processing Machines, Indore",
    template: "%s | Hariom Food Machinery",
  },
  description:
    "Manufacturer & exporter of Sev machines, dryers, fryers and biomass burners for namkeen and snacks processing. Indore, Madhya Pradesh. Enquire on WhatsApp.",
  icons: { icon: "/logo-mark.png", apple: "/logo-mark.png" },
};

export const viewport: Viewport = {
  themeColor: "#f8d147",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BottomNav />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
