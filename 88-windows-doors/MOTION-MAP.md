# Motion Map — 88 Windows & Doors

The former food/egg animation language has been removed. Motion is now treated as an architectural detail: measured, restrained, and built around frame geometry, glass planes and precise transitions.

| Element | Motion | Trigger / fallback |
|---|---|---|
| Intro screen | Dark field, outlined window frame draws in, logo breathes, progress bar fills, panel wipes upward | First visit per tab; CSS animation; reduced-motion skips it |
| Hero | Background photo slowly drifts; headline enters in staggered lines; geometric frame accent stays anchored | Page load; GSAP where available, CSS fallback |
| Section reveals | Text and content panels rise/fade into view | IntersectionObserver, CSS fallback |
| Architectural imagery | Subtle vertical parallax on selected images | GSAP ScrollTrigger, static image fallback |
| Service cards | Image zooms slightly on hover and when revealed; circular arrow shifts | Hover/scroll, CSS + optional GSAP |
| Mobile navigation | Full-screen panel slides in; links stagger from left | Menu button, CSS + optional GSAP |
| Service strip | Monochrome category labels travel continuously across the viewport | Infinite CSS marquee |
| FAQ | Native disclosure opens/closes; plus sign rotates | Click/tap; browser-native details element |
| Scroll progress | Thin top line fills in relation to page scroll | Scroll event + requestAnimationFrame |
| Back to top | Button fades/slides into view after scrolling | Scroll position |

## Responsive behavior

- Desktop: wide split layouts, multi-column service cards, parallax and expansive hero photography.
- Tablet: service cards and editorial panels reflow into two columns.
- Phone: single-column layouts, full-screen navigation, touch-friendly controls, shorter hero typography, and no dependence on hover.

## Accessibility

`prefers-reduced-motion: reduce` disables or shortens movement. Navigation has accessible labels and `aria-expanded`; mobile menu can be closed with Escape; the FAQ uses native `<details>`; form labels are explicit.

## Important distinction

These are original animations created for the 88 Windows & Doors concept. They are not extracted from the 88 Windows & Doors reference website. The website source and original motion assets were not publicly readable in the inspection environment.
