# BlueLine Plumbing & Drain — Template

## Project
- **Deploy**: Vercel auto-deploy from GitHub (Apex-Growth-Management/plumber-template)
- **Framework**: Next.js App Router, Tailwind CSS v4, TypeScript
- **Stack**: Static site, no backend, no CMS

## Key Files
- `app/page.tsx` — homepage
- `app/about/page.tsx` — about page
- `app/services/page.tsx` — services page (6 services)
- `app/contact/page.tsx` — contact form
- `app/emergency/page.tsx` — 24/7 emergency page
- `components/Navbar.tsx` — shared navbar (includes Emergency link in red)
- `components/FadeIn.tsx` — scroll animation wrapper (IntersectionObserver)

## Design System
- Colors: white background, blue-600 accent, red-600 for emergency elements
- Fonts: Geist via next/font/google
- Icons: lucide-react (Wrench, Droplets, Flame, AlertCircle, Shield, etc.)
- Images: Unsplash (configured in next.config.ts)

## Animations
- `FadeIn` component wraps sections/cards for scroll-triggered fade-in + slide-up
- Buttons use `hover:scale-105 hover:shadow-lg transition-all duration-300`
- Cards use `hover:-translate-y-1 hover:shadow-lg transition-all duration-300`

## Notes
- This is a demo/template site for the Apex Growth Management portfolio
- Placeholder phone: (555) 000-0000 — replace with client number
- Placeholder email: info@bluelineplumbing.com — replace with client email
- Placeholder location: "Your City, ST 00000" — replace with client location
- No API route for contact form — add `/api/contact` when deploying for a real client
