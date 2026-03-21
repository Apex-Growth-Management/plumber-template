import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, AlertCircle, Droplets, Wrench, Flame, ShieldCheck } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "24/7 Emergency Plumbing",
  description: "Plumbing emergency? We're available 24/7 — nights, weekends, and holidays. Fast response for burst pipes, sewage backups, and flooding. Call now.",
  keywords: ["emergency plumber", "24/7 plumber", "burst pipe", "sewage backup", "emergency plumbing service"],
  openGraph: {
    title: "24/7 Emergency Plumbing | BlueLine Plumbing & Drain",
    description: "Available 24/7 for plumbing emergencies. Burst pipes, sewage backup, flooding — we respond fast.",
  },
};

const emergencies = [
  {
    Icon: Droplets,
    title: "Burst or Leaking Pipes",
    steps: ["Shut off your main water valve immediately", "Turn off electricity near the affected area", "Call us — we respond within the hour"],
  },
  {
    Icon: AlertCircle,
    title: "Sewage Backup",
    steps: ["Stop using all toilets and drains", "Keep people and pets away from the area", "Call us right away for emergency drain service"],
  },
  {
    Icon: Flame,
    title: "Water Heater Failure",
    steps: ["Turn off the gas or electricity to the unit", "Turn off the cold water supply valve to the heater", "Call us — same-day water heater service available"],
  },
  {
    Icon: Wrench,
    title: "No Water Pressure",
    steps: ["Check if neighbors are also affected", "Look for visible leaks under sinks or in the yard", "Call us for fast diagnosis and repair"],
  },
];

export default function EmergencyPage() {
  return (
    <div className="bg-white text-gray-900 pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative py-36 px-6 overflow-clip">
        <Image
          src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1920&q=80&fit=crop"
          alt="Emergency plumber responding fast"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0F172A]/88" />
        <div className="absolute inset-0 grid-overlay opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/40 text-red-400 text-sm font-semibold px-4 py-2 rounded-full mb-8">
              <AlertCircle className="w-4 h-4" /> Available 24 Hours a Day, 7 Days a Week
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight font-heading">
              Plumbing<br />
              <span className="text-red-400">Emergency?</span>
            </h1>
            <p className="text-white/60 text-xl mb-10 max-w-xl mx-auto">
              Don&apos;t wait. Water damage gets worse by the minute. Call us now and we&apos;ll have a licensed plumber at your door fast.
            </p>
            <MagneticButton className="inline-block">
              <a
                href="tel:5550000000"
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white font-bold px-10 py-5 rounded-full text-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/40 cursor-pointer"
              >
                <Phone className="w-7 h-7" /> (555) 000-0000
              </a>
            </MagneticButton>
            <p className="text-white/30 text-sm mt-6">No after-hours upcharge. Same great service, any hour.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* What to do */}
      <section className="py-20 px-6 bg-[#F8FAFC] border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-14">
              <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">While You Wait</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">What to Do in a Plumbing Emergency</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Taking the right steps immediately can minimize damage until we arrive.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emergencies.map(({ Icon, title, steps }, i) => (
              <AnimatedSection key={title} delay={(i % 2) * 0.12}>
                <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-[#0369A1]/30 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold font-heading">{title}</h3>
                  </div>
                  <ol className="space-y-3">
                    {steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#0369A1] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-gray-600 text-sm leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why trust us */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="bg-[#0369A1] rounded-3xl p-10 md:p-16 text-white text-center relative overflow-clip">
              <div className="absolute inset-0 grid-overlay opacity-15" />
              <div className="relative z-10">
                <ShieldCheck className="w-14 h-14 text-[#0EA5E9]/60 mx-auto mb-6" />
                <h2 className="text-2xl md:text-4xl font-bold mb-4 font-heading">Why Call BlueLine First?</h2>
                <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
                  We&apos;re locally owned, fully licensed, and have handled thousands of plumbing emergencies. We answer the phone, we show up, and we fix the problem.
                </p>
                <div className="grid grid-cols-3 gap-6 mb-10 text-center">
                  {[
                    { value: "< 1hr", label: "Avg. Response Time" },
                    { value: "24/7", label: "Always Available" },
                    { value: "20+", label: "Years Experience" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-3xl font-extrabold text-white mb-1 font-heading">{s.value}</div>
                      <div className="text-white/50 text-sm">{s.label}</div>
                    </div>
                  ))}
                </div>
                <MagneticButton className="inline-block">
                  <a
                    href="tel:5550000000"
                    className="inline-flex items-center gap-2 bg-white text-[#0369A1] hover:bg-[#F8FAFC] font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl cursor-pointer"
                  >
                    <Phone className="w-5 h-5" /> Call (555) 000-0000
                  </a>
                </MagneticButton>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Non-emergency CTA */}
      <section className="py-10 px-6 text-center bg-[#F8FAFC] border-t border-gray-200">
        <AnimatedSection>
          <p className="text-gray-500 mb-4">Not an emergency? Schedule non-urgent service at your convenience.</p>
          <Link
            href="/contact"
            className="inline-block border border-gray-300 hover:border-[#0369A1]/40 text-gray-600 hover:text-[#0369A1] font-medium px-6 py-3 rounded-full transition-all duration-300"
          >
            Schedule Service
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
