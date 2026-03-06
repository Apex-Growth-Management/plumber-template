"use client";

import { useState } from "react";
import { Phone, Mail, Clock } from "lucide-react";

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
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <Phone className="w-5 h-5 text-blue-600" />
          </div>
          <p className="font-semibold mb-1">Call Us</p>
          <a href="tel:5550000000" className="text-blue-600 hover:text-blue-500 transition-colors text-sm">(555) 000-0000</a>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <Mail className="w-5 h-5 text-blue-600" />
          </div>
          <p className="font-semibold mb-1">Email Us</p>
          <a href="mailto:info@bluelineplumbing.com" className="text-blue-600 hover:text-blue-500 transition-colors text-sm">info@bluelineplumbing.com</a>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <Clock className="w-5 h-5 text-blue-600" />
          </div>
          <p className="font-semibold mb-1">Hours</p>
          <p className="text-gray-500 text-sm">Mon–Fri: 7am – 7pm</p>
          <p className="text-gray-500 text-sm">Sat–Sun: 8am – 5pm</p>
          <p className="text-blue-600 text-sm font-medium mt-1">24/7 Emergency Available</p>
        </div>

        {/* Emergency banner */}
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
            <h2 className="text-2xl font-bold mb-2">Request Received!</h2>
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
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">Last Name</label>
                <input
                  name="lastName" value={form.lastName} onChange={handleChange} required
                  type="text" placeholder="Smith"
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">Email</label>
                <input
                  name="email" value={form.email} onChange={handleChange} required
                  type="email" placeholder="john@example.com"
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-sm text-gray-600 font-medium">Phone</label>
                <input
                  name="phone" value={form.phone} onChange={handleChange}
                  type="tel" placeholder="(555) 000-0000"
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-600 font-medium">Service Needed</label>
              <select
                name="service" value={form.service} onChange={handleChange}
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-400 transition-colors"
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
                rows={5} placeholder="Tell us what&apos;s going on — as much detail as you can..."
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors resize-none"
              />
            </div>

            {status === "error" && (
              <p className="text-red-600 text-sm text-center">Something went wrong. Please try again or call us directly.</p>
            )}

            <button
              type="submit" disabled={status === "sending"}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25 mt-2"
            >
              {status === "sending" ? "Sending..." : "Request a Free Quote"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
