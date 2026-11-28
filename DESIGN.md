# DESIGN.md · Effortless Interior Design

## Concept card

|                     |                                                                                                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Idea                | A quiet gallery for layered English rooms: the photographs are the colour, the site is the frame.                                                              |
| Metaphor            | A well-hung picture room: generous margins, hairline rules, captions in small capitals.                                                                        |
| Signature           | The hero: full-bleed landscape rooms that cross-fade and slowly zoom out, with dashed gallery markers. A wordmark preloader draws Holly's logo once per visit. |
| Emotion (first 3 s) | Calm, warm, unhurried. "This person has taste and will listen."                                                                                                |
| Motion verb         | **Settle**: things fade and ease into place, like dust settling in afternoon light. Long, soft eases; nothing bounces.                                         |
| Screenshot          | The hero at full width: an ochre bedroom, white centred logo, the dashed markers along the bottom.                                                             |

## Palette (tokens in `src/routes/layout.css`)

| Role                         | Token    | Hex                      |
| ---------------------------- | -------- | ------------------------ |
| Ground                       | `ground` | `#F5F2EC`                |
| Ink                          | `ink`    | `#1A1A18`                |
| Muted (eyebrows, meta)       | `muted`  | `#6F6254` (AA on ground) |
| Hairline                     | `line`   | `#DCD4C8`                |
| Panel                        | `panel`  | `#EEE9E1`                |
| Gold (footer, Holly's brand) | `gold`   | `#E2C081`                |
| Dusky rose (accent, focus)   | `rose`   | `#895351`                |

## Type

- Display: **Libre Caslon Display** (Fontsource). Headings only, tracking -1%, balanced.
- Text: **Jost** variable (Fontsource). Body 17px / 1.6. Eyebrows 12px, 0.2em tracking, uppercase, muted.
- Scale (fluid): display-xl clamp(2.75rem, 6vw, 5.5rem) · xl clamp(2.25rem, 4.6vw, 4rem) · lg clamp(1.75rem, 3vw, 2.5rem) · md 1.5rem.

## Grid and rhythm

- `.wrap`: max 90rem, side padding clamp(1.25rem, 5vw, 4rem). 12-column grid at ≥1024px, 6 at tablet, 4 on phones (min 360px).
- Sections alternate rhythm: hero (full bleed) → intro (asymmetric 5/7) → services (3 portrait cards) → portfolio (3 equal portrait cards) → testimonials (centred, panel) → press (strip) → contact (split image) → newsletter (hairline band) → gold footer.
- Shape: square corners everywhere (radius 0). Hairline dividers in `line`.

## Motion language

- Ease: `--ease-settle` cubic-bezier(0.2, 0.7, 0.2, 1) for entrances; `--ease-curtain` for wipes.
- Durations: small UI 300–450ms; images and sections 900–1200ms; hero zoom 7s.
- Links: **wipe underline**: grows left→right on hover, exits to the right on hover-out (`.link-wipe`). Buttons fill from the bottom (`.btn`). Every interactive element has `cursor: pointer`.
- Images reveal with a soft upward wipe on scroll (`reveal` attachment). Pages cross-fade via View Transitions.
- Reduced motion: no preloader, no zoom, no reveals, no smooth scroll; everything visible immediately.
- At rest: the hero keeps a slow zoom running; everything else is still by design (quiet brief).

## Do not

- Cream + terracotta clichés, rounded cards, drop shadows on everything, eyebrow on every heading, em dashes in new copy.
