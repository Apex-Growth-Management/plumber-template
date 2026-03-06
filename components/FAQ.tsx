"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How much does it cost to unclog a drain?",
    a: "Most drain clogs run between $100–$275 depending on the location and severity. We give you a clear price before any work starts — no surprises.",
  },
  {
    q: "Do you charge extra for emergency or after-hours calls?",
    a: "No. We don't add after-hours upcharges. You get the same fair pricing whether we come at 2pm or 2am.",
  },
  {
    q: "How quickly can you get to my home?",
    a: "For most service calls, we aim for same-day arrival. For emergencies, we target under one hour. We'll give you an accurate ETA when you call.",
  },
  {
    q: "Are your plumbers licensed and insured?",
    a: "Yes — every plumber on our team is fully licensed, background checked, and insured. We carry both general liability and workers' compensation coverage.",
  },
  {
    q: "Do you offer a warranty on your work?",
    a: "Absolutely. We back all labor with a 1-year workmanship warranty. Parts warranties vary by manufacturer but we'll walk you through everything before we start.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards, cash, and check. Payment is due at time of service unless other arrangements have been made.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-200 transition-colors duration-200"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors duration-200"
          >
            <span>{faq.q}</span>
            <ChevronDown
              className={`w-5 h-5 text-blue-500 shrink-0 ml-4 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
            />
          </button>
          <div
            style={{
              maxHeight: open === i ? "200px" : "0",
              overflow: "hidden",
              transition: "max-height 0.35s ease",
            }}
          >
            <p className="px-6 pb-5 text-gray-500 leading-relaxed">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
