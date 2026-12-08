# Motion and materials cookbook

Copy-paste recipes for the house signature: polished motion, light that answers the user, and materials that feel real. Web and SwiftUI side by side. Read `house.md` first; where this file and house.md disagree, house.md wins.

Verified 2026-10-24. The web code typechecks under TypeScript 5.9 `strict` + `noUncheckedIndexedAccess` against React 18.3 types and framer-motion 12.38. The SwiftUI code typechecks under Swift 6 with an iOS 17.0 deployment target (iOS 26.5 SDK). The Metal file has not been compiled locally (the Metal toolchain is not installed on this Mac), so build it once in Xcode before relying on it. CSS was checked by eye in Chrome. Snippets that use packages we do not have installed (Sonner, Vaul, next-view-transitions, NumberFlow, `shaders`) follow each package's published docs and are marked "not compiled here".

**Swift snippets** assume `import SwiftUI`; the chart also needs `import Charts`, the tilt model `CoreMotion`, the copy button `UIKit`.

**Imports.** Use the import path supported by your installed Motion version. The examples use `motion/react`; older projects may use `framer-motion`.

**Where files go (web).** `src/lib/motion.ts`, `src/lib/use-reflexive-light.ts`, `src/lib/loading.ts`, `src/components/*.tsx`, and the CSS blocks into `src/app/globals.css` in the order shown, with the reduced-motion block last.

**Contents**
0. Motion budget, easing, and the slop list
1. Reflexive glow and the premium card
2. Spring presets
3. Rolling numbers
4. Chart scrubbing with haptic ticks
5. Press states
6. Page and shared-element transitions
7. Skeletons and optimistic UI
8. Ambient backgrounds
9. Glass and translucency
10. Toasts, sheets, and micro-interactions

---

## 0. Motion budget

Motion explains a change of state. If nothing changed, nothing moves. Content is visible on first paint.

### Counts per view

| Thing | Max |
|---|---|
| Reactive light surfaces (glow, tilt sheen) | 1 |
| Continuous loops running at once (shimmer, ambient shader, spinner) | 1 |
| Elements animating in response to a single input | 3 |
| Hero motion moments per page (shared-element morph, number roll on the hero) | 1 |
| Staggered items | 6, at 25 to 40 ms apart, so the whole stagger ends within 200 ms |
| Blurred (backdrop-filter or glass) surfaces visible at once | 2 on web, system-managed on iOS |
| Haptics per user action | 1, except scrub ticks, which are rate-limited |

### Durations

| Kind | Duration | Curve |
|---|---|---|
| Micro: press, hover, toggle, icon swap | 100 to 160 ms | ease-out or `press`/`snappy` spring |
| Small UI: tooltip, menu, popover, toast, digit roll | 150 to 250 ms | ease-out or `snappy` spring |
| Medium: modal, card expand, in-page morph | 250 to 400 ms | `smooth` spring or ease-in-out |
| Full-screen travel: sheet, drawer, page slide | 300 to 500 ms | drawer curve or `smooth` spring |
| Loops: shimmer sweep | 1.4 to 1.8 s | linear |
| Loops: ambient drift | 12 s or longer per cycle | ease-in-out |

- Nothing a user waits on in place may exceed 400 ms. Only full-screen travel gets up to 500 ms, because the distance is large.
- Exits run at about 75% of the enter duration. Leaving should never hold the user up.
- Springs are judged by perceived duration (when they look done), not settle time. The `snappy` spring looks done at about 180 ms and settles fully by 420 ms; that tail is fine because springs are interruptible.
- Movement distances: enter from 4 to 12 px away, never from off-screen for small things. Scale enters from 0.95 to 0.98, never from 0.
- Tooltips: 400 to 600 ms delay before the first one, then instant (no animation) while the user moves between triggers.
- Keyboard-triggered actions (command menu, shortcuts) do not animate. They happen hundreds of times a day.

### Easing (exact)

| Token | cubic-bezier | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Default. Anything entering or reacting to input. |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Something already on screen moving from A to B. |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Sheets, drawers, page slides. The iOS sheet feel. |
| `--ease-in` | `cubic-bezier(0.5, 0, 0.75, 0)` | Only for something leaving the screen for good. Never for entrances. |
| `linear` | `linear` | Only for loops: shimmer, spinners, progress. |

### Performance rules

- Animate `transform` and `opacity` only. Color, `filter`, and gradients repaint; keep them on small areas or change them rarely.
- Never `transition: all`. Name the properties.
- No layout properties (`width`, `height`, `top`, `left`) in animations. Use Motion's `layout` prop when size must change; it animates a transform.
- Read layout once per frame, then write. The light hook below shows the pattern.
- `will-change` only on elements that animate continuously, and remove it when they stop.
- Pause loops when off-screen or when the tab is hidden. CSS animations and `requestAnimationFrame` already throttle in background tabs; canvases need `IntersectionObserver` (the `shaders` library does this for you).
- Test on a 4-year-old Android in Chrome with 4x CPU throttle. If it drops frames there, it is not done.

### Reduced motion policy

Reduced motion keeps the meaning and removes the movement:
- Movement (slide, scale, parallax, tilt) becomes a 150 to 200 ms opacity fade, or an instant change.
- Reactive light turns off entirely.
- Loops stop: skeletons go static, ambient shaders render a still frame.
- Haptics stay. They are not motion.

Web, once at the root:

```tsx
// src/app/providers.tsx
"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { spring } from "@/lib/motion";

export function Providers({ children }: { children: ReactNode }) {
  // "user": Motion drops transform and layout animation when the OS asks, keeps opacity.
  return <MotionConfig reducedMotion="user" transition={spring.snappy}>{children}</MotionConfig>;
}
```

CSS, last in `globals.css` so it wins:

```css
/* ===== reduced motion and transparency: one place, last in the file ===== */
@media (prefers-reduced-motion: reduce) {
  .light-card::before, .light-card::after, .premium-card__spec { display: none; }
  .light-card, .premium-card { animation: none; transform: none; }
  .pressable:active { transform: none; opacity: 0.7; }
  .scrub__dot { animation: none; }
  .scrub__svg path { transition: none; }
  .skeleton { animation: none; }
  .reveal { animation-name: reveal-fade; }
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) {
    animation-duration: 0s !important;
  }
}
@keyframes reveal-fade { from { opacity: 0; } }
@media (prefers-reduced-transparency: reduce) {
  .glass { background: rgb(22 22 26 / 0.96); -webkit-backdrop-filter: none; backdrop-filter: none; }
  .grain { display: none; }
}
```

SwiftUI: read `@Environment(\.accessibilityReduceMotion)` and route every animation through `Motion.resolve(_:reduceMotion:)` (section 2). Use `.rise(reduceMotion:)` for insert/remove transitions.

### Touch policy

- Hover effects only where a real pointer exists. Tailwind 3.4: set `future: { hoverOnlyWhenSupported: true }` (section 5). Tailwind 4 does this by default.
- Every interactive target is at least 44 by 44 px, even when the visible shape is smaller.
- Touch feedback lives on press, not hover: scale, haptic, or both.
- Reactive light on touch web is a static highlight (top-left light source), unless the user opts into tilt on the one hero surface.

### Motion that reads as AI slop

Each of these is a tell. Remove on sight.

1. Fade-up-on-scroll on every section (`whileInView={{ opacity: 1, y: 0 }}` everywhere).
2. Aurora blobs, floating orbs, or a colored glow behind everything.
3. Purple-to-blue gradients by default, gradient text, glow plus glass plus gradient together.
4. Bounce on chrome: nav, tabs, menus, buttons, sheets. Bounce above 0.15 anywhere except one celebratory moment.
5. Anything scaling up from 0, or flying in from off-screen.
6. UI animations longer than 400 ms. "Smooth" is not the same as slow.
7. Infinite pulsing CTAs, glowing "Live" or "New" badges, breathing borders.
8. Count-up numbers on load (0 to 10,000+ users). Numbers roll only when a real value changes.
9. Typewriter headlines and word-by-word reveals of whole paragraphs.
10. Cursor followers, custom cursors, magnetic buttons, spotlight that follows the mouse across the whole page.
11. 3D tilt on every card, or tilt beyond 3 degrees.
12. Shimmer on things that are not loading (shiny buttons, shiny text).
13. Confetti, especially on money or risk.
14. Glow colors that do not mean anything. Light is white or the material's own hue; color is reserved for state (gain, loss, error).
15. Animated film grain, scanlines, or noise that crawls.
16. Glass on glass, or glass on content cards.
17. Spinners for operations under 300 ms, and skeletons that flash for 80 ms.
18. Parallax and scroll-jacking.
19. `ease-in` entrances, `transition: all`, and animations with no reduced-motion path.
20. Staggers that make the user wait before they can read.

---

## 1. Reflexive glow and the premium card

**What.** A highlight that behaves like real light: it follows the pointer on desktop, follows device tilt on a phone, and catches the 1 px rim of the surface first. The premium card adds a metal base, a faint iridescent foil that strengthens at grazing angles, a specular spot, and fine grain. Think Apple Card titanium or a metal brokerage card, not a hologram sticker.

**Use when.** One hero surface per screen: the product's material (a media app ready card or a data app hero number card), a membership or plan card, the primary action.

**Don't.** On grids of cards, on body content, on more than one surface per view, or anywhere the light carries no meaning. Never a colored glow; light is white or the material's own hue.

**How it degrades.**

| Situation | `data-light` | Behavior |
|---|---|---|
| Mouse or trackpad | `pointer` | Follows the pointer with a lerp (0.15 per frame). Fades in on move, out over 200 ms on leave. |
| Phone, user tapped "tilt" | `tilt` | Follows device orientation, relative to how the phone is held, ±15 degrees for full travel. |
| Phone, default | `static` | Fixed top-left highlight. No sensors, no prompt. |
| Phone, opted in to drift | `ambient` | Slow 18 s drift. Allowed only on the one hero material, and house.md prefers `static`. |
| Reduce Motion | `off` | No light, no tilt. The surface stays. |
| No gyroscope after 1 s | falls back | Switches to the touch fallback. |

### Web: the hook

The hook writes CSS variables and never re-renders React. One layout read per frame, then writes. The loop stops itself when the light settles.

