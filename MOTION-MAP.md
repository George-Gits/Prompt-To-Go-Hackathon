# Motion Map — 88 Windows & Doors

The former food/egg animation language has been removed. Motion is now treated as an architectural detail: measured, restrained, and built around frame geometry, glass planes and precise transitions.

| Element | Motion | Trigger / fallback |
|---|---|---|
| Intro screen | Dark field, outlined window frame draws in, logo breathes, progress bar fills, panel wipes upward | First visit per tab; CSS animation; reduced-motion skips it |
| Hero | Background photo slowly drifts; headline enters in staggered lines; geometric frame accent stays anchored | Page load; GSAP where available, CSS fallback |
| Section reveals | Text and content panels rise/fade into view | IntersectionObserver, CSS fallback |
| Architectural imagery | Subtle vertical parallax on selected images | GSAP ScrollTrigger, static image fallback |
| Service cards | Image zooms slightly on hover and when revealed; circular arrow shifts | Hover/scroll, CSS + optional GSAP |
| Desktop navigation | Compact five-star sample badge pulses beside the primary nav | Always visible at desktop widths; CSS keyframes |
| Mobile navigation | Full-screen panel slides in; links stagger from left | Menu button, CSS transitions |
| Menu review ticker | Five sample stars pop in sequentially; a continuous feedback-preview ticker moves horizontally like the supplied video’s logo strip | Menu opens; CSS keyframes; reduced-motion preference disables animation |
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

The review ticker adapts the horizontal marquee movement in the user-supplied 12-second video. The unrelated logos in that clip are not reused. The five-star animation is explicitly marked DEMO ONLY / SAMPLE; it is a visual placeholder, not evidence of a real customer rating or testimonial. Replace it with verified customer feedback before publishing.

These are original animations created for the 88 Windows & Doors concept. They are not extracted from the 88 Windows & Doors reference website. The website source and original motion assets were not publicly readable in the inspection environment.


## Added interaction — garage door stop-frame opening

The Garage Doors page now includes an interactive sectional overhead-door demonstration. It begins automatically when the demo scrolls into view, then pauses briefly at each authored stop frame so the movement reads as a sequence rather than one continuous blur. The six labeled stages are closed, lift, bend, rise, fold and open. Each successive panel moves upward, pitches into the overhead track, and slides back to leave the opening clear. Visitors can play/replay the sequence, reset it, or jump directly to any stop frame. The motion is built from native HTML/CSS transforms and a small JavaScript timeline; no external animation library is required.

## Expanded scroll-view reveals

Previously authored `.reveal` blocks continue to fade and rise into view. A second pass now applies the same reveal treatment to standalone page headings, paragraphs, article/figure blocks, images, links, buttons and footer groups that are not already inside a reveal container. Sibling items receive a short stagger. Each element is revealed once as it enters view, using `IntersectionObserver`; browsers without that API show the content normally. `prefers-reduced-motion` bypasses reveal movement and the automatic garage sequence.


## Loading screen reliability fix

- Static preloader markup is present in each current page HTML before the deferred application script, preventing an initial empty viewport while JavaScript starts.
- The logo is inverted to white on the charcoal background for visible contrast.
- The loader is no longer skipped using `sessionStorage`; it appears on each full page navigation.
- It remains visible for at least 1.75 seconds (0.85 seconds with reduced motion), waits briefly for the hero image and fonts, and times out safely if an external asset is blocked.
- A seven-second startup fallback explains how to launch the site through a local HTTP server if the application script never initializes.
## FocusLens — interactive WebGL2 magnifier

**Locations:** Homepage feature section and the Inspiration page's three-detail gallery.

**Interaction:** Move the pointer/finger over an image to bring up the magnifying glass. The shader magnifies the selected image region and adds a subtle refractive bend, chromatic separation around the rim and a glass highlight. Click/tap pins or releases the point; arrow keys reposition it, Shift+Arrow moves farther, and Escape releases it. The glass follows the pointer with a slight easing trail.

**Rendering:** The local SVG artwork is uploaded to a WebGL2 texture using the supplied React Bits fragment shader. When WebGL2 is missing, the browser cannot upload the texture, or the context is lost, the component falls back to a CSS background magnifier. The active renderer is exposed in `data-renderer` as `webgl2` or `css-fallback`.

**Implementation detail:** The project is not a React application, so the component has been ported into `focus-lens.js` and `FocusLens.css` without adding React or a build step.


## Latest update: React Bits-inspired Heatwave and ScrollExpand

- **Heatwave background:** `heatwave.js` mounts a transparent WebGL2 canvas behind the page experience on all main routes. Palette: `#eab308`, `#000000`, `#94a3b8`, `#d6f2ef`, `#94a3b8`. Source is bottom; tilt 8°, spacing 1, spread 1, heat 1, speed 1, fill 0.6. Pointer movement warps and brightens nearby arcs; a background click sends a brief outward pulse. The canvas is `pointer-events:none` so it never blocks links or controls. If WebGL2 cannot initialize, `Heatwave.css` supplies a CSS gradient fallback.
- **ScrollExpand home hero:** the original static hero was replaced by a scroll-driven sticky stage. It begins as a rounded 62% × 62% photo frame, zoomed slightly, then expands to full viewport width/height over 1.2 viewport-heights and holds before releasing. The headline fades as the full-bleed installer photo takes over; the company message and gold CTA fade in.
- **Photo source:** the exact Crescent Glass installer image URL supplied by the user is used in the homepage ScrollExpand media element. It is externally hosted, not bundled locally.
- **Gold accent:** a restrained warm gold is applied to primary CTAs, the navigation quote button, five-star display, scroll progress, selected garage-door controls, text-link arrows and FocusLens detail badges.
- **Accessibility and fallback:** both effects respect `prefers-reduced-motion`; the Heatwave canvas has a CSS fallback if WebGL2 initialization fails. The site-wide canvas has no pointer events and therefore does not intercept website interaction.
