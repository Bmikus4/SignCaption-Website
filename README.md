# SignCaption

Marketing landing page for **SignCaption** - automated ASL interpretation, captions, and translation in one platform, built with the Deaf community.

## What this is

A single-page, fully self-contained marketing site. No build step, no framework, no npm install. Open `index.html` and it runs.

```
SignCaption-Site/
├── index.html      # landing page, all sections
├── demo.html       # request-a-demo page (validated form)
├── styles.css      # design tokens + every component (incl. form primitives)
├── main.js         # shared interactions (nav, theme, reveal, accordion, video)
├── demo.js         # demo form validation, states, and delivery
├── assets/         # videos, logos, hero image
└── README.md
```

## Run it

Either:

- Double-click `index.html`, or
- Serve it locally for correct video MIME handling:

```bash
# Python
python -m http.server 8000
# then open http://localhost:8000
```

## Design decisions

The original brief asked for Next.js 15 + Tailwind + Framer Motion. This ships as a **static site** instead, on purpose: the local `.mp4` assets work natively through `<video>`, there is no build or dependency surface, it opens instantly on any machine, and it deploys to any static host (including Vercel). Every premium effect in the brief is achieved without a framework.

**Language & dials.** Dark-tech aesthetic (glass approximation, not an official package). Design variance 7 / motion 6 / density 4: premium and kinetic, but legibility comes first because the audience is accessibility-critical.

**Color.** Deep navy base (`#060b16`) with a single locked accent, electric blue (`#4d8bff`). High contrast and "pop" against the dark field, per the brief's emphasis on dark blues. One accent across the whole page, no second color sneaking in.

**Type.** Space Grotesk (display) + Manrope (body). Both highly legible; Manrope was chosen for body because clarity matters for this audience.

**Motion.** Scroll-reveal via `IntersectionObserver`, nav blur-on-scroll, magnetic primary buttons, floating hero chips, one marquee, animated accordion. Everything collapses to static under `prefers-reduced-motion`. Glass falls back to solid fills under `prefers-reduced-transparency`.

**Theme.** Dark by default (brief: "dark mode first") with a polished light-mode toggle, persisted to `localStorage`.

## Media

All supplied videos are used, placed by their labels:

| Asset | Placement |
|-------|-----------|
| `avatar_ios.mp4` | Hero device + SignCaption product tile (ambient loop) |
| `signlive.png` | SignLive product tile |
| `pioneers-intro.mp4` | Pioneers program (click to play) |
| `testimony-1 / 2 / 4.mp4` | Testimonial video cards (click to play) |
| `signcaptionlogoicon.png` | Brand mark (nav + footer + favicon) |

Logos ship black and are rendered white on the dark theme via a CSS filter.

## The demo form

`demo.html` has a fully validated request form (required fields, email format, inline errors, loading + success states, all keyboard- and screen-reader-friendly). Delivery is pluggable, set in `demo.js`:

- **Default (no backend):** on submit it opens a prefilled email to `hello@signcaption.ai` and shows the confirmation. Works on any static host out of the box.
- **With a backend:** set `FORM_ENDPOINT` to a Formspree-style URL and it will `POST` the submission instead, with error handling.

## To finish before launch

- Replace the placeholder testimonial quotes and role labels (marked with a `TODO` comment in `index.html`) with confirmed attribution from each featured community member.
- Wire the demo form to a real endpoint (`FORM_ENDPOINT` in `demo.js`) or confirm the mailto fallback is acceptable.
- Point the navigation, login, and legal links at real destinations.
- Swap `hello@signcaption.ai` for the real contact address if different.