```ts
// src/lib/use-reflexive-light.ts
"use client";
import { useEffect, type RefObject } from "react";

/** pointer: desktop. tilt: phone, after permission. static: touch default. ambient: opt-in drift. off: Reduce Motion. */
export type LightMode = "pointer" | "tilt" | "static" | "ambient" | "off";

type IOSOrientationEvent = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

const clamp = (v: number, lo = -1, hi = 1) => Math.min(hi, Math.max(lo, v));

/** True on iOS Safari, where tilt needs a tap before it can be read. */
export const tiltNeedsPermission = (): boolean =>
  typeof DeviceOrientationEvent !== "undefined" &&
  typeof (DeviceOrientationEvent as IOSOrientationEvent).requestPermission === "function";

/** Call only inside a tap handler. iOS shows a system prompt; elsewhere this resolves at once. */
export async function requestTiltPermission(): Promise<boolean> {
  if (typeof DeviceOrientationEvent === "undefined") return false;
  const DOE = DeviceOrientationEvent as IOSOrientationEvent;
  if (typeof DOE.requestPermission !== "function") return true;
  try {
    return (await DOE.requestPermission()) === "granted";
  } catch {
    return false;
  }
}

/**
 * Writes light position and tilt as CSS custom properties on `ref`:
 *   --mx, --my  0..1   where the light sits on the element
 *   --tx, --ty  -1..1  tilt, for rotateX/rotateY
 *   --lm        0..1   distance of the light from center (drives foil intensity)
 * and sets data-light to the active LightMode so CSS can style each case.
 */
export function useReflexiveLight<T extends HTMLElement>(
  ref: RefObject<T>,
  {
    tilt = false,
    touchFallback = "static",
    smoothing = 0.15,
  }: { tilt?: boolean; touchFallback?: "static" | "ambient"; smoothing?: number } = {},
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const mode: LightMode = reduce ? "off" : fine ? "pointer" : tilt ? "tilt" : touchFallback;
    el.dataset.light = mode;
    if (mode !== "pointer" && mode !== "tilt") return;

    let targetX = 0.5, targetY = 0.5, x = 0.5, y = 0.5, raf = 0;
    let clientX = 0, clientY = 0, tracking = false;

    const frame = () => {
      if (tracking) {
        const r = el.getBoundingClientRect(); // one layout read per frame, before any write
        targetX = clamp((clientX - r.left) / r.width, 0, 1);
        targetY = clamp((clientY - r.top) / r.height, 0, 1);
      }
      x += (targetX - x) * smoothing;
      y += (targetY - y) * smoothing;
      const s = el.style;
      s.setProperty("--mx", x.toFixed(4));
      s.setProperty("--my", y.toFixed(4));
      s.setProperty("--tx", (x * 2 - 1).toFixed(4));
      s.setProperty("--ty", (y * 2 - 1).toFixed(4));
      s.setProperty("--lm", Math.min(1, Math.hypot(x * 2 - 1, y * 2 - 1)).toFixed(4));
      const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < 0.0015;
      raf = settled && !tracking ? 0 : requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    if (mode === "pointer") {
      const onMove = (e: PointerEvent) => {
        clientX = e.clientX;
        clientY = e.clientY;
        if (!tracking) el.dataset.active = "";
        tracking = true;
        kick();
      };
      const onLeave = () => {
        tracking = false;
        delete el.dataset.active; // CSS fades the light out over 200ms
        targetX = targetY = 0.5;
        kick();
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);
      return () => {
        cancelAnimationFrame(raf);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    }

    // Tilt: react to movement relative to how the phone is held, not to absolute angle.
    let baseBeta = Number.NaN, baseGamma = Number.NaN;
    const noSensor = window.setTimeout(() => (el.dataset.light = touchFallback), 1000);
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      window.clearTimeout(noSensor);
      if (Number.isNaN(baseBeta)) {
        baseBeta = e.beta;
        baseGamma = e.gamma;
      }
      baseBeta += (e.beta - baseBeta) * 0.01; // drift back to center when held still
      baseGamma += (e.gamma - baseGamma) * 0.01;
      let dx = e.gamma - baseGamma, dy = e.beta - baseBeta;
      const angle = screen.orientation?.angle ?? 0;
      if (angle === 90) [dx, dy] = [dy, -dx];
      else if (angle === 270) [dx, dy] = [-dy, dx];
      else if (angle === 180) [dx, dy] = [-dx, -dy];
      targetX = 0.5 + clamp(dx / 15) * 0.5; // ±15° covers the full range
      targetY = 0.5 + clamp(dy / 15) * 0.5;
      el.dataset.active = "";
      kick();
    };
    window.addEventListener("deviceorientation", onOrient);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(noSensor);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, [ref, tilt, touchFallback, smoothing]);
}
```

### Web: light card and premium card

```tsx
// src/components/LightCard.tsx
"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { requestTiltPermission, tiltNeedsPermission, useReflexiveLight } from "@/lib/use-reflexive-light";

export function LightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useReflexiveLight(ref);
  return (
    <div ref={ref} className={`light-card ${className}`}>
      {children}
    </div>
  );
}

// src/components/PremiumCard.tsx
export function PremiumCard({ name, last4 }: { name: string; last4: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState(false);
  const [askable, setAskable] = useState(false);
  useEffect(() => {
    const touch = matchMedia("(pointer: coarse)").matches;
    if (!touch) return;
    if (tiltNeedsPermission()) setAskable(true); // iOS: wait for a tap
    else setTilt(true); // Android: no prompt needed
  }, []);
  useReflexiveLight(ref, { tilt });

  return (
    <figure className="grid justify-items-center gap-3">
      <div ref={ref} className="premium-card" role="img" aria-label={`Card ending in ${last4}`}>
        <div className="premium-card__foil" aria-hidden />
        <div className="premium-card__spec" aria-hidden />
        <div className="premium-card__grain" aria-hidden />
        <div className="relative flex h-full flex-col justify-between p-6 text-white/90">
          <span className="text-sm font-medium tracking-[0.02em]">{name}</span>
          <span className="font-mono text-sm tabular-nums tracking-[0.12em]">•••• {last4}</span>
        </div>
      </div>
      {askable && !tilt && (
        <button
          type="button"
          className="pressable min-h-11 rounded-full px-4 text-sm text-white/60"
          onClick={async () => {
            if (await requestTiltPermission()) setTilt(true);
            setAskable(false);
          }}
        >
          Tilt to see the light
        </button>
      )}
    </figure>
  );
}
```

```css
/* ===== reflexive light: shared ===== */
@property --mx { syntax: "<number>"; inherits: true; initial-value: 0.5; }
@property --my { syntax: "<number>"; inherits: true; initial-value: 0.5; }

/* ===== light card: sheen + 1px rim that follow the pointer ===== */
.light-card {
  position: relative;
  isolation: isolate;
  border-radius: 16px;
  background: oklch(0.2 0.006 260);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.07), inset 0 0 0 1px rgb(255 255 255 / 0.06);
}
.light-card::before,
.light-card::after {
  --at: calc(var(--mx) * 100%) calc(var(--my) * 100%);
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  transition: opacity 200ms var(--ease-out);
}
.light-card::before { /* surface sheen: light, never a color wash */
  background: radial-gradient(circle 18rem at var(--at), rgb(255 255 255 / 0.07), transparent 70%);
  mix-blend-mode: plus-lighter;
}
.light-card::after { /* rim: the border catches the light first */
  padding: 1px;
  background: radial-gradient(circle 12rem at var(--at), rgb(255 255 255 / 0.45), transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
}
.light-card:is([data-active], [data-light="static"], [data-light="ambient"])::before,
.light-card:is([data-active], [data-light="static"], [data-light="ambient"])::after {
  opacity: 1;
}
.light-card[data-light="static"] { --mx: 0.15; --my: 0; } /* fixed top-left light source */
.light-card[data-light="ambient"] { animation: light-drift 18s ease-in-out infinite alternate; }
@keyframes light-drift {
  0% { --mx: 0.1; --my: 0; }
  50% { --mx: 0.55; --my: 0.15; }
  100% { --mx: 0.3; --my: 0.5; }
}

/* ===== premium card: titanium + foil + specular ===== */
.premium-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: min(100%, 22rem);
  aspect-ratio: 1.586; /* ID-1 card */
  border-radius: 16px;
  background: linear-gradient(155deg, oklch(0.34 0.008 260), oklch(0.17 0.006 260) 55%, oklch(0.26 0.008 260));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.14),
    inset 0 0 0 1px rgb(255 255 255 / 0.06),
    0 1px 2px rgb(0 0 0 / 0.4),
    0 24px 48px -16px rgb(0 0 0 / 0.55);
  transform: perspective(900px) rotateX(calc(var(--ty, 0) * -3deg)) rotateY(calc(var(--tx, 0) * 3deg));
}
.premium-card[data-finish="gold"] {
  background: linear-gradient(155deg, oklch(0.84 0.09 85), oklch(0.66 0.1 75) 55%, oklch(0.78 0.1 85));
}
.premium-card > * { position: absolute; inset: 0; pointer-events: none; }
.premium-card__foil { /* iridescence: low chroma, overlay, strongest at grazing angles */
  background: linear-gradient(115deg, transparent 30%, oklch(0.9 0.06 20) 38%, oklch(0.93 0.06 95) 43%,
    oklch(0.9 0.06 170) 48%, oklch(0.88 0.06 250) 53%, oklch(0.88 0.06 310) 58%, transparent 66%);
  background-size: 300% 300%;
  background-position: calc(var(--mx) * 100%) calc(var(--my) * 100%);
  mix-blend-mode: overlay;
  opacity: calc(0.1 + var(--lm, 0.3) * 0.25);
}
.premium-card__spec {
  background: radial-gradient(circle 15rem at calc(var(--mx) * 100%) calc(var(--my) * 100%),
    rgb(255 255 255 / 0.14), transparent 65%);
  mix-blend-mode: plus-lighter;
}
.premium-card__grain {
  opacity: 0.16;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.premium-card[data-light="static"] { --mx: 0.15; --my: 0; --lm: 0.6; }
.premium-card[data-light="ambient"] { animation: light-drift 18s ease-in-out infinite alternate; }
.premium-card[data-light="off"] { transform: none; }
.premium-card[data-light="off"] .premium-card__spec { display: none; }
```

Notes:
- `mix-blend-mode: plus-lighter` adds light without graying the surface. The rim is a padded pseudo-element masked to a 1 px ring with `mask-composite: exclude`.
- Opacity stays in house range: sheen 7%, foil 10 to 35% under `overlay` blend (which reads far weaker than its number), specular 14%.
- `data-finish="gold"` swaps the base for a gold card. The light stays white; on gold it reads as gold.
- iOS tilt permission: `DeviceOrientationEvent.requestPermission()` exists only on iOS Safari, must run inside a tap, needs HTTPS, and may prompt again on a later visit. Never prompt on load. Offer one quiet button on the hero surface only. Android Chrome and desktop need no prompt.

**Performance.** Each pointer frame repaints two gradients the size of the card: about 0.1 ms on a laptop. Fine for one surface. For a full-bleed surface, paint the highlight once on an oversized layer and move it with `transform` instead, which the compositor handles without repainting. The 3 degree tilt is a transform and costs nothing extra.

### SwiftUI: tilt model, premium card, shaders

