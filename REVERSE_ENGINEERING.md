# 88 Windows & Doors — Rebrand and reconstruction notes

## Brief
Rebrand the earlier expanded front-end into a website concept for 88 Windows & Doors. Use the reference website only to identify the company name, brand and business category. Do not reuse its page design or visual system. The user requested a premium black/grey direction and compatibility with both phone and PC.

## What changed
- Removed all original food/product copy, imagery, recipe content and nutritional sections.
- Replaced all visible branding with 88 Windows & Doors.
- Replaced the warm yellow/ivory palette with graphite, black, white, silver and mist grey.
- Reworked the content into home, about, services, windows, entry doors, garage doors, inspiration, installation, repair and contact pages.
- Added phone-first responsive navigation and single-column mobile behavior.
- Retained the idea of cinematic intro, reveals and scroll motion, but created a new architectural motion system rather than copying source assets.
- Preserved old URLs as redirects so outdated links do not land on egg content.

## Website routes
- `/` — home
- `/about.html` — about
- `/services.html` — service directory
- `/windows.html` — window styles
- `/doors.html` — entry doors
- `/garage-doors.html` — garage doors
- `/projects.html` — architectural inspiration
- `/installation.html` — installation overview
- `/repairs.html` — repair overview
- `/contact.html` — contact and enquiry draft builder

## Brand identity and logo
The public URL `https://88windowsanddoors.ca/` returned no readable source content in the browser inspection. The exact official logo file and original brand typography could not be independently verified. `88-windows-doors-logo.svg` is an editable typographic lockup reading “88 WINDOWS & DOORS”, made specifically for this preview. It is a substitute brand lockup, not a claim to be the company's exact logo. Replace it with the official company logo file when supplied.

## Visual direction
The site uses an independent monochrome architectural visual language: black and graphite hero panels, cool grey surfaces, fine divider lines, oversize editorial type, high-contrast architectural photography and minimal UI. It does not reproduce the source website's layout, component design, colour system or animations.

## Publicly surfaced company information
- Search metadata for the linked site identifies the brand as “88 Window & Doors” and describes its category as windows, entry doors and garage doors in the GTA.
- A business directory result lists the phone number +1 647-828-8298 and 20 West Pearce Street, Richmond Hill, ON L4B 1E3.
- The contact page includes those directory-listed details but clearly advises confirming before visiting. Verify them directly with the company before production deployment.

## Image usage
The hero and detail images are third-party illustrative reference imagery. They are not claimed to be real 88 customer installations or company-owned photos. They are currently loaded from public image URLs, which requires an internet connection and may be subject to publisher hotlinking restrictions. Replace them with 88-owned or properly licensed photography before launch.

## Functionality and production readiness
- Primary nav, mobile nav and page links work.
- FAQ accordions use native details elements.
- The quote form validates the fields and displays a copyable enquiry draft, but has no backend and does not transmit data.
- Direct phone links use the publicly listed telephone number.
- Native CSS, IntersectionObserver and requestAnimationFrame power the entrance, reveal and parallax effects without an animation-library dependency.
- Reduced-motion preferences are supported.

Before going live, confirm the company logo, exact wording/service area, approved images, phone/address, contact email and form destination with 88 Windows & Doors.


## December 20, 2026 — interaction expansion

Added a scroll-triggered reveal pass for standalone content elements and a new interactive garage-door section. The garage animation uses six discrete frame states to illustrate the sectional panels lifting, bending into the overhead path and sliding into the open position. All controls work locally in the front end; the diagram is an illustrative motion concept and does not control a physical garage-door opener.
