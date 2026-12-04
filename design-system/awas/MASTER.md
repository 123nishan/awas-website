# AWAS Lettings and Property Management — Design System (MASTER)

Derived from `ui-ux-pro-max` (Real Estate/Property + B2B Service + Minimalism & Swiss Style + Material Design 3).

## Visual Direction
- **Style:** Minimalism & Swiss Style + Material Design 3 (M3) tonal surface hierarchy.
- **Anti-patterns removed:** Heavy vintage beige backgrounds, italic serif highlights on every heading, decorative `01/02/03` counters, dark glass captions over photography, double-stacked navbars, glowing neon chat FABs, and duplicate hero buttons + card grids.

## Color Tokens (3-Layer Architecture)
- **Primary (`--md-sys-color-primary`):** `#184237` (AWAS Deep Green) — On Primary `#FFFFFF` (11.5:1 WCAG AAA)
- **Primary Container:** `#D8ECE5` — On Primary Container `#0B241D` (12.1:1 WCAG AAA)
- **Secondary Accent:** `#8A621F` (restrained bronze/gold on light) / `#DFB56E` (on dark inverse surfaces)
- **Surfaces (M3 Tonal Stepping):**
  - Surface / Lowest: `#FFFFFF`
  - Surface Container Low: `#F6F8F7`
  - Surface Container: `#EDF2F0`
  - Surface Container High: `#E2EAE6`
- **Text & Lines:** On Surface `#111815`, On Surface Variant `#4A5751`, Outline `#6E7B75`, Outline Variant `#DCE3DF`
- **Error:** `#BA1A1A` / Container `#FFDAD6`

## Typography
- **Heading & UI Display:** `Plus Jakarta Sans` (600–700, tight display tracking `-0.03em`)
- **Body & Controls:** `Inter` (400–600, `16px` minimum body, `tabular-nums` for GBP £ / AED figures)

## Material 3 Layout & Motion
- **Grid:** 4px/8px spacing increments, max container `1240px`, adaptive breakpoints `<600px`, `600px`, `900px`, `1200px`.
- **Touch Targets:** Minimum `48×48px` (`min-height: 48px`) with `≥8px` gaps.
- **Motion:** M3 emphasized easing `cubic-bezier(0.2, 0, 0, 1)`, exits faster than enters (`180ms` vs `260ms`), full `prefers-reduced-motion` support.