`CMMotionManager` device motion needs no permission and no Info.plist key. Updates at 60 Hz, 30 Hz in Low Power Mode. The model re-centers slowly so the light answers movement, not the absolute angle the phone is held at.

```swift
import CoreMotion
import Observation
import SwiftUI

/// Device tilt mapped to -1...1, relative to how the phone is being held.
/// No permission prompt or Info.plist key is needed for device motion.
@MainActor @Observable
final class TiltModel {
    private(set) var x: Double = 0 // roll: tilt left/right
    private(set) var y: Double = 0 // pitch: tilt toward/away

    @ObservationIgnored private let manager = CMMotionManager()
    @ObservationIgnored private var baseRoll = Double.nan
    @ObservationIgnored private var basePitch = Double.nan
    private static let range = 15.0 * .pi / 180 // ±15° covers the full highlight travel

    func start() {
        guard manager.isDeviceMotionAvailable, !manager.isDeviceMotionActive else { return }
        manager.deviceMotionUpdateInterval = ProcessInfo.processInfo.isLowPowerModeEnabled ? 1 / 30 : 1 / 60
        manager.startDeviceMotionUpdates(to: .main) { [weak self] motion, _ in
            guard let self, let motion else { return }
            self.ingest(roll: motion.attitude.roll, pitch: motion.attitude.pitch)
        }
    }

    func stop() {
        manager.stopDeviceMotionUpdates()
        baseRoll = .nan
        basePitch = .nan
        x = 0
        y = 0
    }

    private func ingest(roll: Double, pitch: Double) {
        if baseRoll.isNaN { baseRoll = roll; basePitch = pitch }
        baseRoll += (roll - baseRoll) * 0.01 // drift back to center when held still
        basePitch += (pitch - basePitch) * 0.01
        let tx = max(-1, min(1, (roll - baseRoll) / Self.range))
        let ty = max(-1, min(1, (pitch - basePitch) / Self.range))
        x += (tx - x) * 0.2 // low-pass: no jitter
        y += (ty - y) * 0.2
    }
}

/// Starts tilt when visible and active, stops it otherwise. Off entirely under Reduce Motion.
struct TiltDriver: ViewModifier {
    let tilt: TiltModel
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func body(content: Content) -> some View {
        content
            .onAppear { if !reduceMotion { tilt.start() } }
            .onDisappear { tilt.stop() }
            .onChange(of: scenePhase) { _, phase in
                if phase == .active && !reduceMotion { tilt.start() } else { tilt.stop() }
            }
            .onChange(of: reduceMotion) { _, reduce in
                if reduce { tilt.stop() } else { tilt.start() }
            }
    }
}
```

```swift
/// The one reactive light surface on a screen: titanium card, tilt-lit.
struct PremiumCard: View {
    let name: String
    let last4: String
    @State private var tilt = TiltModel()
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        // Copy values out first: the visualEffect closure runs off the main actor.
        let t = reduceMotion ? SIMD2<Float>.zero : SIMD2(Float(tilt.x), Float(tilt.y))
        let lit = !reduceMotion // Reduce Motion: the light turns off, the card stays
        let shape = RoundedRectangle(cornerRadius: 16, style: .continuous)

        shape
            .fill(LinearGradient(
                colors: [Color(white: 0.30), Color(white: 0.13), Color(white: 0.22)],
                startPoint: .topLeading, endPoint: .bottomTrailing))
            .overlay(alignment: .topLeading) {
                Text(name).font(.subheadline.weight(.medium)).padding(20)
            }
            .overlay(alignment: .bottomLeading) {
                Text("•••• \(last4)").font(.subheadline.monospacedDigit()).tracking(1.5).padding(20)
            }
            .foregroundStyle(.white.opacity(0.9))
            .visualEffect { content, proxy in
                content.colorEffect(ShaderLibrary.holoSheen(.float2(proxy.size), .float2(t.x, t.y)), isEnabled: lit)
            }
            .overlay(shape.strokeBorder(.white.opacity(0.08), lineWidth: 1))
            .rotation3DEffect(.degrees(Double(t.x) * 3), axis: (x: 0, y: 1, z: 0), perspective: 0.6)
            .rotation3DEffect(.degrees(Double(t.y) * -3), axis: (x: 1, y: 0, z: 0), perspective: 0.6)
            .aspectRatio(1.586, contentMode: .fit)
            .shadow(color: .black.opacity(0.45), radius: 24, y: 16)
            .modifier(TiltDriver(tilt: tilt))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Card ending in \(last4)")
    }
}
```

`Effects.metal` (add to the app target; SwiftUI finds the functions through `ShaderLibrary`):

```metal
#include <metal_stdlib>
#include <SwiftUI/SwiftUI_Metal.h>
using namespace metal;

// Low-chroma iridescent palette (Inigo Quilez cosine palette, desaturated).
static half3 foil(float t) {
    float3 c = 0.5 + 0.5 * cos(6.28318 * (t + float3(0.0, 0.33, 0.67)));
    return half3(mix(float3(0.85), c, 0.35)); // mostly neutral, a hint of color
}

// colorEffect: specular highlight + foil that follow tilt. `color` arrives premultiplied.
[[ stitchable ]] half4 holoSheen(float2 position, half4 color, float2 size, float2 tilt) {
    float2 uv = position / size;
    float2 light = 0.5 + tilt * 0.5;                         // light follows the tilt
    float spec = 1.0 - smoothstep(0.0, 0.6, distance(uv, light));
    float band = dot(uv, float2(0.8, 0.6)) + dot(tilt, float2(0.35, 0.25));
    float grazing = clamp(length(tilt), 0.0, 1.0);
    half3 add = foil(band * 1.4) * half(0.04 + 0.10 * grazing) + half3(half(spec * spec * 0.16));
    half3 rgb = min(color.rgb + add * color.a, half3(color.a)); // stay valid premultiplied
    return half4(rgb, color.a);
}

// colorEffect: one shimmer band in screen space, so every skeleton row shares the same sweep.
[[ stitchable ]] half4 shimmer(float2 position, half4 color, float2 origin, float time) {
    float x = position.x + origin.x;
    float travel = 900.0;                                    // points per sweep
    float head = fract(time / 1.6) * (travel + 400.0) - 200.0;
    float d = abs(x + position.y * 0.25 - head);
    float glow = 1.0 - smoothstep(0.0, 120.0, d);
    return half4(color.rgb + half3(half(glow * 0.07)) * color.a, color.a);
}

// layerEffect: a small lens under the finger. Magnifies a few points and lifts brightness.
[[ stitchable ]] half4 lens(float2 position, SwiftUI::Layer layer, float2 center, float radius, float strength) {
    float2 delta = position - center;
    float k = 1.0 - smoothstep(0.0, radius, length(delta));  // 1 at center, 0 at the rim
    half4 s = layer.sample(position - delta * k * strength);
    s.rgb = min(s.rgb + half3(half(k * k * 0.10)) * s.a, half3(s.a));
    return s;
}
```

Notes:
- `.colorEffect` (iOS 17) runs per pixel on the GPU and cannot move pixels; right for sheen and shimmer. `.layerEffect` (iOS 17) can sample neighbors; right for the lens. Pass `maxSampleOffset` no smaller than the farthest sample, or the edges clip.
- The `visualEffect` closure is `@Sendable` and runs off the main actor in Swift 6. Copy tilt values into local `let`s before it, as the card does.
- Observation re-renders whatever reads `tilt.x` and `tilt.y` at 60 Hz. Keep those reads inside the card, not in a parent that owns a large tree.
```swift
/// A lens that follows the finger across any content: the touch version of the pointer glow.
struct LensSurface<Content: View>: View {
    @ViewBuilder var content: Content
    @State private var touch: CGPoint?
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        let point = touch ?? CGPoint(x: -999, y: -999)
        content
            .layerEffect(
                ShaderLibrary.lens(.float2(point), .float(56), .float(0.18)),
                maxSampleOffset: CGSize(width: 12, height: 12),
                isEnabled: touch != nil && !reduceMotion)
            .gesture(DragGesture(minimumDistance: 0)
                .onChanged { touch = $0.location }
                .onEnded { _ in withAnimation(Motion.snappy) { touch = nil } })
    }
}
```

- `LensSurface` is the touch analogue of the pointer glow: a soft magnifier and brightness lift under the finger. Use it on one image or card, never on text you need to read.
- For marketing pages only, the `shaders` library ships a `Holographic` shape effect. Do not use it for product UI.

---

## 2. Spring presets

Four springs. Defined once by SwiftUI's two knobs (duration, bounce) and converted exactly for the web:

- stiffness = (2π ÷ duration)²
- damping = 4π × (1 − bounce) ÷ duration
- mass = 1

| Name | SwiftUI | Motion (physics) | Perceived | Settles | Overshoot | Use for |
|---|---|---|---|---|---|---|
| `press` | `.spring(duration: 0.15, bounce: 0)` | stiffness 1755, damping 83.8 | ~110 ms | 230 ms | 0 | Finger-down scale only. |
| `snappy` | `.spring(duration: 0.30, bounce: 0.15)` | stiffness 439, damping 35.6 | ~180 ms | 420 ms | 0.6% | Default UI: release of press, toggles, tabs, selection pill, menus, toasts, digit rolls, small layout changes. |
| `smooth` | `.spring(duration: 0.40, bounce: 0)` | stiffness 247, damping 31.4 | ~300 ms | 590 ms | 0 | Larger moves: card expand, sheet settle, shared-element morph, drag release. |
| `bouncy` | `.spring(duration: 0.50, bounce: 0.30)` | stiffness 158, damping 17.6 | ~230 ms | 820 ms | 4.6% | Rare. One celebratory result per flow (a completed setup, "your briefing is ready"). Never chrome, navigation, or money. |

Rules:
- Gesture-driven motion (drag, swipe, scrub release) always uses a spring, so it is interruptible and keeps the finger's velocity.
- In Motion, use the physics form (stiffness, damping). Motion's duration form (`visualDuration` + `bounce`) resets inherited velocity to zero (confirmed in Motion's spring source), which breaks drag release. It also maps differently: Motion `visualDuration` equals SwiftUI `duration` ÷ 1.2.
- In SwiftUI, during a drag use `.interactiveSpring()`; on release use `Motion.smooth`. SwiftUI keeps the velocity of a retargeted spring automatically.
- Tweening (cubic-bezier) is fine for opacity and color, and for things the user did not touch.

### Web

