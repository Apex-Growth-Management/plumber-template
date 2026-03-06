import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Shield, Clock, ThumbsUp, BadgeCheck } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description: "BlueLine Plumbing & Drain has served the community for 20+ years. Licensed, insured, and committed to honest plumbing service at a fair price.",
  openGraph: {
    title: "About BlueLine Plumbing & Drain",
    description: "Locally owned and operated for 20+ years. Licensed plumbers committed to honest service and real results.",
  },
};

const values = [
  {
    Icon: Shield,
    title: "Licensed & Insured",
    description: "Every plumber on our team is fully licensed, certified, and insured. You&apos;re protected on every job we do.",
  },
  {
    Icon: BadgeCheck,
    title: "Quality Guaranteed",
    description: "We stand behind every repair and installation. If something isn&apos;t right, we come back and fix it — no questions asked.",
  },
  {
    Icon: Clock,
    title: "On Time, Every Time",
    description: "We respect your schedule. We arrive when we say we will and work efficiently to minimize disruption to your day.",
  },
  {
    Icon: ThumbsUp,
    title: "Honest Assessments",
    description: "No unnecessary upsells. We diagnose your problem honestly and only recommend what&apos;s truly needed.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-900 pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative py-36 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1920&q=80&fit=crop"
          alt="BlueLine plumber at work"
          fill
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/75" />
        <FadeIn>
          <div className="relative z-10 max-w-4xl mx-auto text-white">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">Who We Are</p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              About <span className="text-blue-400">BlueLine</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
              We&apos;ve been keeping homes and businesses flowing for over 20 years. Locally owned, community focused — we treat every customer like a neighbor.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-blue-600">Our Story</h2>
              <div className="text-gray-600 leading-relaxed space-y-4 text-lg">
                <p>
                  BlueLine Plumbing & Drain was founded with one mission: deliver honest, high-quality plumbing service at a fair price. No scare tactics, no unnecessary work — just skilled plumbers who care about getting it right.
                </p>
                <p>
                  What started as a two-man operation has grown into a trusted team serving thousands of customers across the area. But through all of that growth, we&apos;ve never lost the small-business values that built our reputation.
                </p>
                <p>
                  When you call BlueLine, you get a real person on the phone, a licensed plumber at your door, and a job done to last.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="relative rounded-2xl overflow-hidden h-80 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80&fit=crop"
                alt="Clean modern bathroom after BlueLine installation"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">What We Stand For</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ Icon, title, description }, i) => (
              <FadeIn key={title} delay={i * 100}>
                <div className="border border-gray-200 bg-white rounded-2xl p-6 hover:border-blue-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-blue-600 mb-2">{title}</h3>
                  <p className="text-gray-500 leading-relaxed">{description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Quote banner */}
      <section className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80&fit=crop"
          alt="Plumbing pipes"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/90 flex items-center justify-center">
          <FadeIn>
            <p className="text-2xl md:text-4xl font-extrabold text-center max-w-xl px-6 text-white">
              &ldquo;Fix it right. <span className="text-blue-300">Fix it once.</span>&rdquo;
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Results gallery */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Work</p>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Real Results for Real Homeowners</h2>
              <p className="text-gray-500 max-w-lg mx-auto">From full bathroom renovations to kitchen plumbing upgrades — we leave every job looking and working better than we found it.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { src: "photo-1552242718-c5360894aecd", alt: "Modern bathroom vanity installation" },
              { src: "photo-1600585154526-990dced4db0d", alt: "Kitchen sink and faucet upgrade" },
              { src: "photo-1507652313519-d4e9174996dd", alt: "Bathroom renovation complete" },
              { src: "photo-1584622650111-993a426fbf0a", alt: "New bathroom fixture installation" },
              { src: "photo-1556909114-f6e7ad7d3136", alt: "Professional plumbing work in progress" },
              { src: "photo-1552321554-5fefe8c9ef14", alt: "Clean modern bathroom result" },
            ].map(({ src, alt }, i) => (
              <FadeIn key={src} delay={(i % 3) * 100}>
                <div className="relative rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                  <Image
                    src={`https://images.unsplash.com/${src}?w=600&q=80&fit=crop`}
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

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <FadeIn>
          <h3 className="text-2xl font-bold mb-4">Ready to work with a plumber you can trust?</h3>
          <p className="text-gray-500 mb-8">Get a free, no-obligation quote today.</p>
          <Link
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/25"
          >
            Get a Free Quote
          </Link>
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
