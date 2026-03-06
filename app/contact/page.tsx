import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get a free plumbing quote or schedule a service visit. Call (555) 000-0000 or fill out our online form. We respond within a few hours.",
  openGraph: {
    title: "Contact BlueLine Plumbing & Drain",
    description: "Get a free plumbing quote. Call us or fill out our form and we'll respond fast.",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white text-gray-900 pt-24 min-h-screen">
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Contact Us</p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Get a Free Quote</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Fill out the form and we&apos;ll get back to you within a few hours. For emergencies, call us directly.
            </p>
          </div>
          <ContactForm />
        </div>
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