```ts
// src/lib/motion.ts
import type { Transition } from "motion/react";

// Physics springs, derived from SwiftUI's .spring(duration:bounce:) so web and iOS match exactly:
// stiffness = (2π / duration)²   damping = 4π · (1 − bounce) / duration   mass = 1
export const spring = {
  press:  { type: "spring", stiffness: 1755, damping: 83.8, mass: 1 }, // 0.15s, bounce 0
  snappy: { type: "spring", stiffness: 439,  damping: 35.6, mass: 1 }, // 0.30s, bounce 0.15
  smooth: { type: "spring", stiffness: 247,  damping: 31.4, mass: 1 }, // 0.40s, bounce 0
  bouncy: { type: "spring", stiffness: 158,  damping: 17.6, mass: 1 }, // 0.50s, bounce 0.30
} as const satisfies Record<string, Transition>;

export const ease = {
  out:    [0.23, 1, 0.32, 1],    // default for anything entering or responding
  inOut:  [0.77, 0, 0.175, 1],   // on-screen movement from A to B
  in:     [0.5, 0, 0.75, 0],     // only for things leaving the screen for good
  drawer: [0.32, 0.72, 0, 1],    // sheets and drawers (iOS sheet feel)
} as const;

export const duration = { micro: 0.12, fast: 0.16, base: 0.22, slow: 0.32, max: 0.4 } as const;

/** Swap movement for a short fade when the user asks for reduced motion. */
export const reduced: Transition = { duration: 0.15, ease: ease.out };
```

CSS tokens. The `linear()` springs are sampled from the same physics at 33 points; the `@supports` block swaps them in where supported, and the fallback is the ease-out curve. A `var()` fallback inside one declaration cannot do this, because the browser only checks that the variable exists.

```css
/* ===== tokens ===== */
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-in: cubic-bezier(0.5, 0, 0.75, 0);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-micro: 120ms;
  --dur-fast: 160ms;
  --dur-base: 220ms;
  --dur-slow: 320ms;
  /* Springs as CSS. Fallback curves first; real springs replace them where linear() works. */
  --spring-snappy: var(--ease-out);
  --spring-snappy-dur: 300ms;
  --spring-smooth: var(--ease-out);
  --spring-smooth-dur: 400ms;
  --gain: oklch(0.78 0.17 150);
  --loss: oklch(0.68 0.19 35);
}
@supports (transition-timing-function: linear(0, 1)) {
  :root {
    /* SwiftUI .spring(duration: 0.3, bounce: 0.15). Perceived ~180ms; the tail settles by 420ms. */
    --spring-snappy: linear(0, 0.0323, 0.1106, 0.2131, 0.3245, 0.4348, 0.5378, 0.6301, 0.7102, 0.7777, 0.8334,
      0.8783, 0.9137, 0.9411, 0.9618, 0.977, 0.988, 0.9955, 1.0006, 1.0037, 1.0054, 1.0062, 1.0063, 1.006,
      1.0054, 1.0047, 1.004, 1.0034, 1.0027, 1.0022, 1.0017, 1.0013, 1);
    --spring-snappy-dur: 420ms;
    /* SwiftUI .spring(duration: 0.4, bounce: 0). Perceived ~300ms; settles by 590ms. */
    --spring-smooth: linear(0, 0.0347, 0.1151, 0.2161, 0.3223, 0.4246, 0.5184, 0.6013, 0.673, 0.7339, 0.7848,
      0.8269, 0.8615, 0.8896, 0.9123, 0.9306, 0.9453, 0.9569, 0.9662, 0.9735, 0.9793, 0.9838, 0.9874, 0.9902,
      0.9924, 0.9941, 0.9954, 0.9965, 0.9973, 0.9979, 0.9984, 0.9987, 1);
    --spring-smooth-dur: 590ms;
  }
}
```

Use: `transition: transform var(--spring-snappy-dur) var(--spring-snappy);`

Tailwind 3.4 (`tailwind.config.ts`):

```ts
export default {
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)", // `ease-out` now means the house curve
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      transitionDuration: { 120: "120ms", 160: "160ms", 220: "220ms", 320: "320ms" },
    },
  },
} satisfies import("tailwindcss").Config;
```

### SwiftUI

```swift
import SwiftUI

/// House springs. Same numbers as the web tokens (stiffness/damping derive from these).
enum Motion {
    static let press: Animation  = .spring(duration: 0.15, bounce: 0)     // finger down
    static let snappy: Animation = .spring(duration: 0.30, bounce: 0.15)  // default for UI
    static let smooth: Animation = .spring(duration: 0.40, bounce: 0)     // layout, sheets, page-level
    static let bouncy: Animation = .spring(duration: 0.50, bounce: 0.30)  // rare: one celebratory moment
    static let fade: Animation   = .easeOut(duration: 0.18)               // Reduce Motion stand-in

    /// Use instead of a bare spring anywhere things move: Reduce Motion gets a short fade.
    static func resolve(_ animation: Animation, reduceMotion: Bool) -> Animation {
        reduceMotion ? fade : animation
    }
}

extension AnyTransition {
    /// Slide-and-fade that becomes a plain fade under Reduce Motion.
    static func rise(reduceMotion: Bool) -> AnyTransition {
        reduceMotion ? .opacity : .opacity.combined(with: .offset(y: 8)).combined(with: .scale(scale: 0.98))
    }
}
```

---

## 3. Rolling numbers

**What.** Digits roll like an odometer when a value changes, each column independently, left-to-right stagger of 25 ms, tabular figures so nothing shifts sideways.

**Use when.** A real value changes in front of the user: a price update, a balance after an action, the hero number under a scrub, a count the user just changed.

**Don't.** Count up from zero on page load. Roll a value more than about twice a second (throttle streaming prices to 500 ms, or show the latest without animation). Roll body-copy numbers. Add haptics to passive updates.

**Option A, recommended for production web: NumberFlow** (`@number-flow/react`, not compiled here). Handles width changes, locales, and sign flips, and respects reduced motion by default (`respectMotionPreference`). Check its React peer range before installing on React 18.

```tsx
import NumberFlow from "@number-flow/react";

<NumberFlow
  value={price}
  format={{ style: "currency", currency: "USD" }}
  className="tabular-nums"
  transformTiming={{ duration: 420, easing: "var(--spring-snappy)" }}
  willChange // only for values that update often
/>
```

**Option B, zero dependencies: `RollingNumber`.** Keyed from the right so 9.99 to 10.00 keeps each digit's identity; a new leading digit fades in and the row slides over with `layout="position"`. Screen readers get the formatted string once; the wheels are hidden from them.

```tsx
// src/components/RollingNumber.tsx
"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { reduced, spring } from "@/lib/motion";

const WHEEL = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

type Props = {
  value: number;
  format?: Intl.NumberFormatOptions; // e.g. { style: "currency", currency: "USD" }
  locale?: string;
  className?: string;
  /** Turn off while the value changes continuously (scrubbing): a delay that restarts every frame never plays. */
  stagger?: boolean;
};

export function RollingNumber({ value, format, locale = "en-US", className = "", stagger = true }: Props) {
  const reduce = useReducedMotion() ?? false;
  const text = new Intl.NumberFormat(locale, format).format(value);
  const chars = [...text];

  return (
    <span className={`relative inline-flex tabular-nums leading-none ${className}`}>
      <span className="sr-only">{text}</span>
      {reduce ? (
        <motion.span key={text} aria-hidden initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} transition={reduced}>
          {text}
        </motion.span>
      ) : (
        <AnimatePresence initial={false} mode="popLayout">
          {chars.map((ch, i) => {
            const key = chars.length - i; // key from the right so 9.99 -> 10.00 keeps digit identity
            const delay = stagger ? Math.min(i, 8) * 0.025 : 0; // 25ms stagger, left to right
            return (
              <motion.span
                key={key}
                aria-hidden
                layout="position"
                initial={{ opacity: 0, y: "-0.3em" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "0.3em" }}
                transition={spring.snappy}
                className="relative inline-block"
              >
                {/^\d$/.test(ch) ? <Wheel digit={Number(ch)} delay={delay} /> : ch}
              </motion.span>
            );
          })}
        </AnimatePresence>
      )}
    </span>
  );
}

function Wheel({ digit, delay }: { digit: number; delay: number }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden [mask-image:linear-gradient(transparent,#000_12%,#000_88%,transparent)]">
      <span className="invisible">0</span>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        initial={false}
        animate={{ y: `${-digit * 10}%` }}
        transition={{ ...spring.snappy, delay }}
      >
        {WHEEL.map((d) => (
          <span key={d} className="h-[1em]">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
```

**SwiftUI.** Built in since iOS 17. `.numericText(value:)` rolls up or down based on the value's direction.

```swift
/// Rolling price. contentTransition rolls each changed digit; monospacedDigit stops width jitter.
struct PriceText: View {
    let value: Double
    var font: Font = .system(size: 44, weight: .semibold)
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        Text(value, format: .currency(code: "USD"))
            .font(font.monospacedDigit())
            .contentTransition(reduceMotion ? .opacity : .numericText(value: value))
            .animation(Motion.resolve(Motion.snappy, reduceMotion: reduceMotion), value: value)
    }
}
```

**Performance.** Each digit is a transform on its own span. Twenty digits rolling is trivial. Avoid `willChange` on more than a handful of numbers per page.

**Reduced motion.** Option A handles it. Option B swaps the wheels for a 150 ms opacity settle. SwiftUI swaps `.numericText` for `.opacity`.

**Touch.** Nothing special. Pair with section 4 for scrubbing.

---

## 4. Chart scrubbing with haptic ticks

**What.** The Robinhood pattern. Press and drag on the line: the hero number, change, and time update under the finger; the line up to the finger takes the trend color with a soft glow; the rest of the line greys out; a light tick plays per step and a heavier one when the value crosses the baseline (previous close). Release snaps back to the latest value.

**Use when.** Any metric screen with a time series: prices, listening time, streaks, poll trends.

**Don't.** On charts with fewer than about 10 points (use a plain list), on decorative sparklines, or where dragging would fight horizontal scrolling.

**Haptics on the web, honestly.** `navigator.vibrate` works on Android Chrome only, after a user gesture (pointer-down counts). iOS Safari has no web haptics API. The hidden `<input type="checkbox" switch>` trick that fired system haptics on iOS 17.4 to 26.4 was reportedly patched in iOS 26.5; do not ship it. On iOS web the dot pulse is the tick.

### Web

Hand-rolled SVG, about 130 lines, because a charting library's tooltip model fights this interaction. The plot is a `role="slider"`, so arrow keys scrub too (Shift for steps of 10) and screen readers hear "$123.58 at 10:30 AM". For static charts elsewhere, Recharts via shadcn `chart` is still the default.

