import Link from "next/link";
import Image from "next/image";
import { Wrench, Droplets, Flame, AlertCircle, Shield, Clock, CheckCircle2, Star, Phone, BadgeCheck, ThumbsUp, ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import FAQ from "@/components/FAQ";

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

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "8,000+", label: "Jobs Completed" },
  { value: "24/7", label: "Emergency Service" },
  { value: "100%", label: "Licensed & Insured" },
];

const reasons = [
  {
    Icon: Shield,
    title: "Licensed & Insured",
    desc: "Every technician is fully licensed, background checked, and insured for your complete peace of mind.",
  },
  {
    Icon: Clock,
    title: "Same-Day Service",
    desc: "Most calls are answered same day. We show up on time and get the job done right the first time.",
  },
  {
    Icon: CheckCircle2,
    title: "Upfront Pricing",
    desc: "No hidden fees or surprise charges. You get a clear, honest quote before any work begins.",
  },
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

const serviceAreas = [
  "Downtown", "Northside", "Westfield", "Eastbrook",
  "Lakewood", "Maplewood", "Riverside", "Hillcrest",
  "Oak Park", "Cedar Heights", "Pinewood", "Sunnyside",
];

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1920&q=80&fit=crop"
          alt="Professional plumber at work"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-400/30 text-blue-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <AlertCircle className="w-3.5 h-3.5" /> 24/7 Emergency Service Available
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold leading-tight mb-6 max-w-3xl text-white">
            Plumbing<br />Done Right.<br />
            <span className="text-blue-400">Every Time.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10">
            BlueLine Plumbing & Drain delivers fast, reliable plumbing services for homes and businesses. Licensed, insured, and available around the clock.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-600/30"
            >
              Get a Free Quote <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:5550000000"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white/80 hover:text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300"
            >
              <Phone className="w-5 h-5" /> (555) 000-0000
            </a>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-5 px-6 bg-blue-600">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6 md:gap-10">
          {trustBadges.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/90 text-sm font-medium">
              <Icon className="w-4 h-4 text-blue-200" />
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-16 px-6 border-y border-gray-200 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 100}>
              <div className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-1">{s.value}</div>
              <div className="text-gray-500 text-sm">{s.label}</div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">What We Do</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                From routine maintenance to emergency repairs — we handle every plumbing need.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ Icon, title, description }, i) => (
              <FadeIn key={title} delay={i * 100}>
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:bg-blue-50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn>
            <div className="text-center mt-12">
              <Link href="/services" className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-500 font-medium transition-colors group">
                See all services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Simple Process</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Getting your plumbing fixed should be easy. Here&apos;s what to expect when you call BlueLine.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 120}>
                <div className="relative bg-white border border-gray-200 rounded-2xl p-7 hover:border-blue-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="text-5xl font-extrabold text-blue-100 mb-4 leading-none">{step.number}</div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us — dark photo background */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80&fit=crop"
          alt="Plumbing pipes"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/90" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Why BlueLine</p>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Why Homeowners Choose Us</h2>
              <p className="text-white/50 text-lg max-w-xl mx-auto">
                We built our reputation one job at a time — with honest work and people who actually care.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reasons.map(({ Icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 120}>
                <div className="border border-white/10 bg-white/5 backdrop-blur rounded-2xl p-8 hover:bg-white/10 hover:border-blue-400/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 bg-blue-600/20 border border-blue-500/30 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative rounded-2xl overflow-hidden h-96 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fit=crop"
                alt="BlueLine plumber on the job"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">About Us</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Local Plumbers.<br />
                <span className="text-blue-600">Real Expertise.</span>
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
              <Link href="/about" className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-500 font-medium transition-colors group">
                Learn more about us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Our Work gallery */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Work</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Clean Results, Every Time</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                From new bathroom installations to full kitchen plumbing upgrades — we take pride in leaving your home better than we found it.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: "photo-1552321554-5fefe8c9ef14", alt: "Modern white bathroom renovation", span: "md:col-span-2 md:row-span-2" },
              { src: "photo-1600585154526-990dced4db0d", alt: "Kitchen faucet and sink upgrade", span: "" },
              { src: "photo-1552242718-c5360894aecd", alt: "Bathroom vanity installation", span: "" },
              { src: "photo-1507652313519-d4e9174996dd", alt: "Clean bathroom after renovation", span: "" },
              { src: "photo-1584622650111-993a426fbf0a", alt: "New fixture installation", span: "" },
            ].map(({ src, alt, span }, i) => (
              <FadeIn key={src} delay={i * 80} className={span}>
                <div className={`relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${span.includes("row-span-2") ? "h-full min-h-[320px]" : "aspect-square"}`}>
                  <Image
                    src={`https://images.unsplash.com/${src}?w=800&q=80&fit=crop`}
                    alt={alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Reviews</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Don&apos;t take our word for it — here&apos;s what real customers say about working with us.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={(i % 2) * 120}>
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 hover:border-blue-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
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
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="py-20 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Where We Work</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Areas We Serve</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto">
              We serve homeowners and businesses across the greater metro area. Not sure if we cover your neighborhood? Just call — we&apos;ll let you know.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:border-blue-300 hover:text-blue-700 transition-colors duration-200"
                >
                  {area}
                </span>
              ))}
            </div>
            <a
              href="tel:5550000000"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-500 font-medium transition-colors group"
            >
              <Phone className="w-4 h-4" /> Call to confirm your area <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">FAQs</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Questions</h2>
              <p className="text-gray-500 text-lg max-w-lg mx-auto">
                Have a question we didn&apos;t answer? Call us — we&apos;re always happy to help.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <FAQ />
          </FadeIn>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1920&q=80&fit=crop"
          alt="Plumbing tools"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/90" />
        <FadeIn>
          <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
            <AlertCircle className="w-12 h-12 text-blue-300 mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Plumbing emergency?<br />
              <span className="text-blue-300">We&apos;re available right now.</span>
            </h2>
            <p className="text-white/60 text-lg mb-10">
              Burst pipes, sewage backup, or flooding — we respond fast, 24 hours a day, 7 days a week.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/emergency"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-600/30"
              >
                <Phone className="w-5 h-5" /> Call Emergency Line
              </Link>
              <Link
                href="/contact"
                className="border border-white/30 hover:border-white/60 text-white/80 hover:text-white font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300"
              >
                Schedule Service
              </Link>
            </div>
          </div>
        </FadeIn>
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
