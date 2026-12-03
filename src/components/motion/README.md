# Motion Primitives (`src/components/motion`)

Reusable, RTL-aware, reduced-motion-safe animation and interactive surface primitives built for Phase 6 (Direction B — Navy + Cyan).

All components are `"use client"` and importable from `@/components/motion`.

## Core Guarantees

1. **SSR / No-JS visibility**: `Reveal` and `Stagger` render fully visible in SSR HTML (`initial={false}`). Only elements strictly below the viewport after hydration hide offscreen and reveal on intersection. Above-the-fold hero entrances can use the CSS `.motion-enter` class (which only animates inside `@media (prefers-reduced-motion: no-preference)`).
2. **Reduced motion**: Every component respects `prefers-reduced-motion: reduce` (renders static, no timers, no transforms). `MotionProvider` also wraps `<MotionConfig reducedMotion="user">` at the locale layout level.
3. **RTL awareness**: Horizontal offsets (`x`) automatically flip sign when `document.documentElement.dir === "rtl"`. `Marquee` and `ScrollProgress` follow the active document direction automatically.
4. **Tokens only**: No hard-coded hex colors. Every visual glow/gradient pulls from CSS custom properties in `src/app/globals.css`, tuned for both light and dark modes.

---

## Primitives API

### `<Reveal>`

Fade + subtle vertical/horizontal rise + gentle blur-out when entering the viewport.

```tsx
import { Reveal } from "@/components/motion";

<Reveal as="section" y={18} delay={0.08}>
  <h2>Section heading</h2>
</Reveal>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `as` | `"div" \| "section" \| "article" \| "header" \| "footer" \| "aside" \| "li" \| "span" \| "p"` | `"div"` | Semantic tag |
| `y` | `number` | `16` | Entrance vertical offset (px) |
| `x` | `number` | `0` | Entrance horizontal offset (px), auto-flipped in RTL |
| `delay` | `number` | `0` | Delay in seconds |
| `duration` | `number` | `0.56` | Duration in seconds (`EASE_OUT_EXPO`) |
| `blur` | `boolean` | `true` | Subtle `4px` blur-out on entrance |
| `once` | `boolean` | `true` | Trigger only once |
| `amount` | `number` | `0.12` | Viewport intersection threshold (`0..1`) |
| `className` | `string` | — | Optional classes |

---

### `<Stagger>` and `<StaggerItem>`

Coordinated staggered entrance for grids, lists, and stacked cards (default `75ms` between items).

```tsx
import { Stagger, StaggerItem } from "@/components/motion";

<Stagger as="ol" stagger={0.075} className="grid gap-5 sm:grid-cols-2">
  {items.map((item) => (
    <StaggerItem key={item.id} as="li" y={14}>
      {/* card */}
    </StaggerItem>
  ))}
</Stagger>
```

**`Stagger` props**: `as` (`"div" | "ul" | "ol" | "section" | "nav"`), `stagger` (`0.075`), `delay` (`0`), `once` (`true`), `amount` (`0.1`), `immediate` (`false` — set `true` only for client-opened overlays like drawers/sheets), `className`.

**`StaggerItem` props**: `as` (`"div" | "li" | "article" | "span"`), `y` (`14`), `x` (`0`, RTL-flipped), `duration` (`0.5`), `blur` (`true`), `className`.

---

### `<SpotlightCard>`

Card container extending `.surface-card` with a cursor-following radial glow on both the surface and hairline border (desktop fine-pointer only; static on touch and reduced motion).

```tsx
import { SpotlightCard } from "@/components/motion";

<SpotlightCard as="article" className="p-6">
  <div className="relative z-10">...</div>
</SpotlightCard>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `as` | `"div" \| "article" \| "li" \| "section"` | `"div"` | Semantic tag |
| `disabled` | `boolean` | `false` | Disables pointer tracking |
| `className` | `string` | — | Merged with `surface-card spotlight-card overflow-hidden` |

---