```tsx
// src/components/ScrubChart.tsx
"use client";
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { RollingNumber } from "@/components/rolling-number";

type Point = { t: number; v: number }; // t = epoch ms
type Props = { points: Point[]; baseline: number; label: string };

const W = 1000, H = 300, PAD = 12; // viewBox units; the SVG stretches to its box
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });

/** Android Chrome only. iOS Safari has no web haptics API, so the dot pulse is the tick there. */
function tick(ms: number) {
  if ("vibrate" in navigator) navigator.vibrate(ms);
}

export function ScrubChart({ points, baseline, label }: Props) {
  const plotRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const lastTick = useRef(0);
  const lastGain = useRef<boolean | null>(null);

  const { d, xs, ys, baseY } = useMemo(() => {
    const vals = points.map((p) => p.v).concat(baseline);
    const min = Math.min(...vals), max = Math.max(...vals);
    const sy = (v: number) => PAD + (1 - (v - min) / (max - min || 1)) * (H - PAD * 2);
    const xs = points.map((_, i) => (i / Math.max(1, points.length - 1)) * W);
    const ys = points.map((p) => sy(p.v));
    const d = xs.map((x, i) => `${i ? "L" : "M"}${x.toFixed(1)},${ys[i]!.toFixed(1)}`).join("");
    return { d, xs, ys, baseY: sy(baseline) };
  }, [points, baseline]);

  const last = points.length - 1;
  const active = index ?? last;
  const point = points[active];
  const value = point?.v ?? baseline;
  const gain = value >= baseline;
  const pct = ((xs[active] ?? W) / W) * 100;

  const select = (i: number) => {
    const next = Math.max(0, Math.min(last, i));
    if (next === index) return;
    const nextGain = points[next]!.v >= baseline;
    const now = performance.now();
    if (lastGain.current !== null && lastGain.current !== nextGain) tick(12); // crossed the baseline
    else if (now - lastTick.current > 40) tick(4); // light tick, at most 25 per second
    lastTick.current = now;
    lastGain.current = nextGain;
    setIndex(next);
  };
  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = plotRef.current!.getBoundingClientRect();
    select(Math.round(((e.clientX - r.left) / r.width) * last));
  };
  const end = () => {
    setIndex(null); // release snaps back to the latest value
    lastGain.current = null;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 1;
    if (e.key === "ArrowLeft") select(active - step);
    else if (e.key === "ArrowRight") select(active + step);
    else if (e.key === "Escape") end();
    else return;
    e.preventDefault();
  };

  return (
    <div className="scrub" data-trend={gain ? "gain" : "loss"}>
      <RollingNumber
        value={value}
        format={{ style: "currency", currency: "USD" }}
        stagger={index === null}
        className="text-5xl font-semibold"
      />
      <div
        ref={plotRef}
        className="scrub__plot"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active}
        aria-valuetext={point ? `${usd.format(point.v)} at ${time.format(point.t)}` : undefined}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" || e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={(e) => e.pointerType === "mouse" && end()}
        onKeyDown={onKey}
        onBlur={end}
      >
        <span className="scrub__base" style={{ top: `${(baseY / H) * 100}%` }} aria-hidden />
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="scrub__svg scrub__svg--future" aria-hidden>
          <path d={d} />
        </svg>
        {/* the part of the line up to the finger, in trend color, with its glow */}
        <div className="scrub__past" style={{ clipPath: `inset(-20px ${100 - pct}% -20px -20px)` }} aria-hidden>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="scrub__svg scrub__svg--glow">
            <path d={d} />
          </svg>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="scrub__svg">
            <path d={d} />
          </svg>
        </div>
        {index !== null && (
          <>
            <span className="scrub__cursor" style={{ left: `${pct}%` }} aria-hidden />
            {/* key remounts the dot so its CSS pulse replays: the visible haptic tick */}
            <span
              key={index}
              className="scrub__dot"
              style={{ left: `${pct}%`, top: `${((ys[active] ?? 0) / H) * 100}%` }}
              aria-hidden
            />
          </>
        )}
      </div>
    </div>
  );
}
```

```css
/* ===== scrub chart ===== */
.scrub { --trend: var(--gain); display: grid; gap: 16px; }
.scrub[data-trend="loss"] { --trend: var(--loss); }
.scrub__plot {
  position: relative;
  height: 220px;
  touch-action: pan-y; /* vertical swipes still scroll the page */
  cursor: crosshair;
  outline: none;
  -webkit-user-select: none;
  user-select: none;
}
.scrub__plot:focus-visible { outline: 2px solid var(--trend); outline-offset: 4px; border-radius: 8px; }
.scrub__svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.scrub__svg path {
  fill: none;
  stroke: var(--trend);
  stroke-width: 2;
  stroke-linejoin: round;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
  transition: stroke 240ms var(--ease-out);
}
.scrub__svg--future path { stroke: rgb(255 255 255 / 0.16); }
.scrub__svg--glow { filter: blur(8px); opacity: 0.45; } /* CSS-pixel blur, rasterized once per color */
.scrub__svg--glow path { stroke-width: 4; }
.scrub__past { position: absolute; inset: 0; }
.scrub__base {
  position: absolute;
  inset-inline: 0;
  height: 2px;
  translate: 0 -1px;
  background: radial-gradient(circle, rgb(255 255 255 / 0.3) 1px, transparent 1.5px) 0 50% / 8px 2px repeat-x;
}
.scrub__cursor {
  position: absolute;
  inset-block: 0;
  width: 1px;
  translate: -0.5px 0;
  background: rgb(255 255 255 / 0.22);
}
.scrub__dot {
  position: absolute;
  width: 10px;
  height: 10px;
  translate: -50% -50%;
  border-radius: 50%;
  background: var(--trend);
  box-shadow: 0 0 0 4px color-mix(in oklch, var(--trend) 28%, transparent);
  animation: dot-tick 160ms var(--ease-out);
}
@keyframes dot-tick { from { scale: 1.4; } }
```

Notes:
- `touch-action: pan-y` lets a vertical swipe scroll the page; a horizontal drag scrubs. Pointer capture keeps the scrub alive when the finger drifts off the chart, as Rauno recommends for small controls.
- The past segment is a CSS `clip-path: inset()` on a wrapper, so moving the finger only changes a clip, which composites without repainting. The glow is a separate SVG with a CSS-pixel `blur(8px)`, rasterized once per trend color.
- Mouse users scrub on hover (no press needed), like Robinhood on the web.
- Decimate data to at most 2 points per CSS pixel of width before passing it in.

### SwiftUI

```swift
import Charts

struct PricePoint: Identifiable {
    let id: Int // index in the series
    let date: Date
    let value: Double
}

/// Robinhood-style scrub: the hero number follows the finger, the line takes the trend color,
/// a selection tick plays per step, a heavier tick plays when the line crosses the baseline.
struct ScrubChart: View {
    let points: [PricePoint]   // sorted by date
    let baseline: Double       // e.g. previous close
    @State private var selectedDate: Date?
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private var selected: PricePoint? {
        guard let selectedDate, !points.isEmpty else { return nil }
        var lo = 0, hi = points.count - 1 // binary search: nearest point
        while lo < hi {
            let mid = (lo + hi) / 2
            if points[mid].date < selectedDate { lo = mid + 1 } else { hi = mid }
        }
        if lo > 0, abs(points[lo - 1].date.timeIntervalSince(selectedDate)) < abs(points[lo].date.timeIntervalSince(selectedDate)) {
            lo -= 1
        }
        return points[lo]
    }
    private var shown: PricePoint? { selected ?? points.last }
    private var past: [PricePoint] { selected.map { s in points.filter { $0.date <= s.date } } ?? points }
    private var isGain: Bool { (shown?.value ?? baseline) >= baseline }
    private var trend: Color { isGain ? .green : .orange }
    /// Ticks no denser than about 60 per full-width drag.
    private var tickStep: Int? { selected.map { $0.id / max(1, points.count / 60) } }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            PriceText(value: shown?.value ?? baseline)
            Chart {
                RuleMark(y: .value("Baseline", baseline))
                    .foregroundStyle(.white.opacity(0.25))
                    .lineStyle(StrokeStyle(lineWidth: 1, dash: [1, 5]))
                ForEach(points) { p in // full line: trend color at rest, muted while scrubbing
                    LineMark(x: .value("Time", p.date), y: .value("Price", p.value), series: .value("Line", "all"))
                        .interpolationMethod(.monotone)
                        .lineStyle(StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                        .foregroundStyle(selected == nil ? trend : .white.opacity(0.18))
                }
                ForEach(past) { p in // glow: a wide, faint stroke under the line; no blur pass
                    LineMark(x: .value("Time", p.date), y: .value("Price", p.value), series: .value("Line", "glow"))
                        .interpolationMethod(.monotone)
                        .lineStyle(StrokeStyle(lineWidth: 8, lineCap: .round, lineJoin: .round))
                        .foregroundStyle(trend.opacity(0.18))
                }
                if selected != nil {
                    ForEach(past) { p in
                        LineMark(x: .value("Time", p.date), y: .value("Price", p.value), series: .value("Line", "past"))
                            .interpolationMethod(.monotone)
                            .lineStyle(StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))
                            .foregroundStyle(trend)
                    }
                }
                if let selected {
                    RuleMark(x: .value("Selected", selected.date)).foregroundStyle(.white.opacity(0.22))
                    PointMark(x: .value("Time", selected.date), y: .value("Price", selected.value))
                        .foregroundStyle(trend)
                        .symbolSize(60)
                }
            }
            .chartXAxis(.hidden)
            .chartYAxis(.hidden)
            .chartLegend(.hidden)
            .chartYScale(domain: .automatic(includesZero: false))
            .chartXSelection(value: $selectedDate)
            .animation(Motion.resolve(Motion.smooth, reduceMotion: reduceMotion), value: isGain)
            .frame(height: 220)
            .sensoryFeedback(.selection, trigger: tickStep)
            .sensoryFeedback(.impact(weight: .medium, intensity: 0.7), trigger: isGain) { _, _ in selected != nil }
            .accessibilityLabel("Price chart")
            .accessibilityValue(shown.map { $0.value.formatted(.currency(code: "USD")) } ?? "")
        }
    }
}
```

Notes:
- `.chartXSelection(value:)` (iOS 17) provides the drag-to-select gesture and the binding.
- `.sensoryFeedback(.selection, trigger:)` plays once per step. `tickStep` quantizes so a 1,000-point series gives about 60 ticks per full-width drag, never a buzz.
- The baseline-cross impact only fires while scrubbing (the `condition` closure), so a live update that flips the trend stays silent.
- The glow is a wide, faint stroke drawn under the line. It avoids `.shadow` on the chart, which would tint the muted line and costs an offscreen pass.
- `.green` and `.orange` are placeholders; use the product's gain and loss tokens.

**Reduced motion.** Web: the dot pulse and color transition turn off; scrubbing still works. SwiftUI: the color change becomes a fade; haptics stay.

---

## 5. Press states

**What.** Every pressable thing answers the finger within one frame: scale to 0.97, release on the `snappy` spring.

