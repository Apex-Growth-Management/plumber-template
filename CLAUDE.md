# BlueLine Plumbing & Drain — Template

## Project Info
- **Live URL**: https://plumber-template-neon.vercel.app
- **GitHub**: https://github.com/Apex-Growth-Management/plumber-template
- **Deploy**: Vercel auto-deploys on push to main
- **Framework**: Next.js App Router, Tailwind CSS v4, TypeScript
- **Stack**: Static site (no Sanity CMS)

## Key Files
- `app/page.tsx` — homepage
- `app/about/page.tsx` — about page (story + results gallery)
- `app/services/page.tsx` — services page (6 services)
- `app/contact/page.tsx` — server component (exports metadata, renders ContactForm)
- `app/contact/ContactForm.tsx` — client form component (hits /api/contact)
- `app/emergency/page.tsx` — 24/7 emergency page
- `app/api/contact/route.ts` — Zapier webhook API route
- `app/sitemap.ts` — sitemap
- `app/robots.ts` — robots.txt
- `app/layout.tsx` — root layout (StickyCallBar)
- `components/Navbar.tsx` — shared navbar (Emergency link in red)
- `components/FadeIn.tsx` — scroll animation (IntersectionObserver)
- `components/StickyCallBar.tsx` — mobile sticky bottom bar (Call Now + Emergency)
- `components/FAQ.tsx` — accordion FAQ component (client)

## Design System
- Colors: white background, blue-600 accent, red-600 for emergency elements
- Fonts: Geist via next/font/google
- Icons: lucide-react (Wrench, Droplets, Flame, AlertCircle, Shield, etc.)
- Images: Unsplash (configured in next.config.ts)

## Animations
- `FadeIn` wraps sections/cards for scroll-triggered fade-in + slide-up
- Buttons: `hover:scale-105 hover:shadow-lg transition-all duration-300`
- Cards: `hover:-translate-y-1 hover:shadow-lg transition-all duration-300`

## Homepage Sections (in order)
1. Hero (full-screen, dark overlay)
2. Trust badge strip (blue-600 background)
3. Stats bar
4. Services preview (4 cards)
5. How It Works (4 steps)
6. Why Choose Us (dark photo background)
7. About teaser (photo + text)
8. Results gallery (bathroom/kitchen photos)
9. Testimonials (4 reviews)
10. Service area (city chips)
11. FAQ accordion
12. Emergency CTA

## Template Info
- Placeholder phone: (555) 000-0000
- Placeholder email: info@bluelineplumbing.com
- Placeholder location: Your City, ST 00000

## Workflow
- Edit code locally → git push → Vercel auto-deploys
- .env.local is gitignored (never commit it)
- ZAPIER_WEBHOOK_URL set in Vercel dashboard for contact form
- Git identity: Apex Growth Management / admin@apexgrowthmanagement.com

## Notes
- contact/page.tsx is a SERVER component so it can export metadata
- ContactForm.tsx is the CLIENT component with form state and fetch logic
- Footer has `pb-24 md:pb-10` on all pages for sticky call bar clearance
- This is a static site — no Sanity CMS (unlike HVAC and restaurant templates)
