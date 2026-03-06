"use client";

import { Phone } from "lucide-react";

export default function StickyCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 px-4 py-3 flex gap-3 shadow-xl">
      <a
        href="tel:5550000000"
        className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all duration-200 active:scale-95"
      >
        <Phone className="w-5 h-5" />
        Call Now
      </a>
      <a
        href="/emergency"
        className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl transition-all duration-200 active:scale-95"
      >
        Emergency
      </a>
    </div>
  );
}