**Use when.** Buttons, cards that navigate, list rows, icon buttons.

**Don't.** Scale text links, inputs, or disabled controls. Do not scale large surfaces as much: cards 0.98 to 0.99, full-width rows no scale (use a background tint instead).

### Web

CSS for most buttons (no JavaScript):

```css
/* ===== press ===== */
.pressable {
  transition: transform var(--dur-fast) var(--ease-out);
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  user-select: none;
}
.pressable:active { transform: scale(0.97); transition-duration: var(--dur-micro); }
.pressable:disabled { transform: none; opacity: 0.4; }
```

Motion, when you also want the spring release and correct cancel behavior when the finger slides off:

```tsx
"use client";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { spring } from "@/lib/motion";

export function PressButton({ className = "", ...props }: HTMLMotionProps<"button">) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      whileTap={reduce ? { opacity: 0.7 } : { scale: 0.97, transition: spring.press }}
      transition={spring.snappy}
      className={`min-h-11 min-w-11 select-none rounded-full px-5 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] disabled:pointer-events-none disabled:opacity-40 ${className}`}
      {...props}
    />
  );
}
```

Rules:
- Targets at least 44 by 44 px (`min-h-11 min-w-11`). If the visible shape is smaller, extend the hit area: `relative before:absolute before:-inset-2 before:content-['']`.
- `touch-action: manipulation` removes double-tap-to-zoom delay on the control. `-webkit-tap-highlight-color: transparent` removes the grey flash on iOS; you must then provide your own pressed state.
- iOS Safari does not apply `:active` unless a touch listener exists on the element or an ancestor. Motion's `whileTap` uses pointer events and avoids the problem. For CSS-only buttons, register one passive `touchstart` listener on `document` once at startup.
- Hover effects only under `(hover: hover) and (pointer: fine)`; the Tailwind flag does this for every `hover:` class.
- Focus: `:focus-visible` ring, 2 px accent, 3 px offset. Never remove outlines without a replacement.

### SwiftUI

```swift
/// Press in fast, release on a softer spring. 44pt minimum hit area. Optional haptic on touch-down.
struct PressableStyle: ButtonStyle {
    var scale: CGFloat = 0.97
    var haptic = false
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func makeBody(configuration: Configuration) -> some View {
        let pressed = configuration.isPressed
        configuration.label
            .frame(minWidth: 44, minHeight: 44)
            .contentShape(.rect)
            .scaleEffect(pressed && !reduceMotion ? scale : 1)
            .opacity(pressed && reduceMotion ? 0.7 : 1)
            .animation(pressed ? Motion.press : Motion.snappy, value: pressed)
            .sensoryFeedback(.impact(flexibility: .soft, intensity: 0.5), trigger: pressed) { _, now in haptic && now }
    }
}

extension ButtonStyle where Self == PressableStyle {
    static var pressable: PressableStyle { PressableStyle() }
}
```

Haptic guidance (Apple HIG): `.selection` for detents, pickers, and scrub steps; `.impact` (light or soft) for snaps and collisions; `.success`, `.warning`, `.error` for outcomes of consequential actions only. Turn on the press haptic only for the primary action of a screen. Haptics are never the only signal.

**Reduced motion.** Scale becomes an opacity dip to 0.7.

---

## 6. Page and shared-element transitions

**What.** Navigation that shows where things come from: a thumbnail grows into its detail view, forward slides one way, back the other, and within one page a selection pill glides between tabs.

**Use when.** List to detail, gallery to photo, tab switches, step flows.

**Don't.** Animate every route change. Slide the header. Name more than one shared element per navigation (pick the one the user tapped). Use directional slides for same-level tabs (crossfade instead).

### Web, Next 14 and React 18

React 18 has no `<ViewTransition>`. Use the `next-view-transitions` package (not compiled here) for route changes, and the browser API directly for same-page changes. Same-document view transitions are Baseline as of October 2025 (Chrome 111+, Safari 18+, Firefox 144+); elsewhere the change is simply instant.

```tsx
// src/app/layout.tsx
import { ViewTransitions } from "next-view-transitions";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ViewTransitions>
  );
}

// anywhere: use its Link (or useTransitionRouter().push) for transitions
import { Link } from "next-view-transitions";
<Link href={`/writing/${slug}`}>
  <h2 style={{ viewTransitionName: `title-${slug}` }}>{title}</h2>
</Link>
// detail page: the same name on the destination element
<h1 style={{ viewTransitionName: `title-${slug}` }}>{title}</h1>
```

Same-page state changes (list to expanded card) without routing, from `src/lib/loading.ts`:

```ts
import { flushSync } from "react-dom";

export function withViewTransition(update: () => void): void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) return update();
  document.startViewTransition(() => flushSync(update));
}
```

In-page shared elements that stay mounted (tab pill, selected row) are better done with Motion's `layoutId`, which works on React 18 and is interruptible:

```tsx
{tabs.map((t) => (
  <button key={t} onClick={() => setActive(t)} className="relative min-h-11 px-4">
    {active === t && (
      <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-white/10" transition={spring.snappy} />
    )}
    <span className="relative">{t}</span>
  </button>
))}
```

Shared CSS:

```css
/* ===== view transitions (same-document, any router) ===== */
::view-transition { pointer-events: none; }
::view-transition-old(root),
::view-transition-new(root) { animation-duration: 180ms; animation-timing-function: var(--ease-out); }
::view-transition-group(*) { animation-duration: 320ms; animation-timing-function: var(--ease-drawer); }
```

### Web, Next 16 with React 19.3 (when a project upgrades)

React 19.3 (September 2026) made `<ViewTransition>` stable, and Next.js App Router navigations trigger it with no config. From the Next.js guide:

```tsx
import { ViewTransition } from "react";
import Link from "next/link";

// grid and detail share a name: the image morphs
<Link href={`/photo/${p.id}`} transitionTypes={["nav-forward"]}>
  <ViewTransition name={`photo-${p.id}`} share="morph" default="none">
    <Image src={p.src} alt={p.title} />
  </ViewTransition>
</Link>

// each page.tsx (not the layout) maps types to directions
<ViewTransition
  enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
  exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
  default="none"
>
  {children}
</ViewTransition>
```

```css
::view-transition-group(.morph) { animation-duration: 320ms; animation-timing-function: var(--ease-drawer); }
::view-transition-old(.nav-forward) { --slide: -60px; animation: 150ms var(--ease-in) both fade reverse, 400ms var(--ease-drawer) both slide reverse; }
::view-transition-new(.nav-forward) { --slide: 60px; animation: 210ms var(--ease-out) 150ms both fade, 400ms var(--ease-drawer) both slide; }
::view-transition-old(.nav-back) { --slide: 60px; animation: 150ms var(--ease-in) both fade reverse, 400ms var(--ease-drawer) both slide reverse; }
::view-transition-new(.nav-back) { --slide: -60px; animation: 210ms var(--ease-out) 150ms both fade, 400ms var(--ease-drawer) both slide; }
@keyframes fade { from { opacity: 0; } }
@keyframes slide { from { translate: var(--slide) 0; } }
```

Keep the header still during slides: give it `viewTransitionName: "site-header"` and set `animation: none` on its group. Browser back and swipe-back carry no transition type, so they get no slide (the morph still plays).

### SwiftUI

```swift
// list-to-detail zoom (iOS 18), plain push on iOS 17; plus the sliding selection pill
struct Item: Identifiable, Hashable {
    let id: Int
    let title: String
}

/// List-to-detail zoom (iOS 18+), push on iOS 17.
struct ZoomList: View {
    let items: [Item]
    @Namespace private var zoom

    var body: some View {
        NavigationStack {
            ScrollView {
                LazyVStack(spacing: 12) {
                    ForEach(items) { item in
                        NavigationLink(value: item) {
                            Text(item.title)
                                .frame(maxWidth: .infinity, minHeight: 88)
                                .background(.quaternary, in: .rect(cornerRadius: 16))
                                .zoomSource(id: item.id, in: zoom)
                        }
                        .buttonStyle(.pressable)
                    }
                }
                .padding(16)
            }
            .navigationDestination(for: Item.self) { item in
                Text(item.title).font(.largeTitle).zoomDestination(id: item.id, in: zoom)
            }
        }
    }
}

extension View {
    @ViewBuilder func zoomSource(id: some Hashable, in ns: Namespace.ID) -> some View {
        if #available(iOS 18, *) { matchedTransitionSource(id: id, in: ns) } else { self }
    }
    @ViewBuilder func zoomDestination(id: some Hashable, in ns: Namespace.ID) -> some View {
        if #available(iOS 18, *) { navigationTransition(.zoom(sourceID: id, in: ns)) } else { self }
    }
}

/// In-view shared element: a selection pill that slides between tabs.
struct Segmented: View {
    let options: [String]
    @Binding var selection: String
    @Namespace private var pill
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        HStack(spacing: 4) {
            ForEach(options, id: \.self) { option in
                Button(option) {
                    withAnimation(Motion.resolve(Motion.snappy, reduceMotion: reduceMotion)) { selection = option }
                }
                .buttonStyle(.pressable)
                .padding(.horizontal, 12)
                .background {
                    if selection == option {
                        Capsule().fill(.white.opacity(0.12)).matchedGeometryEffect(id: "pill", in: pill)
                    }
                }
            }
        }
        .sensoryFeedback(.selection, trigger: selection)
    }
}
```

In-view shared elements use `matchedGeometryEffect` (the `Segmented` control in `Interaction.swift`). On iOS 26, glass controls morph into each other with `GlassEffectContainer` + `glassEffectID` (section 9).

**Performance.** View transitions snapshot old and new states as images and animate them on the compositor. Large named elements cost memory; name small things. `::view-transition { pointer-events: none }` keeps the page clickable during the animation.

**Reduced motion.** Web: the CSS block in section 0 zeroes transition durations. SwiftUI: the zoom transition follows the system setting.

**Touch.** iOS Safari's own swipe-back gesture plays its own animation; do not stack a second one on it.

---

## 7. Skeletons and optimistic UI

**What.** Loading that looks like the finished page holding its breath: exact final shapes, one shared shimmer sweep across all blocks, a soft crossfade to content. Optimistic UI makes the result appear before the server confirms.

**Use when.** Skeletons: loads likely to exceed 300 ms where layout is known. Optimistic: likes, toggles, reorders, renames, anything that succeeds over 99% of the time and is cheap to roll back.

**Don't.** Show a skeleton for fast loads (it flashes). Use generic grey bars that do not match the real layout. Be optimistic about money movement, sends, deletes, or anything irreversible; show a pending state instead.

### Web

