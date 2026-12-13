---
name: Luke Ponga Portfolio
description: A near-black engineering console for presenting shipped software proof
colors:
  background: "#0b0d17"
  foreground: "#f1f5f9"
  muted: "#a7b1c3"
  primary: "#00f0ff"
  primary-hover: "#66f7ff"
  success: "#10b981"
  surface: "#121626"
  surface-hover: "#151a2c"
  rule: "rgba(255,255,255,0.08)"
  on-primary: "#0b0d17"
typography:
  display:
    fontFamily: "Inter, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 6.7vw, 5.8rem)"
    fontWeight: 730
    lineHeight: 0.98
    letterSpacing: "-0.065em"
  headline:
    fontFamily: "Inter, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Inter, \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(0.97rem, 1.3vw, 1.08rem)"
    lineHeight: 1.75
  label:
    fontFamily: "\"JetBrains Mono\", \"SFMono-Regular\", Consolas, monospace"
    fontSize: "0.65rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  status-dot: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: "11px 15px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: "11px 15px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.none}"
    padding: "11px 15px"
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  filter-pill-active:
    backgroundColor: "rgba(0,240,255,0.10)"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
---

# Design System: Luke Ponga Portfolio

## Overview

**Creative North Star: "The Engineering Release Console"**

The portfolio presents Luke's work as a precise, proof-led engineering interface rather than a conventional biography. Near-black surfaces, cyan interaction rails, and emerald release indicators make shipped systems, technical architecture, credentials, and contact paths immediately scannable. The atmosphere is dense enough to feel technical but remains calm, spacious, and recruiter-readable.

The incumbent system rejects random decorative variety and biography-first staging. It favors square-edged panels, rule-led grouping, compact monospace status labels, and direct factual copy.

**Key Characteristics:**
- Near-black console surfaces with cyan used for navigation, links, and active interaction
- Emerald dots reserved for availability, published releases, and successful state
- Mono labels for location, category, status, sequence, and system data
- High-contrast type hierarchy with one restrained accent per information cluster

## Colors

The palette is a dark technical neutral base with two deliberate signals: cyan for interaction and emerald for live/published state.

### Primary
- **Electric Cyan** (`#00f0ff`): Primary interaction color for active filters, primary actions, active links, section emphasis, technical accents, and focus-adjacent rail details.
- **Cyan Hover** (`#66f7ff`): Hover/brightened state for the filled primary action.

### Secondary
- **Release Emerald** (`#10b981`): Availability, production labels, store states, and status dots. Its role is status, not general decoration.

### Neutral
- **Console Black** (`#0b0d17`): Page background and text over filled cyan controls.
- **Panel Surface** (`#121626`): Release panel, project cards, skill and modal surfaces.
- **Panel Hover** (`#151a2c`): Subtle lift for hovered project cards.
- **Foreground White** (`#f1f5f9`): Headings, wordmarks, primary card copy, and close controls.
- **Muted Blue Slate** (`#a7b1c3`): Body copy and inactive navigation text.
- **Technical Slate** (`#8995a9`): Small release-foot and muted label text.
- **Rule White** (`rgba(255,255,255,0.08)`): Dividers and low-emphasis borders.

**The Status Color Rule.** Emerald means live or verified. It is not used as a generic decorative accent.

## Typography

**Display Font:** Inter (with Segoe UI, system sans-serif, sans-serif fallback)
**Body Font:** Inter (with Segoe UI, system sans-serif, sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with SFMono-Regular, Consolas, monospace fallback)

The pairing uses Inter for confident, readable product copy and JetBrains Mono for interface instrumentation: location, status, sequence numbers, skill indices, and release metadata.

### Hierarchy
- **Display** (730 weight, 3.2rem to 5.8rem via clamp, 0.98 line-height, -0.065em): Hero statement only.
- **Headline** (700 weight, 2rem to 3.25rem via clamp, 1.05 line-height, -0.055em): Section and contact titles.
- **Title** (680 to 700 weight, 1.2rem to 1.45rem, tight tracking): Project and release-panel names.
- **Body** (400 weight, approximately 0.75rem to 1.08rem by context, 1.55 to 1.75 line-height): Factual project copy, descriptions, and matrix items.
- **Label** (500 to 600 weight, 0.54rem to 0.65rem, uppercase where used, 0.04em to 0.08em tracking): Status, section, category, and system labels.

**The Mono Metadata Rule.** JetBrains Mono is reserved for compact factual labels and system information. Long explanatory copy stays in Inter.

## Layout

The homepage uses a 76rem-wide centered container, with 3rem side gutters on desktop and progressively 2.5rem, 2rem, and 1.5rem gutters at narrower breakpoints. The first viewport is a two-column engineering composition: a 1.15fr hero copy column and a 0.85fr release panel, with the proof strip spanning both columns below.

