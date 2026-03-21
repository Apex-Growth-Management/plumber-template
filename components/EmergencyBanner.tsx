"use client";
import { useState } from "react";
import { Phone, X } from "lucide-react";

export default function EmergencyBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative bg-red-600 text-white py-2.5 px-4 z-[100]">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 text-sm font-medium">
        <span className="w-2 h-2 rounded-full bg-white emergency-pulse shrink-0" />
        <span>24/7 Emergency Plumbing Service</span>
        <a
          href="tel:5550000000"
          className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors font-semibold"
        >
          <Phone className="w-3.5 h-3.5" />
          (555) 000-0000
        </a>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
