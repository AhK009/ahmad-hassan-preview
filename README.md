# Ahmad Hassan — Video Editor

Personal portfolio website of Ahmad Hassan, a video editor from Pakistan
with 6 years of experience, including 3 years with an agency.

- **Live site:** https://ahk009.github.io/ahmad-hassan/
- **Stack:** plain HTML, CSS and JavaScript — no build step, hosted on GitHub Pages.
- **Sections:** Home, About, Services, Portfolio (filterable), Testimonials, Contact.
- **Portfolio:** 13 projects, filtered by Documentary / Long Form / Short Form / Commercial. Videos are hosted on Google Drive and play in a preview modal. Thumbnails are real frames extracted from the videos (`assets/thumbs/`). The grid shows 6 featured projects first, with a "Show all 13 projects" button.
- **Contact form:** submits via Web3Forms (FormData POST to api.web3forms.com/submit) to ahmadhassan.freelancing@gmail.com. No activation step. Confirmed delivering on 2026-12-18.

## Design (v3, Dec 2026)

Premium minimalist redesign per Ahmad's brief: strict black `#0A0A0A` /
grey `#171717` / `#292929` palette with muted gold `#C5A059` used sparingly.
Manrope headings + Inter body. No marquee, cursor effects, floating chips,
timeline, glow or auto-rotating carousel. Subtle fade-in reveals only,
respecting `prefers-reduced-motion`.

## Refinements (v3.1, Dec 2026)

Per Ahmad's review of the v3 preview:

- Hero photo capped at 520px tall on desktop (4:5 crop, no stretch) and
  shorter on mobile (4:3, max 300px). Subtle loop motion added behind the
  hero at ~50% opacity: scrolling outlined-text marquee, a mini editing
  timeline with a sweeping playhead, and a slow-fading gold glow behind
  the photo. No cursor effects or floating chips.
- About is now two columns: a 9:16 video on the left (autoplays muted and
  loops, with a sound on/off toggle) and the text on the right.
- Services: each card has a bottom-right arrow linking to the contact form,
  a gentle hover lift, and a fifth card "AI Editing / Automation" (also an
  option in the form's project-type dropdown).
- Portfolio: a "Show Portfolio" / "Hide Portfolio" toggle on mobile only
  (grid starts collapsed on mobile, always visible on desktop), plus
  comfortable mobile side margins.
- Testimonials are an auto-rotating carousel again (one at a time, 5s loop,
  dots + arrows, pauses on hover).
- Contact form gained an optional "WhatsApp Business Number" field.

## Refinements (v3.2, Dec 2026)

Per Ahmad's review of the v3.1 preview:

- Moving-text marquee removed entirely. The hero background is now settled
  and cinematic: the soft radial glow behind the photo, a very subtle
  film-grain texture overlay, and faint vertical hairlines framing the
  content. No scrolling text anywhere on the page.
- The "Available for new projects" pill moved off the hero text and onto the
  photo itself — bottom-center of the photo frame, with padding. It travels
  with the photo.
- Hero timeline redesigned: a single thin line. A gold playhead sweeps left
  to right over ~7s; cut ticks appear behind it as it passes; at the end
  everything resets to one clean line and the loop repeats (~8s cycle,
  JS-driven, pauses off-screen, disabled under reduced motion).
- Hero photo is now sticky on desktop ("window" effect): the hero is 135vh
  tall, the photo column pins just below the nav while the text and later
  sections scroll up past it. Sticky is disabled on mobile (image scrolls
  normally). Note: `.hero` no longer uses `overflow: hidden`, which would
  have broken the sticky positioning.
- Service-card arrows are now 40px circle outline buttons (arrow centred
  inside), so they clearly read as buttons; hover shifts the border/fill
  to gold.

## Files

- `index.html` — the whole single-page site
- `styles.css` — dark & grey theme with muted gold accents
- `script.js` — nav, reveals, portfolio filters, show-all, mobile portfolio toggle, about-video sound toggle, testimonial carousel, video modal, form
- `portrait.jpg` — Ahmad's portrait photo (hero, 900×900)
- `assets/intro.mp4` — Ahmad's captioned creator-introduction video (720×1280, 9:16) playing in the About section. **To swap in a final intro video, replace this file with the new one keeping the same name and path** (`assets/intro.mp4`); also replace `assets/intro-poster.jpg` with a frame from the new video.
- `assets/intro-poster.jpg` — poster frame for the About video
- `assets/thumbs/` — thumbnails extracted from the actual portfolio videos
- `assets/premiere.svg`, `assets/aftereffects.svg`, `assets/davinci.svg` — tool logos (shown monochrome via CSS)
