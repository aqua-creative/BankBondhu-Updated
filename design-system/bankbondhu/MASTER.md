# BankBondhu design system

Adapted from the UI/UX Pro Max query `banking education trustworthy modern`.
Use its minimal, spacious layout and clear hierarchy, with BankBondhu's established emerald identity.

## Implementation

- Native JavaScript modules and CSS. Reuse `src/components/ui.js` and the tokens in `src/styles/index.css`.
- Primary: `#087459`; dark: `#103f35`; text: `#182f29`; secondary text: `#586b63`.
- Canvas: `#f6f8f5`; card: white; soft surface: `#edf3ed`; borders: `#dce5de`.
- System sans-serif fonts, 16px base text, 1.6–1.8 body line height. Large, restrained headings with balanced wrapping.
- Cards use 18px corners, subtle borders and limited shadows. Buttons use 8px corners and a 46px minimum height.
- Keep a consistent content container with fluid gutters, up to 1600px on large screens.
- Emerald filled buttons identify primary actions. Outline buttons provide secondary actions.
- Use the existing outline SVG icons and provider assets. Decorative SVGs are hidden from assistive technology.
- Collapse navigation below 1000px; use single-column content below 700px. Form fields collapse below 380px.
- Visible keyboard focus, readable text contrast, labelled fields, and reduced-motion support apply throughout.

## Product context

BankBondhu teaches banking and financial literacy in Bangladesh. Product rates and bank profiles are fictional examples. Do not invent customer counts, endorsements or real returns. Keep example labels visible.

The homepage uses an original emerald banking medallion with orbital lights, inspired by the user-supplied Neos Consulting reference (https://www.tryseg.com/neos-consulting/). Its dark hero and translucent dark navigation contrast with the light educational content below. The hero links to the working goal planner.

## Interactive motion

`src/styles/motion.css` defines motion timing and effects; `src/components/motion.js` mounts and disposes interactions on each page render. The hero responds to fine pointers with eased medallion tilt, background parallax and a subtle heading color shift. Pointer effects stop once settled, when the page is hidden, and when the hero scrolls out of view.

A visible pause/resume control stops the hero motion. Orbital animation also pauses offscreen and when the document is hidden. Reduced motion renders a static scene.

Navigation uses a sliding hover/focus highlight, a scroll progress line, and an animated mobile menu with Escape dismissal. Section headings reveal on entry. Keep content and controls independent of animation completion. Respect live changes to reduced-motion preferences and disable pointer effects for touch input.
