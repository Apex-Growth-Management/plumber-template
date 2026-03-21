import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get a free plumbing quote or schedule a service visit. Call (555) 000-0000 or fill out our online form. We respond within a few hours.",
  keywords: ["contact plumber", "plumbing quote", "schedule plumber", "plumbing estimate"],
  openGraph: {
    title: "Contact BlueLine Plumbing & Drain",
    description: "Get a free plumbing quote. Call us or fill out our form and we'll respond fast.",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white text-gray-900 pt-24 min-h-screen">
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">Contact Us</p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 font-heading">Get a Free Quote</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Fill out the form and we&apos;ll get back to you within a few hours. For emergencies, call us directly.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
