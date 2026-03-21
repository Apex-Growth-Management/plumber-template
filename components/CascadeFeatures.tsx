"use client";

import { Shield, Clock, CheckCircle2, Wrench } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    Icon: Shield,
    tag: "Trust",
    title: "Licensed & Insured",
    desc: "Every technician is fully licensed, background checked, and insured. We carry full liability coverage so you never have to worry. Your home is in safe hands.",
    stat: "100%",
    statLabel: "licensed and insured team",
    iconBg: "bg-[#0369A1]/15 border-[#0369A1]/25",
    iconColor: "text-[#0EA5E9]",
    tagColor: "text-[#0EA5E9] bg-[#0369A1]/10 border-[#0369A1]/20",
    accentBar: "bg-[#0369A1]/40",
  },
  {
    Icon: Clock,
    tag: "Speed",
    title: "Same-Day Service",
    desc: "Most calls are answered same day. We show up on time with the right tools and get the job done right — the first time. No repeat visits, no wasted time.",
    stat: "1hr",
    statLabel: "average emergency response",
    iconBg: "bg-emerald-500/15 border-emerald-500/25",
    iconColor: "text-emerald-400",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    accentBar: "bg-emerald-500/40",
  },
  {
    Icon: CheckCircle2,
    tag: "Honesty",
    title: "Upfront Pricing",
    desc: "No hidden fees, no surprise charges, no bait-and-switch. You get a clear, honest quote before any work begins. The price we quote is the price you pay.",
    stat: "$0",
    statLabel: "hidden fees — guaranteed",
    iconBg: "bg-amber-500/15 border-amber-500/25",
    iconColor: "text-amber-400",
    tagColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    accentBar: "bg-amber-500/40",
  },
  {
    Icon: Wrench,
    tag: "Quality",
    title: "1-Year Warranty",
    desc: "Every job we complete is backed by our 1-year workmanship warranty. If something goes wrong with our work, we come back and fix it — no charge.",
    stat: "1yr",
    statLabel: "warranty on all work",
    iconBg: "bg-purple-500/15 border-purple-500/25",
    iconColor: "text-purple-400",
    tagColor: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    accentBar: "bg-purple-500/40",
  },
];

export default function CascadeFeatures() {
  return (
    <section className="py-24 px-6 bg-gray-950 relative overflow-clip">
      <div className="absolute inset-0 grid-overlay opacity-50" />
      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-[#0EA5E9] text-sm font-semibold uppercase tracking-widest mb-3">
              Why BlueLine
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-heading">
              Why Homeowners Choose Us
            </h2>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const row = Math.floor(i / 2);
            const col = i % 2;
            return (
              <AnimatedSection key={feature.title} delay={(row + col) * 0.12}>
                <div className="bg-[#0F172A] border border-white/8 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 h-full">
                  <div className={`h-1 w-full ${feature.accentBar}`} />
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-5">
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${feature.iconBg}`}>
                        <feature.Icon className={`w-5 h-5 ${feature.iconColor}`} />
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${feature.tagColor}`}>
                        {feature.tag}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 font-heading">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                      {feature.desc}
                    </p>
                    <div className="flex items-baseline gap-3 border-t border-white/8 pt-5">
                      <span className="text-3xl font-extrabold text-white font-mono tracking-tight">
                        {feature.stat}
                      </span>
                      <span className="text-gray-500 text-sm">{feature.statLabel}</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
