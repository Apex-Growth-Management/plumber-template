"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, AlertCircle } from "lucide-react";

const links = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "bg-[#0F172A]/95 backdrop-blur-lg border-b border-white/10 shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-bold font-heading">
            <span className="text-[#0EA5E9]">BlueLine</span>
            <span className="text-white"> Plumbing</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/70 hover:text-white text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/emergency"
            className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors flex items-center gap-1.5"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            Emergency
          </Link>
          <a
            href="tel:5550000000"
            className="bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            (555) 000-0000
          </a>
        </div>

        <button
          className="md:hidden text-white/80 hover:text-white transition-colors cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0F172A]/98 backdrop-blur-lg border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/70 hover:text-white text-base font-medium transition-colors py-2"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/emergency"
              className="text-red-400 hover:text-red-300 text-base font-medium transition-colors py-2 flex items-center gap-2"
              onClick={() => setOpen(false)}
            >
              <AlertCircle className="w-4 h-4" />
              Emergency
            </Link>
            <a
              href="tel:5550000000"
              className="bg-[#0369A1] text-white text-base font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 mt-2"
            >
              <Phone className="w-4 h-4" />
              (555) 000-0000
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
