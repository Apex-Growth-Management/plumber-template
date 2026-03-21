"use client";
import { useState, useEffect } from "react";
import { X, Phone } from "lucide-react";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (dismissed) return;
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
      <div className="relative bg-[#0F172A]/95 backdrop-blur-lg border border-white/10 rounded-2xl px-5 py-4 shadow-2xl shadow-black/30">
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-3 right-3 text-white/30 hover:text-white/60 transition-colors cursor-pointer"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold">
              Plumbing emergency?
            </p>
            <p className="text-white/50 text-xs mt-0.5">
              We&apos;re available 24/7 &mdash; call now for fast service.
            </p>
          </div>
          <a
            href="tel:5550000000"
            className="shrink-0 bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-medium px-4 py-2.5 rounded-full flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
