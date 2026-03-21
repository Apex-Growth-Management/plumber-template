import type { Metadata } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import ScrollProgress from "@/components/ScrollProgress";
import StickyCTA from "@/components/StickyCTA";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://plumber-template-neon.vercel.app"),
  title: {
    default: "BlueLine Plumbing & Drain | Licensed Plumbers — 24/7 Emergency Service",
    template: "%s | BlueLine Plumbing & Drain",
  },
  description: "Professional plumbing services for residential and commercial properties. Licensed, insured, and available 24/7 for emergencies. Same-day service, upfront pricing, 1-year warranty.",
  keywords: ["plumber", "plumbing", "emergency plumber", "drain cleaning", "water heater", "leak repair", "24/7 plumber", "licensed plumber"],
  openGraph: {
    title: "BlueLine Plumbing & Drain | Licensed Plumbers",
    description: "Professional plumbing services. Licensed, insured, available 24/7 for emergencies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BlueLine Plumbing & Drain | Licensed Plumbers",
    description: "Professional plumbing services. Licensed, insured, available 24/7.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <LocalBusinessSchema
          type="Plumber"
          name="BlueLine Plumbing & Drain"
          description="Professional plumbing services for residential and commercial properties. Available 24/7 for emergencies."
          url="https://plumber-template-neon.vercel.app"
          telephone="+15550000000"
          email="info@bluelineplumbing.com"
          addressLocality="Your City"
          addressRegion="ST"
          addressPostalCode="00000"
          areaServed={["Downtown", "Northside", "Westfield", "Eastbrook", "Lakewood", "Maplewood"]}
          serviceType={["Plumbing", "Drain Cleaning", "Water Heater Repair", "Emergency Plumbing", "Leak Detection"]}
          hours={["Mo-Fr 07:00-18:00", "Sa-Su 00:00-23:59"]}
        />
      </head>
      <body className={`${inter.variable} ${barlow.variable} antialiased bg-white text-gray-900`}>
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <StickyCTA />
        </SmoothScroll>
      </body>
    </html>
  );
}
