"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Shield, Clock, CheckCircle2, Wrench } from "lucide-react";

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

function FeaturePanel({
  feature,
  progress,
  index,
  total,
}: {
  feature: (typeof features)[0];
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const step = 1 / total;
  const fade = 0.07;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const eS = isFirst ? 0 : index * step - fade;
  const eE = isFirst ? 0.001 : index * step + fade;

  const xS = (index + 1) * step - fade;
  const xE = (index + 1) * step + fade;

  const opacityInput = isFirst
    ? isLast ? [0, 1] : [0, xS, xE]
    : isLast
    ? [eS, eE, 1]
    : [eS, eE, xS, xE];

  const opacityOutput = isFirst
    ? isLast ? [1, 1] : [1, 1, 0]
    : isLast
    ? [0, 1, 1]
    : [0, 1, 1, 0];

  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const y = useTransform(progress, [eS, eE], [isFirst ? 0 : 28, 0]);

  const { Icon } = feature;

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex items-center justify-center px-6"
    >
      <div className="w-full max-w-2xl bg-[#0F172A] border border-white/8 rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
        <div className={`h-1 w-full ${feature.accentBar}`} />
        <div className="p-8 md:p-10">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${feature.iconBg}`}>
              <Icon className={`w-5 h-5 ${feature.iconColor}`} />
            </div>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${feature.tagColor}`}>
              {feature.tag}
            </span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-heading">
            {feature.title}
          </h3>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8">
            {feature.desc}
          </p>
          <div className="flex items-baseline gap-3 border-t border-white/8 pt-6">
            <span className="text-4xl font-extrabold text-white font-mono tracking-tight">
              {feature.stat}
            </span>
            <span className="text-gray-500 text-sm">{feature.statLabel}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProgressPip({
  progress,
  index,
  total,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const step = 1 / total;
  const active = useTransform(
    progress,
    [index * step, index * step + 0.01],
    [0.3, 1]
  );
  return (
    <motion.div
      style={{ opacity: active }}
      className="w-1.5 h-1.5 rounded-full bg-white"
    />
  );
}

export default function CascadeFeatures() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const headerOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.09], [1, 0]);

  return (
    <div ref={ref} className="relative bg-gray-950" style={{ height: "200vh" }}>
      <div className="sticky top-0 h-screen overflow-clip">
        <div className="absolute inset-0 grid-overlay opacity-50" />

        <motion.div
          style={{ opacity: headerOpacity }}
          className="absolute top-16 left-0 right-0 text-center z-20 pointer-events-none"
        >
          <p className="text-[#0EA5E9] text-sm font-semibold uppercase tracking-widest mb-2">
            Why BlueLine
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-heading">
            Why Homeowners Choose Us
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/25 text-xs tracking-widest uppercase pointer-events-none"
        >
          Scroll to explore
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full" style={{ height: "72vh" }}>
            {features.map((feature, i) => (
              <FeaturePanel
                key={feature.title}
                feature={feature}
                progress={scrollYProgress}
                index={i}
                total={features.length}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-20 flex flex-col gap-2.5">
          {features.map((f, i) => (
            <ProgressPip
              key={f.title}
              progress={scrollYProgress}
              index={i}
              total={features.length}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