```css
/* ===== skeleton ===== */
.skeleton {
  border-radius: 8px;
  background-color: rgb(255 255 255 / 0.05);
  background-image: linear-gradient(100deg, transparent 40%, rgb(255 255 255 / 0.06) 50%, transparent 60%);
  background-size: 200vw 100%;
  background-repeat: no-repeat;
  background-attachment: fixed; /* every block shares one sweep across the page (ignored on iOS) */
  animation: skeleton-sweep 1.6s linear infinite;
}
@keyframes skeleton-sweep {
  from { background-position: -120vw 0; }
  to { background-position: 20vw 0; }
}
.reveal { animation: reveal 220ms var(--ease-out) both; }
@keyframes reveal { from { opacity: 0; filter: blur(4px); } }
```

`background-attachment: fixed` makes every block share one sweep across the viewport, which is what makes it look expensive. iOS Safari ignores `fixed` here and each block sweeps on its own; still fine.

```tsx
// src/lib/loading.ts
"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/**
 * Show a skeleton only if loading lasts longer than `delay`, then keep it for at least
 * `minVisible` so it never flashes. Fast loads show nothing at all.
 */
export function useDelayedVisibility(loading: boolean, { delay = 200, minVisible = 400 } = {}): boolean {
  const [visible, setVisible] = useState(false);
  const shownAt = useRef(0);
  useEffect(() => {
    if (loading) {
      const t = window.setTimeout(() => {
        shownAt.current = performance.now();
        setVisible(true);
      }, delay);
      return () => window.clearTimeout(t);
    }
    if (!visible) return;
    const left = Math.max(0, minVisible - (performance.now() - shownAt.current));
    const t = window.setTimeout(() => setVisible(false), left);
    return () => window.clearTimeout(t);
  }, [loading, visible, delay, minVisible]);
  return visible;
}

/**
 * Optimistic value for React 18 (React 19 has useOptimistic). The UI flips at once,
 * the request runs, and a failure rolls back and reports.
 */
export function useOptimisticValue<T>(confirmed: T) {
  const [value, setValue] = useState(confirmed);
  const pending = useRef(0);
  useEffect(() => {
    if (pending.current === 0) setValue(confirmed); // follow the server when idle
  }, [confirmed]);

  const update = useCallback(
    async (next: T, commit: (next: T) => Promise<void>, onError?: (e: unknown) => void) => {
      const previous = value;
      setValue(next);
      pending.current++;
      try {
        await commit(next);
      } catch (e) {
        setValue(previous);
        onError?.(e);
      } finally {
        pending.current--;
      }
    },
    [value],
  );
  return [value, update] as const;
}

/**
 * Same-page view transition on React 18: snapshot, apply the state change synchronously,
 * let the browser morph elements that share a view-transition-name.
 */
export function withViewTransition(update: () => void): void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) return update();
  document.startViewTransition(() => flushSync(update));
}
```

Usage:

```tsx
const showSkeleton = useDelayedVisibility(isLoading); // nothing for fast loads, never a flash
return showSkeleton ? <Skeleton /> : isLoading ? null : <div className="reveal"><Content /></div>;

const [liked, setLiked] = useOptimisticValue(serverLiked);
<PressButton onClick={() => setLiked(!liked, saveLike, () => toast.error("Couldn't save that. Try again."))} />
```

On React 19, prefer the built-in `useOptimistic` with a Server Action; the rollback is automatic when the action throws.

### SwiftUI

Built-in placeholders plus the shared shimmer from section 1's shader:

```swift
/// Skeleton row with a shared, screen-space shimmer. Static under Reduce Motion.
struct SkeletonBlock: View {
    var height: CGFloat = 16
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var start = Date.now

    var body: some View {
        TimelineView(.animation(minimumInterval: nil, paused: reduceMotion)) { context in
            let time = Float(context.date.timeIntervalSince(start))
            RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(.white.opacity(0.06))
                .frame(height: height)
                .visualEffect { content, proxy in
                    let o = proxy.frame(in: .global).origin
                    return content.colorEffect(ShaderLibrary.shimmer(.float2(o), .float(time)))
                }
        }
        .accessibilityHidden(true)
    }
}

ArticleRow(article: .placeholder)
    .redacted(reason: .placeholder)           // system skeleton shapes from the real layout
    .overlay { SkeletonBlock().opacity(0.6) }  // optional shimmer; static under Reduce Motion

// optimistic toggle with rollback
func toggleSaved() {
    let previous = isSaved
    isSaved.toggle()
    Task {
        do { try await api.setSaved(isSaved) }
        catch { isSaved = previous; failed += 1 } // drive .sensoryFeedback(.error, trigger: failed)
    }
}
```

**Performance.** The CSS sweep animates `background-position`, a repaint, but only of small skeleton blocks and only while loading. The SwiftUI shimmer uses `TimelineView(.animation)`, which runs every frame; it stops when the skeleton leaves the hierarchy.

**Reduced motion.** Skeletons go static; the reveal becomes a plain fade.

---

## 8. Ambient backgrounds

**What.** Something behind the content that gives the page a material: paper grain, a slow mesh, or a GPU shader.

**The house position.** house.md bans aurora blobs and ambient glows. Ambient is allowed only when it is the product's material:
- Grain or paper texture, static: fine anywhere it fits the product (a news app paper, a print feel).
- A slow mesh gradient: only as a product's signature material, at low contrast.
- A WebGPU shader: marketing heroes only, with a static fallback.

**Budget.**
- 1 canvas per page, behind the hero only, never behind body text.
- 2 ms of GPU per frame or less on a mid-range phone. Generators (gradients, noise) cost about 0 to 0.5 ms; blur, glass, and nested effects cost 1 to 2 ms or more each.
- Contrast under 8% lightness between the mesh's colors, so text on top keeps APCA Lc 75.
- Motion slow enough that a still screenshot looks intentional: speed well under 1, cycles of 12 s or longer.
- A static CSS or image fallback underneath, always. WebGPU support: Chrome, Edge, Safari 26; Firefox partial.
- Off-screen: paused. Reduced motion: a still frame.

### Web: grain (static)

```css
/* ===== ambient: grain only, static ===== */
.grain {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.05;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

Put `<div className="grain" aria-hidden />` once in the layout. 5% overlay is felt more than seen. Do not animate it.

### Web: shader hero (`shaders`, not compiled here)

Props from the library's component definitions. `FilmGrain` is an effect: as a sibling it applies to everything drawn before it.

```tsx
// src/components/ShaderHero.tsx
"use client";
import { useEffect, useState } from "react";
import { FilmGrain, MeshGradient, Shader } from "shaders/react";

export default function ShaderHero() {
  const [gpu, setGpu] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setGpu("gpu" in navigator);
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    // The fallback paints first and stays underneath; without WebGPU the canvas is transparent.
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_20%_0%,#2a2410_0%,#0d0d0f_60%)]" aria-hidden>
      {gpu && (
        <Shader className="h-full w-full">
          <MeshGradient colorA="#0d0d0f" colorB="#ffd23f" colorSpace="oklab" count={4} drift={0.3} swirl={0.15} speed={still ? 0 : 0.25} />
          <FilmGrain strength={0.2} />
        </Shader>
      )}
    </div>
  );
}

// in a client page: load it only in the browser
const ShaderHero = dynamic(() => import("@/components/ShaderHero"), { ssr: false });
```

The library initializes a canvas only when it scrolls into view and drops to about 1 fps off-screen. Hide layers with `visible={false}`, not `opacity={0}` (a transparent layer still renders). For a WebGL2 alternative with wider support, Paper Shaders (`@paper-design/shaders-react`) has a `MeshGradient` with `speed={0}` for a still frame and `minPixelRatio`/`maxPixelCount` to cap resolution.

### SwiftUI: slow mesh (iOS 18)

```swift
@available(iOS 18, *)
struct AmbientMesh: View {
    var colors: [Color]
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var start = Date.now

    var body: some View {
        TimelineView(.animation(minimumInterval: 1 / 30, paused: reduceMotion)) { context in
            let t = Float(context.date.timeIntervalSince(start))
            let wobble = SIMD2<Float>(0.5 + 0.06 * sin(t / 9), 0.5 + 0.06 * cos(t / 11))
            MeshGradient(
                width: 3, height: 3,
                points: [[0, 0], [0.5, 0], [1, 0], [0, 0.5], wobble, [1, 0.5], [0, 1], [0.5, 1], [1, 1]],
                colors: colors)
        }
        .ignoresSafeArea()
        .accessibilityHidden(true)
    }
}
```

Capped at 30 fps on purpose; the drift is slow enough that 60 fps buys nothing but battery.

---

## 9. Glass and translucency

**What.** A surface that blurs and tints what is behind it, so floating controls feel above the content without hiding it.

**Use when.** The floating layer only: nav bars, tab bars, toolbars, a sticky header, a sheet, a floating action cluster over media.

**Don't.** On content (cards, list rows, articles). Glass on glass. Over busy imagery without a dimming tint. For long text. As decoration on a flat page where nothing scrolls under it (then it is just grey).

### Web

```css
/* ===== glass ===== */
.glass {
  background: rgb(22 22 26 / 0.62);
  -webkit-backdrop-filter: blur(20px) saturate(160%); /* literal values: some Safari versions ignore var() here */
  backdrop-filter: blur(20px) saturate(160%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.08), inset 0 0 0 1px rgb(255 255 255 / 0.06),
    0 8px 32px rgb(0 0 0 / 0.35);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass { background: rgb(22 22 26 / 0.94); }
}
```

Budget and gotchas:
- At most 2 blurred surfaces on screen at once. Blur 12 to 24 px. Never animate the blur radius; fade the surface's opacity instead.
- The tint does the legibility work: at least 55 to 65% opaque. If blur fails, the `@supports not` rule raises it to 94%.
- Some Safari versions ignore `-webkit-backdrop-filter` values written with `var()`. Write literal values.
- `backdrop-filter` makes the element a containing block for `position: fixed` children. Do not nest fixed menus inside it.
- `prefers-reduced-transparency` works in Chromium browsers at the time of writing. Where unsupported, the rule is simply ignored.
- Each blurred surface re-blurs on every scroll frame. On low-end Android, profile it; if scrolling drops frames, switch the sticky header to the opaque fallback on `(pointer: coarse)`.

### SwiftUI, iOS 26 Liquid Glass (iOS 26 only, fallback included)

System components (navigation bars, tab bars, toolbars, sheets, `.buttonStyle(.glass)` and `.glassProminent`) adopt Liquid Glass automatically when built with the iOS 26 SDK. Custom floating controls opt in:

```swift
/// Liquid Glass on iOS 26, material before that. Both adapt to Reduce Transparency on their own.
struct GlassSurface<S: Shape>: ViewModifier {
    var shape: S
    var interactive = false

    func body(content: Content) -> some View {
        if #available(iOS 26, *) {
            content.glassEffect(interactive ? .regular.interactive() : .regular, in: shape)
        } else {
            content.background(.ultraThinMaterial, in: shape)
        }
    }
}

