# AWAS Website Theme Guide

Use this guide when adding or editing any AWAS page. The goal is to keep the existing visual language consistent across the UK and Dubai sections.

## Source of truth

- Shared styles and design tokens: `assets/css/styles.css`.
- Longer design-system reference: `design-system/awas/MASTER.md`.
- Reuse existing CSS custom properties and component classes. Check the stylesheet before inventing new tokens or adding page-specific styling.
- Keep page structure, navigation, footer, and forms consistent with the surrounding HTML pages.

## Visual direction

AWAS uses a calm, contemporary property-services look: Swiss-inspired simplicity with Material 3 tonal surfaces. Keep layouts clear, practical, spacious, and trustworthy. Use deep green as the main brand color and restrained bronze/gold as a secondary accent. Avoid decorative clutter, heavy beige/vintage styling, routine italic serif headings, neon chat effects, and strong shadows on every element.

## Color palette

Use CSS variables from `:root` rather than hard-coded colors wherever possible.

- Brand green: `--aw-green-800` (`#184237`); darker greens include `--aw-green-950` and `--aw-green-900`.
- Light green surface: `--aw-green-100` / `--aw-green-50`.
- Bronze and gold accents: `--aw-gold-800`, `--aw-gold-500`, `--aw-gold-300`; use sparingly.
- Text: `--aw-ink-950` for main text, `--aw-ink-700` for secondary text, `--aw-ink-500` for muted text.
- Background layers: white plus `--aw-surface-low`, `--aw-surface-mid`, and `--aw-surface-high`.
- Lines: `--aw-line-200` and `--aw-line-300`.
- Error states: use the `--aw-error-*` tokens and matching Material semantic roles.

For inverse/dark sections, use the existing inverse semantic colors and ensure text remains readable. Do not use gold for long body copy.

## Typography

- Headings use Plus Jakarta Sans through `--md-type-display`, generally 600–700 weight.
- Body copy and controls use Inter through `--md-type-body`.
- Keep heading hierarchy semantic (`h1`, then `h2`, then `h3`) and concise. The stylesheet defines responsive sizes and tight heading line-height.
- Body text should remain comfortable to read, with the existing 1.6 line-height. Use `eyebrow` and `lead` styles where they fit existing page patterns.
- Use tabular numerals (`.tabular`) for prices, percentages, and GBP/AED figures where alignment helps.

## Layout and spacing

- Use `.container` for the shared centered page width and responsive gutters.
- Use `.section` for standard vertical spacing and `.section-tight` for compact sections.
- Follow the 4px/8px spacing scale (`--s-*`) and existing responsive grid patterns.
- Alternate white, low, and mid tonal surfaces to group content. Reserve inverse/dark sections for clear emphasis such as a CTA or footer.
- Keep responsive behavior mobile-first. Preserve the shared navigation and mobile drawer patterns; avoid introducing a second navigation bar.

## Components

Prefer existing classes and patterns:

- Buttons: `.btn` with a deliberate variant such as `.btn-filled`, `.btn-tonal`, `.btn-outlined`, or `.btn-text`; group related actions with `.btn-group`.
- Cards/surfaces: inspect the relevant component styles and reuse their established radius, border, and elevation tokens. Avoid adding decorative shadows without need.
- Forms: use the shared field, `.field-row`, and `.form-surface` patterns. Keep labels visible, help/error text associated with fields, and preserve existing form behavior and confirmation copy.
- Navigation: retain the single `.app-bar`, dropdowns, and mobile drawer conventions.
- Focus: preserve visible keyboard focus using the global `:focus-visible` rule. Keep interactive controls easy to tap.

## Shape, elevation, and motion

- Use the existing corner radius tokens (`--r-xs` through `--r-xl`) consistently; reserve pill shapes for pill controls.
- Use `--elev-1` or `--elev-2` sparingly when separation needs elevation. Prefer tonal surfaces and borders first.
- Use the shared motion variables (`--ease-m3`, `--dur-fast`, `--dur-enter`, `--dur-exit`). Keep transitions subtle and honor `prefers-reduced-motion`.

## Imagery and icons

- Use existing AWAS assets from `assets/images/` and preserve their intended crop with `object-fit: cover` where appropriate.
- Choose clear, natural property or neighborhood photography with balanced lighting and room for readable text. Do not place long text directly over busy photography; use a readable surface or overlay pattern already present in the site.
- Prefer the existing AWAS mark and simple inline SVG icons. Keep icons consistent in stroke weight and do not use emoji as interface icons.
- Treat current editorial imagery as replaceable; use AWAS-cleared photography when supplied.

## Accessibility and content

- Maintain semantic HTML, descriptive links, keyboard access, visible focus, and sufficient contrast.
- Keep the skip link, reduced-motion support, and accessible names for icon-only controls.
- Do not change approved copy, headings, CTA labels, or form confirmation messages while making visual updates. Refer to `AGENTS.md` and the content brief for project-specific content context.
- Do not invent outstanding business/contact/compliance details listed in `AGENTS.md`.

## Adding a new page

1. Start from a nearby page with the same purpose and copy its shared header, navigation, footer, CSS links, and script setup.
2. Use existing tokens and components in `assets/css/styles.css`; only add a new shared pattern when the existing system cannot express the design cleanly.
3. Match section spacing, heading hierarchy, surface rhythm, button variants, and form styling to neighboring pages.
4. Check the page at narrow and wide viewport widths, and verify keyboard focus and reduced-motion behavior.
