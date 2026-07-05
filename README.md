# Pink Verranda — Cinematic Café Website

A premium, animated Next.js showcase site for Pink Verranda (Tilakwadi, Belagavi).

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (scroll reveals, page transitions)
- Lenis (smooth scroll)

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build
```bash
npm run build
npm start
```

## Structure
- `app/page.tsx` — Overview: hero.mp4 → headline reveal → detail.mp4 with highlight cards →
  nav cards (Gallery/Menu/Contact) → reservation.mp4 → Reserve Now CTA.
- `app/gallery/page.tsx` — Masonry gallery using the provided `BlurFade` component, with lightbox.
- `app/menu/page.tsx` — Storytelling menu: food1/food2/food3 as fullscreen chapter breaks, with
  menu categories from `Pink_Verranda_Menu.pdf` revealed in staged groups. The "Dal" category is
  intentionally omitted per the brief.
- `app/contact/page.tsx` — Address, phone, Instagram, hours, embedded map, and action buttons.
- `app/book/page.tsx` — Reservation hero with "Dine In" (→ Contact) and "Order Online" (placeholder
  link — swap the `href="#"` in `app/book/page.tsx` for your real Zomato/Swiggy link once ready).
- `components/ScrollVideo.tsx` — drives `currentTime` of hero/detail/reservation videos directly from
  scroll progress (Lenis + Framer Motion `useScroll`), with a subtle parallax zoom.
- `components/ui/dock.tsx` — the Dock component you supplied (kept for future use, e.g. as an
  alternate floating nav — not wired into the main Navbar, which uses a simpler sticky/blur bar
  matching the "transparent → blur on scroll" spec).
- `lib/menu-data.ts` — structured menu content mapped to the three-chapter reveal pattern.

## Notes
- Fonts (Cormorant Garamond, DM Sans) load via Google Fonts `<link>` tags in `app/layout.tsx` rather
  than `next/font`, so the build doesn't require font-fetching at build time — swap to `next/font`
  if you prefer it fully self-hosted.
- Gallery images are the 6 files from `cafe.zip` plus food1–3, renamed into `public/images/gallery/`.
- Videos are played muted/inline and scrubbed by scroll — no autoplay sound issues on mobile.
- "Order Online" and the embedded Google Map are wired with best-effort defaults; update as needed.
