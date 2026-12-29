# Animation System

## Library

Motion for React (`motion/react`) is the primary animation library. CSS remains responsible for simple hover and reduced-motion fallbacks.

## Principles

- Animate opacity and transform only for normal interface motion.
- Keep hero motion under 700ms and stagger children only when it improves hierarchy.
- Keep scroll reveals close to the viewport and avoid parallax on mobile.
- Disable decorative movement when `prefers-reduced-motion` is active.
- Avoid continuous large blur animations and scroll listeners.

## Reusable patterns

- `reveal`: fade up by 16-24px
- `fade`: opacity only
- `stagger`: 60-90ms child delay
- `cardHover`: translate by -4px and deepen border/shadow
- `press`: scale down to 0.98

## Required interactions

- Hero headline, copy and calls-to-action use a staggered entrance.
- Medicine and trust cards use subtle scroll reveals.
- Header uses backdrop blur and active/hover underlines.
- Search and form fields use focus rings.
- Mobile navigation uses a short slide/fade transition.
- Loading states use short skeleton pulses, which are disabled for reduced motion.

## Performance constraints

- No WebGL.
- No large continuous particles.
- No unbounded scroll-event listeners.
- Use Motion's viewport reveal and native CSS where it is sufficient.
