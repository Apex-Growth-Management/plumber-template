# BlueLine Plumbing & Drain — Template

## Project Info
- **Live URL**: https://plumber-template-neon.vercel.app
- **GitHub**: https://github.com/Apex-Growth-Management/plumber-template
- **Deploy**: Vercel auto-deploys on push to main
- **Framework**: Next.js App Router, Tailwind CSS v4, TypeScript
- **Stack**: Static site (no Sanity CMS), framer-motion animations, Lenis smooth scroll

## Key Files
- `app/page.tsx` — homepage (all animated sections)
- `app/about/page.tsx` — about page (story + results gallery)
- `app/services/page.tsx` — services page (6 services with TiltCard)
- `app/contact/page.tsx` — server component (exports metadata, renders ContactForm)
- `app/contact/ContactForm.tsx` — client form component (hits /api/contact)
- `app/emergency/page.tsx` — 24/7 emergency page
- `app/api/contact/route.ts` — Zapier webhook API route (rate-limited, sanitized)
- `app/sitemap.ts` — sitemap with priorities
- `app/robots.ts` — robots.txt (disallows /api/)
- `app/layout.tsx` — root layout (SmoothScroll > ScrollProgress > Navbar > PageTransition > Footer > StickyCTA)
- `components/Navbar.tsx` — transparent → dark on scroll, backdrop-blur
- `design-system/blueline-plumbing/MASTER.md` — UI UX Pro Max design system

## Animation Components
- `AnimatedSection.tsx` — framer-motion fade-up on scroll (replaces old FadeIn)
- `MagneticButton.tsx` — spring cursor attraction on CTAs
- `TiltCard.tsx` — 3D tilt + glare on service/value cards
- `CascadeFeatures.tsx` — sticky scroll crossfade (200vh, 4 panels)
- `ScrollRevealText.tsx` — word-by-word opacity on scroll
- `HorizontalScroll.tsx` — vertical scroll → horizontal strip (220vh)
- `SmoothScroll.tsx` — Lenis smooth scrolling wrapper
- `PageTransition.tsx` — AnimatePresence page fade/slide
- `ScrollProgress.tsx` — thin accent progress bar at top
- `EmergencyBanner.tsx` — pulsing emergency strip above hero
- `FaqAccordion.tsx` — framer-motion animated FAQ
- `Footer.tsx` — shared 4-column footer (dark bg)
- `StickyCTA.tsx` — scroll-triggered dismissible CTA bar
- `LocalBusinessSchema.tsx` — Schema.org type "Plumber"

## Design System
- **Primary**: Navy #0F172A
- **Secondary**: Slate #334155
- **CTA**: Blue #0369A1 / Light #0EA5E9
- **Emergency**: Red #DC2626
- **Background**: Light #F8FAFC
- **Fonts**: Barlow Condensed (headings, bold/industrial) + Inter (body)
- **Icons**: lucide-react
- **Images**: Unsplash (configured in next.config.ts)
- **Style**: Flat design, industrial feel, grid-overlay texture on dark sections

## Homepage Sections (in order)
1. EmergencyBanner (pulsing 24/7 strip)
2. Hero (static bold headline + MagneticButton CTAs)
3. Trust badges strip (dark navy)
4. Stats (static bold numbers + AnimatedSection on dark bg with grid-overlay)
5. Services preview (4 TiltCards, diagonal stagger)
6. How It Works (AnimatedSection steps)
7. Why Choose Us (CascadeFeatures — 200vh sticky scroll, 4 panels)
8. Our Work gallery (HorizontalScroll — 220vh)
9. Testimonials (AnimatedSection with stagger)
10. FAQ (FaqAccordion with AnimatePresence)
11. Emergency CTA (ScrollRevealText + MagneticButton)

## Template Info
- Placeholder phone: (555) 000-0000
- Placeholder email: info@bluelineplumbing.com
- Placeholder location: Your City, ST 00000

## Workflow
- Edit code locally → git push → Vercel auto-deploys
- .env.local is gitignored (never commit it)
- ZAPIER_WEBHOOK_URL set in Vercel dashboard for contact form
- Git identity: Apex Growth Management / admin@apexgrowthmanagement.com

## Critical Rules
- **`overflow-x: clip` not `overflow-x: hidden`** — hidden breaks sticky positioning
- **No hooks inside `.map()`** — use named sub-components for useTransform/useSpring
- **`useScroll` + overflow ancestors** — test after adding overflow styles
- **CascadeFeatures** = 200vh, **HorizontalScroll** = 220vh
- contact/page.tsx is a SERVER component so it can export metadata
- ContactForm.tsx is the CLIENT component with form state and fetch logic
- Footer is in layout.tsx — do not add inline footers to pages
- This is a static site — no Sanity CMS (unlike HVAC and restaurant templates)

## Security
- next.config.ts: X-Frame-Options DENY, X-Content-Type-Options nosniff, strict Referrer-Policy, restrictive Permissions-Policy
- Contact API: rate limited (5 req/IP/60s), input sanitized (trim, max length, strip `<>`), email validated
- robots.ts: disallows /api/
