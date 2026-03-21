"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  { name: "Bathroom Renovation", desc: "Complete pipe replacement and modern fixture installation.", image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80&fit=crop" },
  { name: "Kitchen Plumbing", desc: "New sink, garbage disposal, and dishwasher hookup.", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80&fit=crop" },
  { name: "Water Heater Install", desc: "Tankless water heater upgrade for endless hot water.", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80&fit=crop" },
];

function ProgressDot({ scrollYProgress, index }: { scrollYProgress: MotionValue<number>; index: number }) {
  const total = galleryItems.length;
  const scaleX = useTransform(scrollYProgress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <div className="h-1 rounded-full bg-white/25 overflow-hidden" style={{ width: 32 }}>
      <motion.div className="h-full bg-[#0369A1] rounded-full" style={{ scaleX, transformOrigin: "left" }} />
    </div>
  );
}

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.667%"]);

  return (
    <div ref={containerRef} className="relative bg-gray-950" style={{ height: "220vh" }}>
      <div className="sticky top-0 h-screen overflow-clip flex items-center">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <motion.div className="flex" style={{ x, width: "300%", willChange: "transform" }}>
          {galleryItems.map((item) => (
            <div key={item.name} className="flex items-center justify-center px-8 md:px-20" style={{ width: "100vw" }}>
              <div className="w-full max-w-2xl">
                <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
                  <div className="relative overflow-hidden" style={{ height: "400px" }}>
                    <Image src={item.image} alt={item.name} fill className="object-cover object-center" />
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0369A1]" />
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-white font-semibold text-lg font-heading">{item.name}</p>
                  <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {galleryItems.map((item, i) => (
            <ProgressDot key={item.name} scrollYProgress={scrollYProgress} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
