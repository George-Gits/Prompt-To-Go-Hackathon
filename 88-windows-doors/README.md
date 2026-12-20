# 88 Windows & Doors — responsive website concept

A full rebrand of the earlier website reconstruction. All original food and product content has been removed. The new concept uses an independent charcoal, black, silver and mist-grey visual system. It is designed for desktop, tablet and mobile/phone layouts.

## Run locally

Requires Python 3. From this directory:

```bash
python -m http.server 4173
```

Open `http://localhost:4173/`.

## Main pages

- `/` — home
- `/about.html` — about 88
- `/services.html` — service overview
- `/windows.html` — window styles and considerations
- `/doors.html` — entry doors
- `/garage-doors.html` — garage doors
- `/projects.html` — illustrative architectural inspiration
- `/installation.html` — installation planning
- `/repairs.html` — repair and service overview
- `/contact.html` — contact information and project enquiry builder

Legacy routes redirect to the corresponding new pages to prevent broken bookmarks.

## Brand/logo note

The supplied public 88 Windows & Doors website responds without readable page source in the inspection environment, and an original downloadable logo file could not be verified. `88-windows-doors-logo.svg` is therefore a clean, text-first SVG brand lockup using the company name, not a claim to be the exact original corporate logo. Replace this file with the official SVG/PNG as soon as the company provides it; all site logo placements reference this one file.

## Design direction

The new design is an independent direction: monochrome editorial styling, large architectural typography, restrained silver-grey details, dark hero imagery, strong photo panels, minimal UI and a bespoke mobile navigation. It does not copy the reference company's website layout or visual styling. The previous motion concept was reinterpreted for architecture with a window-frame preloader, reveals, image drift/parallax, scroll progress, animated service cards, mobile navigation choreography and a moving service ticker.

## Images and image accuracy

The photographs are external reference/stock imagery used as illustrative placeholders for the design concept. They are **not** represented as photographs of 88 installations or customers. For production use, replace them with 88's approved product photography and completed-project photos. The project loads images from their publishers' public image URLs, so an internet connection is needed and external hotlinking may change.

## Contact functionality

The public listing has a phone number and Richmond Hill address. The contact page uses the phone number as a direct `tel:` link. The form validates and formats a local enquiry draft that can be copied, but it does not submit to a server because a verified company email address or form endpoint was not available in the site inspection. Connect the form to the company's approved email/backend before publishing.

## Animation and accessibility

- Branded loading screen with drawn window-frame outline and progress bar
- Hero copy reveal and slow background-image drift
- Scroll-triggered content reveals
- Image parallax and service-card image movement
- Animated mobile menu and staggered links
- Animated service ticker
- Scroll progress indicator and back-to-top control
- FAQ accordions
- Reduced-motion preference support

All motion runs with native CSS and JavaScript, including IntersectionObserver and requestAnimationFrame. No animation library is required. Animations are disabled or reduced when the visitor has `prefers-reduced-motion` enabled.

## Verification caveats

This is a working responsive front-end concept, not an official site export or a claim of exact brand reproduction. The official logo, approved service copy, actual install gallery, current service-area boundaries, current contact email, and production quote-form endpoint need confirmation from 88 Windows & Doors before public deployment.
