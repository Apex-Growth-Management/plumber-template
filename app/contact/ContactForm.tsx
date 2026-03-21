"use client";

import { useState } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

export default function ContactForm() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", service: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus(res.ok ? "success" : "error");
  }

  return (
    <div className="grid md:grid-cols-3 gap-10">
      {/* Info sidebar */}
      <div className="flex flex-col gap-5">
        <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-[#0369A1]/30 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-[#0369A1]/10 rounded-xl flex items-center justify-center mb-3">
            <Phone className="w-5 h-5 text-[#0369A1]" />
          </div>
          <p className="font-semibold mb-1">Call Us</p>
          <a href="tel:5550000000" className="text-[#0369A1] hover:text-[#0284C7] transition-colors text-sm">(555) 000-0000</a>
        </div>
        <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-[#0369A1]/30 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-[#0369A1]/10 rounded-xl flex items-center justify-center mb-3">
            <Mail className="w-5 h-5 text-[#0369A1]" />
          </div>
          <p className="font-semibold mb-1">Email Us</p>
          <a href="mailto:info@bluelineplumbing.com" className="text-[#0369A1] hover:text-[#0284C7] transition-colors text-sm">info@bluelineplumbing.com</a>
        </div>
        <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-[#0369A1]/30 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-[#0369A1]/10 rounded-xl flex items-center justify-center mb-3">
            <Clock className="w-5 h-5 text-[#0369A1]" />
          </div>
          <p className="font-semibold mb-1">Hours</p>
          <p className="text-gray-500 text-sm">Mon–Fri: 7am – 6pm</p>
          <p className="text-gray-500 text-sm">Sat–Sun: 8am – 5pm</p>
          <p className="text-[#0369A1] text-sm font-medium mt-1">24/7 Emergency Available</p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
          <p className="text-red-700 font-semibold text-sm">Plumbing emergency?</p>
          <a href="tel:5550000000" className="text-red-600 font-bold text-lg hover:text-red-500 transition-colors">(555) 000-0000</a>
          <p className="text-red-400 text-xs mt-1">Available 24/7</p>
        </div>
      </div>

      {/* Form */}
      <div className="md:col-span-2">
        {status === "success" ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2 font-heading">Request Received!</h2>
            <p className="text-gray-500">We&apos;ll get back to you within a few hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">First Name</label>
                <input
                  name="firstName" value={form.firstName} onChange={handleChange} required
                  type="text" placeholder="John"
                  className="bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">Last Name</label>
                <input
                  name="lastName" value={form.lastName} onChange={handleChange} required
                  type="text" placeholder="Smith"
                  className="bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">Email</label>
                <input
                  name="email" value={form.email} onChange={handleChange} required
                  type="email" placeholder="john@example.com"
                  className="bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">Phone</label>
                <input
                  name="phone" value={form.phone} onChange={handleChange}
                  type="tel" placeholder="(555) 000-0000"
                  className="bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-600 font-medium">Service Needed</label>
              <select
                name="service" value={form.service} onChange={handleChange}
                className="bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all"
              >
                <option value="">Select a service</option>
                <option value="Leak Detection & Repair">Leak Detection & Repair</option>
                <option value="Drain Cleaning">Drain Cleaning</option>
                <option value="Water Heater">Water Heater Service</option>
                <option value="Pipe Repair or Replacement">Pipe Repair or Replacement</option>
                <option value="Commercial Plumbing">Commercial Plumbing</option>
                <option value="Emergency Service">Emergency Service</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-600 font-medium">Describe the Issue</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} required
                rows={5} placeholder="Tell us what's going on — as much detail as you can..."
                className="bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all resize-none"
              />
            </div>

            {status === "error" && (
              <p className="text-red-600 text-sm text-center">Something went wrong. Please try again or call us directly.</p>
            )}

            <MagneticButton>
              <button
                type="submit" disabled={status === "sending"}
                className="w-full bg-[#0369A1] hover:bg-[#0284C7] disabled:opacity-50 text-white font-semibold py-4 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#0369A1]/25 mt-2 cursor-pointer"
              >
                {status === "sending" ? "Sending..." : "Request a Free Quote"}
              </button>
            </MagneticButton>
          </form>
        )}
      </div>
    </div>
  );
}
