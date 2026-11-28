# SOLENNE Architecture Studio — Hero Design System & Motion Specification

## 1. Brand & Aesthetic POV
SOLENNE is an architectural studio rooted in light, permanence, and tectonic honesty.
The aesthetic direction is quiet, editorial, and tactile — reminiscent of high-end architectural publications (such as *El Croquis*, *Ark Journal*, or *Cereal*).

- **Mode:** Experience & Persuade.
- **Tone:** Grounded, serene, architectural, confident, uncompromising precision.
- **Contrast Strategy:** Bright limestone and sandstone daytime frames use deep ocean teal & ink text (`#12343B` / `#10181A`). Chapter 5 shifts into twilight and dusk, transitioning typography and interface smoothly to warm limestone (`#F1E9DC`). Local, subtle radial/linear scrims (`rgba(..., 0.35)` to transparent) protect text legibility without muddying the imagery with full-screen overlays.

---

## 2. Colour Tokens

| Token Name | Value | Purpose / Role |
| :--- | :--- | :--- |
| `--color-limestone` | `#F1E9DC` | Primary warm light neutral, background substrate, dusk text color |
| `--color-sandstone` | `#C9A784` | Muted secondary neutral, subtle borders, dividers, inactive dots |
| `--color-teal` | `#12343B` | Deep architectural ocean teal, daytime primary text, high-contrast headings |
| `--color-ink` | `#10181A` | Darkest tone for maximum legibility on high-luminance stone frames |
| `--color-saffron` | `#E2A23B` | Warm sun accent for micro-indicators, active chapter highlights, fine rules |
| `--color-haze` | `#EAE0D0` | Jump-transition blend tone matching the footage limestone haze at frames 96, 286, 381 |
| `--scrim-day` | `radial-gradient(ellipse at center, rgba(241, 233, 220, 0.55) 0%, rgba(241, 233, 220, 0) 75%)` | Local background scrim for day chapters |
| `--scrim-dusk` | `radial-gradient(ellipse at center, rgba(16, 24, 26, 0.6) 0%, rgba(16, 24, 26, 0) 75%)` | Local background scrim for dusk chapter |

---

## 3. Typography Scale & Fonts

- **Display Serif:** Cormorant Garamond (`next/font/google`), weight 300 / 400. Delicate, high-contrast, editorial elegance with tight tracking (`-0.02em` to `-0.03em`) and tight leading (`0.95` to `1.05`).
- **UI & Sans:** Geist Sans (`next/font/google`), weight 400 / 500. Clear, geometric, highly legible at small sizes.

| Role | Font Family | Size (Fluid / Responsive) | Weight & Tracking | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1/H2)** | Cormorant Garamond | `clamp(2.5rem, 6vw + 1rem, 5.5rem)` | 300, tracking `tight (-0.025em)` | `0.98` |
| **Chapter Tag** | Geist Sans | `clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)` | 500, uppercase, tracking `[0.2em]` | `1.2` |
| **Body Copy** | Geist Sans | `clamp(0.95rem, 0.9rem + 0.3vw, 1.15rem)` | 400, tracking `[-0.01em]` | `1.55` |
| **Wordmark / Brand** | Cormorant Garamond | `1.25rem` (20px) | 500, uppercase, tracking `[0.25em]` | `1.0` |
| **UI Meta / Counter** | Geist Sans (Mono numerals) | `0.8125rem` (13px) | 500, tabular numbers, tracking `[0.08em]` | `1.2` |
| **Button Text** | Geist Sans | `0.875rem` (14px) | 500, tracking `[0.02em]` | `1.0` |

---

## 4. Spacing Scale

Based on an 8-point base grid:
- `space-1`: `4px` (`0.25rem`) — micro gap between tag number and label
- `space-2`: `8px` (`0.5rem`) — dot indicators, tag margins
- `space-3`: `12px` (`0.75rem`) — chip padding, compact spacing
- `space-4`: `16px` (`1rem`) — edge padding on mobile viewport
- `space-6`: `24px` (`1.5rem`) — standard gap between tag, headline, and body
- `space-8`: `32px` (`2rem`) — desktop viewport edge padding (corners)
- `space-12`: `48px` (`3rem`) — desktop layout gutters
- `space-16`: `64px` (`4rem`) — safe margin from bottom interface

---

## 5. Easing Curves & Durations

Follows Emil Kowalski's interaction physics:
- **Natural Deceleration / Entrance:** `cubic-bezier(0.22, 1, 0.36, 1)` (duration: 600ms–750ms). Used for headline line reveals, tag entrance, menu reveal.
- **Exit Motion:** `cubic-bezier(0.4, 0, 1, 1)` or `cubic-bezier(0.25, 1, 0.5, 1)` (duration: 350ms–400ms). Quicker and quieter than entrances.
- **Micro-interactions (Hover / Focus):** `cubic-bezier(0.16, 1, 0.3, 1)` (duration: 180ms–220ms).
- **Press / Active State:** Duration: 100ms, scale to `0.97`.
- **Scroll Lerp Smoothing:** `factor = 0.085` per 60fps frame tick, calculated frame-rate independently using `1 - Math.pow(1 - factor, dt * 60)`. Redraws canvas only on frame index change. Stops loop when idle.

---

## 6. Layout & Chapter Focal Anchors

Canvas viewport: `100svh`, Sticky inside `800vh` container.

| Chapter | Frames | Location on Desktop | Portrait / Mobile Horizontal Focal | Frame Jump / Tone Blend |
| :--- | :--- | :--- | :--- | :--- |
| **01 / Light** | 1–95 | Lower Left (`bottom: 15%`, `left: 8vw`) | `focalX = 0.52` (center-right columns) | Clean entrance |
| **02 / Ascent** | 96–190 | Mid Left, over clouds (`top: 38%`, `left: 8vw`) | `focalX = 0.45` (stairs / olive tree) | Blend peak at frame 96 (`opacity: ~0.4`) |
| **03 / Endurance**| 191–285| Top Centre (`top: 14%`, centered, `max-w-xl`) | `focalX = 0.50` (courtyard arch & sphere) | Steady sun |
| **04 / Threshold**| 286–380| Mid Left (`top: 40%`, `left: 8vw`) | `focalX = 0.55` (causeway leading lines) | Blend peak at frame 286 (`opacity: ~0.4`) |
| **05 / Beginning**| 381–475| Top Centre (`top: 16%`, centered, `max-w-xl`) | `focalX = 0.50` (aerial dusk island) | Blend peak at frame 381; palette shifts to dark/dusk |

---

## 7. Accessibility & Progressive Enhancement
- Full keyboard navigation with visible focus rings (`ring-2 ring-saffron ring-offset-2`).
- Esc closes modal menu, traps focus inside menu while open, restores focus to menu trigger button upon close.
- Reduced Motion (`prefers-reduced-motion: reduce`):
  - Canvas scrubbing loop deactivated.
  - Still image rendered per chapter based on discrete scroll thresholds.
  - Smooth crossfades without transforms or masking.
- Semantic HTML: Single `h1` on Chapter 1 ("Light Shapes Every Line"), `h2` on Chapters 2–5. Screen-reader accessible tags and live region / aria-label counters.
