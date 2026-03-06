import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Wrench, Droplets, Flame, ShieldCheck, Building2, AlertCircle } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Services",
  description: "Complete plumbing services including drain cleaning, leak repair, water heater installation, pipe replacement, commercial plumbing, and 24/7 emergency service.",
  openGraph: {
    title: "Plumbing Services | BlueLine Plumbing & Drain",
    description: "Complete plumbing solutions for residential and commercial properties. Drain cleaning, leak repair, water heaters, and 24/7 emergency service.",
  },
};

const services = [
  {
    Icon: Droplets,
    title: "Leak Detection & Repair",
    description: "Hidden leaks can cause thousands in damage before you even notice them. We use professional detection equipment to find leaks fast and fix them right — from slab leaks to pinhole pipe leaks.",
    features: ["Slab leak detection", "Pipe leak repair", "Faucet & fixture leaks", "Water line repair"],
  },
  {
    Icon: Wrench,
    title: "Drain Cleaning & Unclogging",
    description: "Slow drains and stubborn clogs are no match for our professional equipment. We clear blockages in sinks, toilets, showers, and main sewer lines quickly and thoroughly.",
    features: ["Kitchen & bath drains", "Main sewer line", "Hydro jetting", "Drain camera inspection"],
  },
  {
    Icon: Flame,
    title: "Water Heater Services",
    description: "No hot water? We install, repair, and replace all types of water heaters — traditional tank, tankless, and hybrid models — with same-day availability.",
    features: ["Tank water heaters", "Tankless installation", "Water heater repair", "Flush & maintenance"],
  },
  {
    Icon: ShieldCheck,
    title: "Pipe Installation & Replacement",
    description: "Old, corroded, or damaged pipes are a serious risk. We handle full repiping projects and targeted pipe replacements using modern, durable materials built to last.",
    features: ["Full repiping", "Copper & PEX pipe", "Pipe repair", "Pressure testing"],
  },
  {
    Icon: Building2,
    title: "Commercial Plumbing",
    description: "We service offices, restaurants, retail spaces, and multi-unit properties. Our team understands the demands of commercial systems and the importance of minimal downtime.",
    features: ["Commercial drain cleaning", "Backflow prevention", "Grease trap service", "Code compliance"],
  },
  {
    Icon: AlertCircle,
    title: "24/7 Emergency Service",
    description: "Plumbing emergencies can&apos;t wait until morning. We&apos;re available around the clock — nights, weekends, and holidays — with fast response times and no after-hours upcharge.",
    features: ["Burst pipe repair", "Sewage backup", "Flooding response", "No extra charge 24/7"],
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white text-gray-900 pt-24 min-h-screen">
      {/* Hero banner */}
      <section className="relative h-72 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80&fit=crop"
          alt="Professional plumbing services"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/85 flex flex-col items-center justify-center text-center px-6">
          <FadeIn>
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Offer</p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-3 text-white">Our Services</h1>
            <p className="text-white/60 text-lg max-w-xl">
              Complete plumbing solutions for residential and commercial properties.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map(({ Icon, title, description, features }, i) => (
              <FadeIn key={title} delay={(i % 2) * 120}>
                <div className="border border-gray-200 bg-gray-50 rounded-2xl p-8 hover:border-blue-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold mb-3">{title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {features.map((f) => (
                      <li
                        key={f}
                        className="bg-blue-50 border border-blue-200 text-blue-700 text-sm px-3 py-1 rounded-full"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="text-center mt-20 bg-gray-50 border border-gray-200 rounded-3xl py-16 px-6">
              <h3 className="text-2xl font-bold mb-3">Not sure what you need?</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">Tell us what&apos;s going on and we&apos;ll diagnose the problem and give you a free, no-obligation quote.</p>
              <Link
                href="/contact"
                className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25"
              >
                Get a Free Quote
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="border-t border-gray-200 py-10 px-6 bg-white pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <div>
            <p className="font-bold text-lg"><span className="text-blue-600">BlueLine</span><span className="text-gray-900"> Plumbing & Drain</span></p>
            <p className="text-gray-400 text-xs mt-1">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-gray-400">
            <a href="tel:5550000000" className="hover:text-gray-600 transition-colors">(555) 000-0000</a>
            <span className="hidden sm:inline text-gray-200">·</span>
            <span>Your City, ST 00000</span>
          </div>
          <div className="flex gap-6 text-gray-400">
            <a href="/services" className="hover:text-gray-600 transition-colors">Services</a>
            <a href="/about" className="hover:text-gray-600 transition-colors">About</a>
            <a href="/emergency" className="hover:text-gray-600 transition-colors">Emergency</a>
            <a href="/contact" className="hover:text-gray-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
