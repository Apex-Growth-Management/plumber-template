"use client";
import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import UptimeBadge from "@/components/UptimeBadge";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Emergency", href: "/emergency" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white/70 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold">
                <span className="text-[#0EA5E9]">BlueLine</span>
                <span className="text-white"> Plumbing & Drain</span>
              </span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed">
              Professional plumbing services for homes and businesses. Licensed, insured, and available 24/7.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#0EA5E9]" />
                <span>
                  123 Main Street
                  <br />
                  Your City, ST 00000
                </span>
              </li>
              <li>
                <a
                  href="tel:5550000000"
                  className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#0EA5E9]" />
                  (555) 000-0000
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#0EA5E9]" />
                <span>
                  24/7 Emergency Service
                  <br />
                  Mon-Fri: 7am &ndash; 6pm
                </span>
              </li>
            </ul>
          </div>

          {/* Legal + Uptime */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
              Legal
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <UptimeBadge />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} BlueLine Plumbing &amp; Drain. All rights reserved.
          </p>
          <p className="text-[10px] text-white/20">
            Website by{" "}
            <a
              href="https://apexgrowthmanagement.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/40 transition-colors"
            >
              Apex Growth Management
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
