# AWAS Website Project Notes

## Source content and verification baseline

- `AWAS_Website_Content_for_Nishan.docx` is the content brief for the site.
- The owner has reported that the brief was checked against the 14 built HTML pages: all 12 editorial routes and the two compliance pages are covered. Treat this as the latest reported audit, not a substitute for checking the current files when making content changes.
- Preserve the brief's wording, headings, calls to action, and confirmation messages when editing page content. Shared form behavior and messages are in `assets/js/app.js`.

## Outstanding launch details

These were reported as awaiting confirmation from the AWAS team; do not invent or present them as confirmed:

- Monitored inbox and live form submission endpoint.
- Dubai WhatsApp number and monitored urgent resident phone hours.
- Company registration details, VAT position, complete GDPR/UAE privacy wording, Redress Scheme and CMP details, and official LinkedIn URL.
- AWAS-cleared property/team photography to replace generated editorial images.

## Reported minor content/build differences

- `fees.html` and `privacy.html` were reported to omit the Locations dropdown.
- The homepage quick tenant form omits household size; the full accommodation form includes it.
- The agencies form captures property type in Notes rather than a dedicated dropdown.
- The Nepalese community sentence is in the homepage enquiry introduction, not its hero paragraph.

Check the current implementation before changing these items; the list reflects the prior audit and may become stale.

## Design consistency

- Follow 	heme.md when creating or changing page styling. The shared tokens and components in ssets/css/styles.css are the implementation source of truth; design-system/awas/MASTER.md is the broader reference.