Below the hero, sections use a consistent full-width rule rhythm, large vertical padding (approximately 4.5rem to 7rem), and left-aligned section headings paired with a concise summary or action. The project showcase uses a two-column grid: the first project spans both columns; subsequent cards occupy one column. The technical matrix becomes two columns below 900px and the project grid becomes one column below 700px. Credentials remain a two-column grid until the 430px layout, where the existing narrow refinements preserve dense text rather than switching to a separate mobile system.

The implementation has no decorative randomized composition. Information order and grid placement are explicit from the page and project data.

## Elevation & Depth

Depth is conveyed primarily through tonal surface separation, thin rule borders, and one large release-panel shadow. The system is otherwise flat: cards and panels do not use gradients or frequent shadows.

### Shadow Vocabulary
- **Release Panel** (`0 24px 70px rgba(0,0,0,0.24)`): Structural emphasis for the single production-release panel in the hero.

**The Flat-By-Default Rule.** Border and surface contrast define most containers. Shadows are reserved for the release panel and dialog-style overlays.

## Shapes

The form language is intentionally square and instrument-like. Panels, buttons, cards, filters, and dialogs use 0px corners. The only circular primitives are status dots and the emerald availability indicator. Borders are thin, low-opacity white rules, with cyan outlines used as active or interactive boundaries.

## Components

### Buttons
- **Shape:** Square (0px radius).
- **Primary:** Cyan fill, Console Black text, 2.9rem minimum height, 0.68rem vertical and 0.95rem horizontal padding.
- **Secondary / Ghost:** Transparent with a thin translucent white border; text remains Foreground White.
- **Hover / Focus:** Primary moves up 1px and brightens to Cyan Hover. Secondary borders cyan and text changes to cyan. All controls use a 2px cyan focus outline with 4px offset.

### Filter Pills
- **Style:** Square, transparent, with a translucent 1px border and Muted Blue Slate text.
- **Active:** Cyan 10% wash, cyan border, cyan text, and a muted cyan count.
- **Behavior:** Toggle with `aria-pressed`; project cards remain in semantic DOM order and the grid updates live.

### Cards / Containers
- **Corner Style:** Square (0px).
- **Background:** Panel Surface.
- **Border:** 1px low-opacity white rule; project cards brighten on hover and gain a cyan border.
- **Internal Padding:** 1rem in the card body, approximately 0.95rem in headers and footers.
- **Hover:** Card scales to 1.012 and the surface moves to Panel Hover.

### Navigation
- **Desktop:** Sticky, near-opaque header with a JetBrains Mono wordmark, emerald availability label, and cyan-capable text navigation.
- **Mobile:** The desktop links collapse at 700px into a square details/summary menu with a 13rem dropdown panel.
- **Header CV:** Square cyan-outlined utility action in a compact 2.25rem-height strip.

### Release Panel
- **Character:** A compact log-style aside with a muted terminal header, two release entries, store-status dots, and a footer.
- **Hierarchy:** Sequence/platform metadata leads, project name follows, stack line adds scope, and the emerald store state closes each entry.
- **Backdrop:** Panel Surface with a thin rule border and structural shadow.

### Architecture Dialog
- **Style:** 44rem maximum, 90vh maximum height, Panel-Black surface, cyan 28% outline, and backdrop at 82% black.
- **Content:** System title, description, and a numbered vertical flow only when implementation details are documented. Projects without supplied architecture show their summary and clearly state that the system design was not provided.
- **Behavior:** Native HTML dialog via `showModal()`, close button, Escape support, and backdrop-click close.

### Project Card
- **Character:** Instrumented case study card, not a marketing tile.
- **Topline:** Sequence and published-state label.
- **Body:** Category, title, title glyph, factual project overview, and only the known project-specific stack tags.
- **Footer:** Known external project links and a system-architecture or project-details dialog trigger.

## Do's and Don'ts

### Do:
- **Do** lead with shipped work, store listings, architecture, outcomes, credentials, and direct contact.
- **Do** use cyan for interaction and cyan-adjacent technical emphasis, with the accent remaining sparse.
- **Do** use emerald only for available, live, production, or published state.
- **Do** preserve the two-column hero on desktop and order proof, release panel, and project grid intentionally on mobile.
- **Do** keep factual project status and links grounded in `site/lib/projects.ts`.
- **Do** preserve semantic HTML, visible cyan focus, keyboard-operable dialogs and filters, and reduced-motion behavior.

### Don't:
- **Don't** replace the proof-led portfolio with a generic biography-first hero or decorative portrait.
- **Don't** introduce gradients, large-radius cards, soft marketing shadows, or random seed-based composition.
- **Don't** use green, red, orange, or other status colors for ordinary decorative purposes.
- **Don't** add proficiency bars or invented performance claims.
- **Don't** rename or restyle the existing section sequence or project-card composition without a documented surface redesign.
