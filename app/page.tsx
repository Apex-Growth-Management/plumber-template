import Link from "next/link";
import Image from "next/image";
import { Wrench, Droplets, Flame, AlertCircle, Star, Phone, BadgeCheck, ThumbsUp, Shield, Clock, ArrowRight, ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import MagneticButton from "@/components/MagneticButton";
import TiltCard from "@/components/TiltCard";
import CascadeFeatures from "@/components/CascadeFeatures";
import ScrollRevealText from "@/components/ScrollRevealText";
import HorizontalScroll from "@/components/HorizontalScroll";
import FaqAccordion from "@/components/FaqAccordion";
import EmergencyBanner from "@/components/EmergencyBanner";

const services = [
  {
    Icon: Droplets,
    title: "Leak Detection & Repair",
    description: "From dripping faucets to hidden pipe leaks, we find and fix water leaks fast before they cause major damage.",
  },
  {
    Icon: Wrench,
    title: "Drain Cleaning",
    description: "Clogged drains cleared quickly and completely. We use professional-grade tools to get water flowing again.",
  },
  {
    Icon: Flame,
    title: "Water Heater Services",
    description: "Installation, repair, and replacement of all water heater types — traditional, tankless, and hybrid.",
  },
  {
    Icon: AlertCircle,
    title: "24/7 Emergency Plumbing",
    description: "Burst pipes, sewage backups, and flooding don't wait. Neither do we. Call anytime, day or night.",
  },
];

const testimonials = [
  {
    name: "Sarah T.",
    role: "Homeowner",
    text: "Called when a pipe burst under our kitchen sink. A plumber was there in under an hour and had it fixed before dinner. Price was exactly what they quoted. Won't call anyone else.",
    stars: 5,
  },
  {
    name: "James R.",
    role: "Homeowner",
    text: "Needed a water heater replacement. They explained my options clearly, gave me three price points, and finished the job clean with no mess left behind. Incredibly professional.",
    stars: 5,
  },
  {
    name: "Maria L.",
    role: "Homeowner",
    text: "The 24/7 emergency line actually works. Called at 11pm when our main line backed up, had a plumber here by midnight. They saved our floors. Absolutely incredible service.",
    stars: 5,
  },
  {
    name: "David K.",
    role: "Property Manager",
    text: "We use BlueLine for all our commercial properties. Reliable, professional, and they always show up when they say they will. That consistency is everything in this business.",
    stars: 5,
  },
];

const trustBadges = [
  { Icon: BadgeCheck, label: "Licensed & Insured" },
  { Icon: Clock, label: "Same-Day Service" },
  { Icon: ThumbsUp, label: "No After-Hours Fees" },
  { Icon: Shield, label: "1-Year Warranty" },
  { Icon: Star, label: "500+ 5-Star Reviews" },
];

const steps = [
  {
    number: "01",
    title: "Call or Request a Quote",
    desc: "Reach us by phone or fill out our online form. We respond fast — usually within minutes.",
  },
  {
    number: "02",
    title: "We Schedule a Visit",
    desc: "We offer same-day and next-day appointments. For emergencies, we're there within the hour.",
  },
  {
    number: "03",
    title: "Diagnosis & Upfront Price",
    desc: "Our plumber diagnoses the issue and gives you a clear price. No work starts until you approve.",
  },
  {
    number: "04",
    title: "Fixed Right — Guaranteed",
    desc: "We complete the job cleanly and efficiently, backed by our 1-year workmanship warranty.",
  },
];

const serviceAreas = [
  "Downtown", "Northside", "Westfield", "Eastbrook",
  "Lakewood", "Maplewood", "Riverside", "Hillcrest",
  "Oak Park", "Cedar Heights", "Pinewood", "Sunnyside",
];

const faqItems = [
  { q: "Do you charge extra for after-hours or weekend calls?", a: "No. Our emergency line is truly 24/7 and there are no after-hours fees. The price we quote is the price you pay, regardless of when you call." },
  { q: "How fast can you get to my home?", a: "For emergencies, we typically arrive within 60 minutes. For standard service calls, we offer same-day and next-day appointments." },
  { q: "Are your plumbers licensed and insured?", a: "Yes. Every technician on our team is fully licensed, background checked, and carries full liability insurance." },
  { q: "Do you offer warranties on your work?", a: "Absolutely. Every job we complete comes with a 1-year workmanship warranty. If something goes wrong, we come back and fix it at no charge." },
  { q: "Can I get a price estimate before you start?", a: "Yes — we always provide an upfront quote before any work begins. You approve the price first, then we get to work. No surprises." },
  { q: "What areas do you serve?", a: "We serve the entire metro area including Downtown, Northside, Westfield, Eastbrook, Lakewood, and surrounding neighborhoods. Call us to confirm your location." },
];

export default function Home() {
  return (
    <div className="bg-white text-gray-900">
      {/* Emergency Banner */}
      <EmergencyBanner />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-16 overflow-clip">
        <Image
          src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1920&q=80&fit=crop"
          alt="Clean modern bathroom"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[#0F172A]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 to-transparent" />
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#0369A1]/20 border border-[#0EA5E9]/30 text-[#0EA5E9] text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <AlertCircle className="w-3.5 h-3.5" /> 24/7 Emergency Service Available
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] mb-6 max-w-4xl text-white font-heading uppercase tracking-tight">
            Fast, Reliable,<br />
            <span className="text-[#0EA5E9]">Licensed Plumbing.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10">
            BlueLine Plumbing & Drain delivers fast, reliable plumbing services for homes and businesses. Licensed, insured, and available around the clock.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#0369A1] hover:bg-[#0284C7] text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#0369A1]/30 cursor-pointer"
              >
                Get a Free Quote <ArrowRight className="w-5 h-5" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <a
                href="tel:5550000000"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white/80 hover:text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300"
              >
                <Phone className="w-5 h-5" /> (555) 000-0000
              </a>
            </MagneticButton>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <ChevronDown className="w-6 h-6 text-white/30 scroll-bounce" />
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-4 px-6 bg-[#0F172A] border-y border-white/5">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6 md:gap-10">
          {trustBadges.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/70 text-sm font-medium">
              <Icon className="w-4 h-4 text-[#0EA5E9]" />
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-20 px-6 bg-gray-950 relative overflow-clip">
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="max-w-6xl mx-auto relative z-10">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "20+", label: "Years of Experience" },
                { value: "8,000+", label: "Jobs Completed" },
                { value: "24/7", label: "Emergency Service" },
                { value: "100%", label: "Licensed & Insured" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl font-extrabold text-[#0EA5E9] mb-2 font-heading">{stat.value}</div>
                  <p className="text-white/60 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-24 px-6 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">What We Do</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">Our Services</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                From routine maintenance to emergency repairs — we handle every plumbing need.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ Icon, title, description }, i) => {
              const row = Math.floor(i / 4);
              const col = i % 4;
              return (
                <AnimatedSection key={title} delay={(row + col) * 0.1}>
                  <TiltCard>
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#0369A1]/30 hover:shadow-lg transition-all duration-300 h-full cursor-pointer">
                      <div className="w-10 h-10 bg-[#0369A1]/10 rounded-xl flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5 text-[#0369A1]" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2 font-heading">{title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                    </div>
                  </TiltCard>
                </AnimatedSection>
              );
            })}
          </div>
          <AnimatedSection>
            <div className="text-center mt-12">
              <Link href="/services" className="inline-flex items-center gap-1 text-[#0369A1] hover:text-[#0284C7] font-medium transition-colors group">
                See all services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">Simple Process</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">How It Works</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Getting your plumbing fixed should be easy. Here&apos;s what to expect when you call BlueLine.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <AnimatedSection key={step.number} delay={i * 0.12}>
                <div className="relative bg-[#F8FAFC] border border-gray-200 rounded-2xl p-7 hover:border-[#0369A1]/30 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="text-5xl font-extrabold text-[#0369A1]/15 mb-4 leading-none font-heading">{step.number}</div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900 font-heading">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — CascadeFeatures */}
      <CascadeFeatures />

      {/* About teaser */}
      <section className="py-24 px-6 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden h-96 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fit=crop"
                alt="BlueLine plumber on the job"
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div>
              <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">About Us</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading">
                Local Plumbers.<br />
                <span className="text-[#0369A1]">Real Expertise.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                BlueLine Plumbing & Drain was founded on a simple belief: plumbing service should be honest, fast, and done right. Every plumber on our team is licensed, background checked, and trained on the latest systems and techniques.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We&apos;ve been serving this community for over 20 years and we treat every home like it&apos;s our own.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">500+ five-star reviews</span>
              </div>
              <Link href="/about" className="inline-flex items-center gap-1 text-[#0369A1] hover:text-[#0284C7] font-medium transition-colors group">
                Learn more about us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Work — HorizontalScroll */}
      <div>
        <div className="bg-gray-950 pt-16 pb-0 text-center">
          <AnimatedSection>
            <p className="text-[#0EA5E9] text-sm font-semibold uppercase tracking-widest mb-3">Our Work</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-heading">Clean Results, Every Time</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mb-0">
              From new bathroom installations to full kitchen plumbing upgrades.
            </p>
          </AnimatedSection>
        </div>
        <HorizontalScroll />
      </div>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">Reviews</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">What Our Customers Say</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Don&apos;t take our word for it — here&apos;s what real customers say about working with us.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={(i % 2) * 0.12}>
                <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-8 hover:border-[#0369A1]/20 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <div className="flex mb-4">
                    {[...Array(t.stars)].map((_, si) => (
                      <Star key={si} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-1 mb-6">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-gray-400 text-sm">{t.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="py-20 px-6 bg-[#F8FAFC] border-y border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">Where We Work</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Areas We Serve</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto">
              We serve homeowners and businesses across the greater metro area. Not sure if we cover your neighborhood? Just call.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:border-[#0369A1]/30 hover:text-[#0369A1] transition-colors duration-200 cursor-default"
                >
                  {area}
                </span>
              ))}
            </div>
            <a
              href="tel:5550000000"
              className="inline-flex items-center gap-2 text-[#0369A1] hover:text-[#0284C7] font-medium transition-colors group"
            >
              <Phone className="w-4 h-4" /> Call to confirm your area <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-14">
              <p className="text-[#0369A1] text-sm font-semibold uppercase tracking-widest mb-3">FAQs</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Common Questions</h2>
              <p className="text-gray-500 text-lg max-w-lg mx-auto">
                Have a question we didn&apos;t answer? Call us — we&apos;re always happy to help.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <FaqAccordion items={faqItems} />
          </AnimatedSection>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="relative py-24 px-6 overflow-clip">
        <Image
          src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1920&q=80&fit=crop"
          alt="Plumbing tools"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0F172A]/90" />
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <AlertCircle className="w-12 h-12 text-[#0EA5E9] mx-auto mb-6" />
          <ScrollRevealText
            text="Plumbing emergency? We're available right now."
            className="text-3xl md:text-5xl font-bold font-heading mb-4"
          />
          <p className="text-white/60 text-lg mb-10 mt-6">
            Burst pipes, sewage backup, or flooding — we respond fast, 24 hours a day, 7 days a week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton>
              <Link
                href="/emergency"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl hover:shadow-red-600/30 cursor-pointer"
              >
                <Phone className="w-5 h-5" /> Call Emergency Line
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-white/30 hover:border-white/60 text-white/80 hover:text-white font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300"
              >
                Schedule Service
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
