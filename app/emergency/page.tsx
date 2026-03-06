import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, AlertCircle, Droplets, Wrench, Flame, ShieldCheck } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "24/7 Emergency Plumbing",
  description: "Plumbing emergency? We're available 24/7 — nights, weekends, and holidays. Fast response for burst pipes, sewage backups, and flooding. Call now.",
  openGraph: {
    title: "24/7 Emergency Plumbing | BlueLine Plumbing & Drain",
    description: "Available 24/7 for plumbing emergencies. Burst pipes, sewage backup, flooding — we respond fast with no after-hours upcharge.",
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
    <main className="bg-white text-gray-900 pt-24 min-h-screen">
      {/* Hero — dramatic */}
      <section className="relative py-36 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1920&q=80&fit=crop"
          alt="Emergency plumber responding fast"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gray-950/88" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/40 text-red-400 text-sm font-semibold px-4 py-2 rounded-full mb-8">
              <AlertCircle className="w-4 h-4" /> Available 24 Hours a Day, 7 Days a Week
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Plumbing<br />
              <span className="text-red-400">Emergency?</span>
            </h1>
            <p className="text-white/60 text-xl mb-10 max-w-xl mx-auto">
              Don&apos;t wait. Water damage gets worse by the minute. Call us now and we&apos;ll have a licensed plumber at your door fast.
            </p>
            <a
              href="tel:5550000000"
              className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white font-bold px-10 py-5 rounded-full text-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/40"
            >
              <Phone className="w-7 h-7" /> (555) 000-0000
            </a>
            <p className="text-white/30 text-sm mt-6">No after-hours upcharge. Same great service, any hour.</p>
          </FadeIn>
        </div>
      </section>

      {/* What to do section */}
      <section className="py-20 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">While You Wait</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What to Do in a Plumbing Emergency</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Taking the right steps immediately can minimize damage until we arrive.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emergencies.map(({ Icon, title, steps }, i) => (
              <FadeIn key={title} delay={(i % 2) * 120}>
                <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-blue-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold">{title}</h3>
                  </div>
                  <ol className="space-y-3">
                    {steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-gray-600 text-sm leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why trust us */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-white text-center">
              <ShieldCheck className="w-14 h-14 text-blue-200 mx-auto mb-6" />
              <h2 className="text-2xl md:text-4xl font-bold mb-4">Why Call BlueLine First?</h2>
              <p className="text-blue-100/80 text-lg mb-10 max-w-xl mx-auto">
                We&apos;re locally owned, fully licensed, and have handled thousands of plumbing emergencies. We answer the phone, we show up, and we fix the problem.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-10 text-center">
                {[
                  { value: "< 1hr", label: "Avg. Response Time" },
                  { value: "24/7", label: "Always Available" },
                  { value: "20+", label: "Years Experience" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-3xl font-extrabold text-white mb-1">{s.value}</div>
                    <div className="text-blue-200/70 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
              <a
                href="tel:5550000000"
                className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <Phone className="w-5 h-5" /> Call (555) 000-0000
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Non-emergency CTA */}
      <section className="py-10 px-6 text-center bg-gray-50 border-t border-gray-200">
        <FadeIn>
          <p className="text-gray-500 mb-4">Not an emergency? Schedule non-urgent service at your convenience.</p>
          <Link
            href="/contact"
            className="inline-block border border-gray-300 hover:border-blue-400 text-gray-600 hover:text-blue-600 font-medium px-6 py-3 rounded-full transition-all duration-300"
          >
            Schedule Service
          </Link>
        </FadeIn>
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