### `<Magnetic>`

Subtle magnetic cursor pull (plus optional micro 3D tilt) for primary CTA buttons. Active only on desktop fine pointers and disabled under reduced motion.

```tsx
import { Magnetic } from "@/components/motion";

<Magnetic strength={0.2} maxOffset={6}>
  <Link href="..." className={buttonVariants({ variant: "default" })}>
    Start a project
  </Link>
</Magnetic>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `strength` | `number` | `0.2` | Pointer attraction multiplier |
| `maxOffset` | `number` | `7` | Clamp distance in px |
| `tilt` | `number` | `0` | Optional max 3D tilt in degrees |
| `disabled` | `boolean` | `false` | Disables effect |
| `className` | `string` | — | Applied to wrapper (`inline-flex max-w-full`) |

---

### `<Marquee>`

Infinite GPU-composited ticker with masked edges, pause on hover/focus, RTL direction awareness, `aria-hidden` duplicated track, and static wrapping under reduced motion.

```tsx
import { Marquee } from "@/components/motion";

<Marquee duration={32} gap={12} ariaLabel="Technologies">
  {tech.map((name) => (
    <span key={name} dir="ltr" className="...">{name}</span>
  ))}
</Marquee>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `duration` | `number` | `34` | Full cycle duration in seconds |
| `gap` | `number` | `12` | Gap between items in px |
| `pauseOnHover` | `boolean` | `true` | Pause on `:hover` / `:focus-within` |
| `direction` | `"auto" \| "ltr" \| "rtl"` | `"auto"` | `"auto"` follows document `dir` |
| `reverse` | `boolean` | `false` | Reverse travel direction |
| `ariaLabel` | `string` | — | Optional accessible region label |
| `className` / `trackClassName` | `string` | — | Optional styling |

---

### `<TextRotate>`

Zero-CLS word/phrase cycler with smooth slide + blur transition. Keeps `aria-live="off"`, reserves max dimensions across all words, and renders static `words[0]` under reduced motion.

```tsx
import { TextRotate } from "@/components/motion";

<TextRotate
  words={["Custom web systems", "WhatsApp automation", "Practical AI tools"]}
  className="text-gradient"
  srText=""
/>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `words` | `readonly string[]` | required | Phrases to cycle |
| `interval` | `number` | `3200` | Switch interval (ms) |
| `className` | `string` | — | Applied to visual word span |
| `containerClassName` | `string` | — | Applied to grid container |
| `srText` | `string` | `words.join(" · ")` | Pass `""` when parent already renders full `sr-only` heading |

---

### `<ScrollProgress>` & `<MotionProvider>`

- `<ScrollProgress />` — Hairline gradient scroll indicator at top of viewport (mounted in `src/app/[locale]/layout.tsx`).
- `<MotionProvider>` — Global `<MotionConfig reducedMotion="user">` wrapper (mounted in `src/app/[locale]/layout.tsx`).

---

## Companion CSS Utilities (`src/app/globals.css`)

- `.aurora-surface` + `.aurora-layer` + `.aurora-orb` (`.aurora-orb-primary`, `.aurora-orb-secondary`, `.aurora-orb-tertiary`) — Animated atmospheric glow orbs over engineering dot grid.
- `.grain-layer` / `.grain-overlay` — Subtle inline-SVG noise grain layer tuned per theme.
- `.text-gradient` — Primary → secondary accent gradient text (RTL-aware angle, WCAG AA contrast in both themes).
- `.btn-primary-surface` / `.btn-shine` — Specular gradient surface and hover shine sweep (already applied to `buttonVariants({ variant: "default" })`).
- `.motion-enter` — Above-the-fold CSS entrance keyframe (`--enter-delay`, `--enter-y`, `--enter-duration`) that never hides SSR HTML and disables itself under reduced motion.
- Easing tokens: `--ease-out-expo`, `--ease-out-quint`, `--ease-in-out-smooth`, `--ease-spring`.
