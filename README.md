# BuildVaillant — Next.js Site

A premium, immersive marketing site for BuildVaillant, built with:

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation (page-load sequence, scroll reveals, hover/tap states)
- **three.js** for the WebGL hero visual (wireframe icosahedron + particle field)

## What's included

- Full-screen logo intro on load, using your actual BuildVaillant mark (`public/logo-mark.png`)
- Mixed dark/light section rhythm (not a single flat theme)
- Custom cursor with contextual hover labels (desktop only)
- No pricing anywhere — every CTA points to **Get a Quote**, which opens a real
  quote-request form (`components/QuoteForm.tsx`). It's front-end only right
  now; wire the `onSubmit` handler up to your email/CRM/API route before going live.
- All sections from the brief: hero, services, product showcase, lifecycle,
  365-day support, AI, featured work, why us, technology, process, about,
  testimonial, quote form, FAQ, footer.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

- Swap `public/logo-mark.png` for a higher-resolution export of your logo if
  you have one — it's currently a cropped/optimized version of the file you
  uploaded.
- Copy for projects (Finedge, Luxora, Nexcent, AI Assistant) and the
  testimonial are placeholders — replace with real client work when you have
  case studies ready. Nothing here should be presented as a real client
  without your confirmation.
- `components/QuoteForm.tsx` currently just shows a success state on submit.
  Hook it up to an API route (e.g. `app/api/quote/route.ts`) that emails you
  or writes to a database/CRM.