extension View {
    func glassSurface<S: Shape>(_ shape: S, interactive: Bool = false) -> some View {
        modifier(GlassSurface(shape: shape, interactive: interactive))
    }
}
```

```swift
/// A floating control cluster: one container so the glass shapes render and morph together.
@available(iOS 26, *)
struct FloatingControls: View {
    @Binding var expanded: Bool
    @Namespace private var glass

    var body: some View {
        GlassEffectContainer(spacing: 16) {
            HStack(spacing: 16) {
                Button("Play", systemImage: "play.fill") {}
                    .labelStyle(.iconOnly)
                    .frame(width: 52, height: 52)
                    .glassEffect(.regular.interactive())
                    .glassEffectID("play", in: glass)
                if expanded {
                    Button("Share", systemImage: "square.and.arrow.up") {}
                        .labelStyle(.iconOnly)
                        .frame(width: 52, height: 52)
                        .glassEffect(.regular.interactive())
                        .glassEffectID("share", in: glass)
                }
            }
        }
        .animation(Motion.snappy, value: expanded)
    }
}
```

API map (all iOS 26):
- `glassEffect(_:in:)`. Default `.regular` in a `Capsule`. Variants: `.regular`, `.clear` (over media; needs a dim behind it), `.identity` (no effect, for toggling without changing the tree).
- `Glass.tint(_:)` only to mark the primary action or a state. `Glass.interactive()` on custom controls so they flex and light up under the finger, like system buttons.
- `GlassEffectContainer(spacing:)` around any cluster of glass views: better performance, and shapes blend and morph. Shapes closer than `spacing` merge.
- `glassEffectID(_:in:)` with a `@Namespace` morphs glass between states; `glassEffectUnion(id:namespace:)` merges separate views into one shape; `glassEffectTransition(.matchedGeometry)` (default within spacing) or `.materialize` (farther apart).
- Apply `glassEffect` after other appearance modifiers; it captures the content it wraps.
- Remove custom `presentationBackground` and toolbar backgrounds you added for earlier iOS versions, or they hide the system glass.
- `backgroundExtensionEffect()` lets hero imagery extend under the floating glass sidebar and toolbar; `tabBarMinimizeBehavior(.onScrollDown)` shrinks the tab bar while reading.

**Performance.** Apple's guidance: limit the number of glass effects on screen and group them in containers; too many containers or loose effects degrade rendering.

**Reduced transparency.** Materials and Liquid Glass become more opaque on their own when the user turns on Reduce Transparency. Do not fight it with custom opacity.

---

## 10. Toasts, sheets, and micro-interactions

### Toasts (Sonner on web, not compiled here)

**Use for** the result of something the user cannot otherwise see: a background save failed, an undoable delete, a copy that happened off-screen. **Don't** toast what the UI already shows (a copied icon already turned into a check), and never stack more than 3.

```tsx
// src/app/layout.tsx, inside <body>
import { Toaster } from "sonner";
<Toaster position="bottom-center" theme="dark" visibleToasts={3} toastOptions={{ className: "glass" }} />

// anywhere in client code
import { toast } from "sonner";
toast("Moved to Archive", { action: { label: "Undo", onClick: restore } });
toast.promise(save(), { loading: "Saving…", success: "Saved", error: "Couldn't save. Try again." });
```

Copy is calm and specific, sentence case, no exclamation marks. Errors say what happened and what to do. Confirm Sonner's motion respects the OS reduced-motion setting in your version; if not, add a rule in the reduced-motion block.

### Sheets and drawers (Vaul on web, not compiled here)

Bottom sheet on phones, dialog on desktop: the shadcn "responsive dialog" pattern, switching on `(min-width: 768px)`. Vaul is stable but unmaintained since 2025: fine to use, do not build deeply on it.

```tsx
import { Drawer } from "vaul";

<Drawer.Root shouldScaleBackground>
  <Drawer.Trigger asChild><PressButton>Details</PressButton></Drawer.Trigger>
  <Drawer.Portal>
    <Drawer.Overlay className="fixed inset-0 bg-black/40" />
    <Drawer.Content className="fixed inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-2xl bg-neutral-900 pb-[env(safe-area-inset-bottom)] outline-none">
      <Drawer.Handle className="mt-3" />
      <Drawer.Title className="px-4 pt-4 text-lg font-medium">Details</Drawer.Title>
      {/* content */}
    </Drawer.Content>
  </Drawer.Portal>
</Drawer.Root>
```

`shouldScaleBackground` needs a wrapper element with the attribute `vaul-drawer-wrapper` (and a background color) around the app. Vaul's own animation uses the drawer curve at 500 ms; keep it.

SwiftUI sheets and toast:

```swift
/// Toast: top-anchored, auto-dismissing, interruptible. For results the user can't otherwise see.
struct Toast: ViewModifier {
    @Binding var message: String?
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func body(content: Content) -> some View {
        content.overlay(alignment: .top) {
            if let message {
                Text(message)
                    .font(.subheadline.weight(.medium))
                    .padding(.horizontal, 16)
                    .padding(.vertical, 12)
                    .glassSurface(Capsule())
                    .padding(.top, 8)
                    .transition(reduceMotion ? .opacity : .move(edge: .top).combined(with: .opacity))
                    .onTapGesture { self.message = nil }
                    .task(id: message) {
                        try? await Task.sleep(for: .seconds(3))
                        self.message = nil
                    }
                    .accessibilityAddTraits(.isStaticText)
                    .onAppear { AccessibilityNotification.Announcement(message).post() }
            }
        }
        .animation(Motion.resolve(Motion.snappy, reduceMotion: reduceMotion), value: message)
    }
}

/// Sheet with detents. On iOS 26 leave presentationBackground unset so the system glass shows.
struct DetailsSheet: View {
    @State private var show = false
    var body: some View {
        Button("Details") { show = true }
            .buttonStyle(.pressable)
            .sheet(isPresented: $show) {
                Text("Details")
                    .presentationDetents([.height(320), .large])
                    .presentationDragIndicator(.visible)
                    .presentationCornerRadius(24)
            }
    }
}
```

### Micro-interactions (web)

Icon swap on copy (scale 0.5 to 1 with a 4 px blur, 180 ms), a switch whose thumb stretches under the finger, and a draw-on check for a finished consequential action. All have reduced-motion paths.

```tsx
// src/components/micro.tsx
"use client";
import { AnimatePresence, motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ease, reduced, spring } from "@/lib/motion";

/** Primary button: presses in fast, releases on a softer spring. */
export function PressButton({ className = "", ...props }: HTMLMotionProps<"button">) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      whileTap={reduce ? { opacity: 0.7 } : { scale: 0.97, transition: spring.press }}
      transition={spring.snappy}
      className={`min-h-11 min-w-11 select-none rounded-full px-5 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] disabled:pointer-events-none disabled:opacity-40 ${className}`}
      {...props}
    />
  );
}

const iconSwap = {
  initial: { opacity: 0, scale: 0.5, filter: "blur(4px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 0.5, filter: "blur(4px)" },
};

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // permission denied: leave the icon alone rather than lie
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <PressButton onClick={copy} aria-label={copied ? "Copied" : label} className="grid place-items-center px-0">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "check" : "copy"}
          {...(reduce ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } } : iconSwap)}
          transition={reduce ? reduced : { duration: 0.18, ease: ease.out }}
          className="block size-5"
          aria-hidden
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </motion.span>
      </AnimatePresence>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </PressButton>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="group grid min-h-11 min-w-11 place-items-center [-webkit-tap-highlight-color:transparent]"
    >
      <span className={`relative h-7 w-12 rounded-full p-0.5 transition-colors duration-200 ${checked ? "bg-accent" : "bg-white/15"}`}>
        <motion.span
          className="block size-6 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.3)]"
          animate={{ x: checked ? 20 : 0 }}
          whileTap={reduce ? undefined : { scaleX: 1.15 }} // thumb stretches under the finger, like iOS
          transition={reduce ? { duration: 0 } : spring.snappy}
        />
      </span>
    </button>
  );
}

/** Draw-on check for a completed consequential action. The one place the bouncy spring may appear. */
export function SuccessCheck() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="size-12 text-accent"
      initial={reduce ? { opacity: 0 } : { scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={reduce ? reduced : spring.bouncy}
      aria-hidden
    >
      <motion.path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, ease: ease.out, delay: 0.08 }}
      />
    </motion.svg>
  );
}

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="size-5">
    <rect x="8" y="8" width="12" height="12" rx="2.5" />
    <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5">
    <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
```

### Micro-interactions (SwiftUI)

```swift
struct CopyButton: View {
    let text: String
    @State private var copied = false

    var body: some View {
        Button(copied ? "Copied" : "Copy", systemImage: copied ? "checkmark" : "doc.on.doc") {
            UIPasteboard.general.string = text
            copied = true
            Task {
                try? await Task.sleep(for: .seconds(1.5))
                copied = false
            }
        }
        .labelStyle(.iconOnly)
        .contentTransition(.symbolEffect(.replace))
        .buttonStyle(.pressable)
        .sensoryFeedback(.success, trigger: copied) { _, now in now }
    }
}

struct SettingRow: View {
    @Binding var isOn: Bool
    var body: some View {
        Toggle("Morning briefing", isOn: $isOn)
            .sensoryFeedback(.selection, trigger: isOn)
    }
}
```

`.contentTransition(.symbolEffect(.replace))` gives the system icon swap. Use `.symbolEffect(.bounce, value:)` for a one-shot acknowledgment, sparingly.

---

## Sources

- Emil Kowalski, "Great animations" (emilkowal.ski/ui/great-animations); Sonner; Vaul README (unmaintained notice).
- Rauno Freiberg, "Interaction design" (rauno.me/craft/interaction-design): apply deltas immediately, interruptibility, keep drags alive off-control, skip motion on high-frequency actions.
- Josh Comeau, "linear() timing function": spring curves in CSS, `@supports` fallback pattern.
- Motion docs and `motion-dom` spring source (visualDuration factor 1.2, velocity reset for duration-based springs).
- Apple: WWDC23 "Animate with springs"; SwiftUI docs for `sensoryFeedback`, `Glass`, `GlassEffectContainer`, "Applying Liquid Glass to custom views", `glassProminent`; HIG Playing haptics.
- React 19.3 release post and Next.js "Designing view transitions" guide (October 2026); web.dev, same-document view transitions Baseline (October 2025).
- `shaders` (shader-effects-inc/shaders): repo skill doc, component definitions, performance guide. Paper Shaders docs.
- NumberFlow docs. `ios-haptics` README (iOS 26.5 patch report).
- robinhood/ticker and robinhood/spark (rolling digits, scrub with baseline).
