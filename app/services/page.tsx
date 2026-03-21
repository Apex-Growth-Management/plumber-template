import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Wrench, Droplets, Flame, ShieldCheck, Building2, AlertCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import TiltCard from "@/components/TiltCard";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Services",
  description: "Complete plumbing services including drain cleaning, leak repair, water heater installation, pipe replacement, commercial plumbing, and 24/7 emergency service.",
  keywords: ["plumbing services", "drain cleaning", "leak repair", "water heater", "emergency plumber", "commercial plumbing"],
  openGraph: {
    title: "Plumbing Services | BlueLine Plumbing & Drain",
    description: "Complete plumbing solutions for residential and commercial properties.",
  },
};

const services = [
  {
    Icon: Droplets,
    title: "Leak Detection & Repair",
    description: "Hidden leaks can cause thousands in damage before you even notice them. We use professional detection equipment to find leaks fast and fix them right.",
    features: ["Slab leak detection", "Pipe leak repair", "Faucet & fixture leaks", "Water line repair"],
  },
  {
    Icon: Wrench,
    title: "Drain Cleaning & Unclogging",
    description: "Slow drains and stubborn clogs are no match for our professional equipment. We clear blockages in sinks, toilets, showers, and main sewer lines.",
    features: ["Kitchen & bath drains", "Main sewer line", "Hydro jetting", "Drain camera inspection"],
  },
  {
    Icon: Flame,
    title: "Water Heater Services",
    description: "No hot water? We install, repair, and replace all types of water heaters — traditional tank, tankless, and hybrid models.",
    features: ["Tank water heaters", "Tankless installation", "Water heater repair", "Flush & maintenance"],
  },
  {
    Icon: ShieldCheck,
    title: "Pipe Installation & Replacement",
    description: "Old, corroded, or damaged pipes are a serious risk. We handle full repiping projects and targeted pipe replacements using modern, durable materials.",
    features: ["Full repiping", "Copper & PEX pipe", "Pipe repair", "Pressure testing"],
  },
  {
    Icon: Building2,
    title: "Commercial Plumbing",
    description: "We service offices, restaurants, retail spaces, and multi-unit properties. Our team understands the demands of commercial systems.",
    features: ["Commercial drain cleaning", "Backflow prevention", "Grease trap service", "Code compliance"],
  },
  {
    Icon: AlertCircle,
    title: "24/7 Emergency Service",
    description: "Plumbing emergencies can't wait until morning. We're available around the clock with fast response times and no after-hours upcharge.",
    features: ["Burst pipe repair", "Sewage backup", "Flooding response", "No extra charge 24/7"],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white text-gray-900 pt-24 min-h-screen">
      {/* Hero banner */}
      <section className="relative h-72 overflow-clip">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80&fit=crop"
          alt="Plumbing pipes and fittings"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0F172A]/85 flex flex-col items-center justify-center text-center px-6">
          <div className="absolute inset-0 grid-overlay opacity-20" />
          <AnimatedSection>
            <div className="relative z-10">
              <p className="text-[#0EA5E9] text-sm font-semibold uppercase tracking-widest mb-3">What We Offer</p>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-3 text-white font-heading">Our Services</h1>
              <p className="text-white/60 text-lg max-w-xl">
                Complete plumbing solutions for residential and commercial properties.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map(({ Icon, title, description, features }, i) => {
              const row = Math.floor(i / 2);
              const col = i % 2;
              return (
                <AnimatedSection key={title} delay={(row + col) * 0.1}>
                  <TiltCard>
                    <div className="border border-gray-200 bg-[#F8FAFC] rounded-2xl p-8 hover:border-[#0369A1]/30 hover:shadow-lg transition-all duration-300 h-full">
                      <div className="w-12 h-12 bg-[#0369A1]/10 rounded-xl flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6 text-[#0369A1]" />
                      </div>
                      <h2 className="text-xl font-bold mb-3 font-heading">{title}</h2>
                      <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
                      <ul className="flex flex-wrap gap-2">
                        {features.map((f) => (
                          <li
                            key={f}
                            className="bg-[#0369A1]/5 border border-[#0369A1]/20 text-[#0369A1] text-sm px-3 py-1 rounded-full"
                          >
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection>
            <div className="text-center mt-20 bg-[#F8FAFC] border border-gray-200 rounded-3xl py-16 px-6">
              <h3 className="text-2xl font-bold mb-3 font-heading">Not sure what you need?</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">Tell us what&apos;s going on and we&apos;ll diagnose the problem and give you a free, no-obligation quote.</p>
              <MagneticButton className="inline-block">
                <Link
                  href="/contact"
                  className="inline-block bg-[#0369A1] hover:bg-[#0284C7] text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#0369A1]/25 cursor-pointer"
                >
                  Get a Free Quote
                </Link>
              </MagneticButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
