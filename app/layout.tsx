import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import StickyCallBar from "@/components/StickyCallBar";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BlueLine Plumbing & Drain | Licensed Plumbers",
    template: "%s | BlueLine Plumbing & Drain",
  },
  description: "Professional plumbing services for residential and commercial properties. Available 24/7 for emergencies. Licensed, insured, and ready to help.",
  openGraph: {
    title: "BlueLine Plumbing & Drain | Licensed Plumbers",
    description: "Professional plumbing services for residential and commercial properties. Available 24/7 for emergencies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BlueLine Plumbing & Drain | Licensed Plumbers",
    description: "Professional plumbing services. Licensed, insured, available 24/7.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased bg-white text-gray-900`}>
        <Navbar />
        {children}
        <StickyCallBar />
      </body>
    </html>
  );
}
