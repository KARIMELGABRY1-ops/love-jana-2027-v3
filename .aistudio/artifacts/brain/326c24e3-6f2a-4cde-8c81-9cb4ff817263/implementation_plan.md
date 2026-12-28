# كيمي وجني — ليلة ٢٠٢٧ (نسخة الهاتف الكاملة والهدية النهائية)

Redesigns the New Year `1/1/2027` keepsake into a **phone-only, gift-ready vintage burgundy heirloom** directed exclusively to Jenny — enriched with abundant 3D-layered burgundy roses, **all 33 real photos** forming the heart around Jenny's cutout portrait, a **dual first-glance counter** (`24/3/2025` & `24/3/2027`), a **gap-free dual opposite-scrolling eyes gallery**, a **gift-only dark walnut turntable** (upload UI removed), and an **interactive 3D sculptural bride-and-groom scene** where the groom places the engagement ring on the bride's finger.

## User Review & Critical Decisions

> [!IMPORTANT] All key design decisions from your answers are locked in below. Approve to begin building — and attach your extra song files anytime so we can embed them permanently into the turntable crate.

- **Confirmed Decision — Dual First-Glance Counter**: Displays both **`24 / 03 / 2025`** (live elapsed time since the original `LOVE.J` date) and **`24 / 03 / 2027`** (live countdown to the 2027 milestone), alongside the centerpiece **`27 / 07 / 2027`** engagement countdown.
- **Confirmed Decision — Interactive 3D Ring-Exchange Scene**: A real-time **Three.js** sculptural bride and groom figurine centerpiece on an antique brass-and-marble pedestal where the groom smoothly places a gold solitaire ring onto the bride's finger, with touch-friendly drag-to-orbit and replay controls.
- **Confirmed Decision — Gap-Free Eyes Gallery**: Two seamless opposite-scrolling horizontal ribbons repeating all 7 real eye close-ups continuously (`50%` loop cloning math) so empty gaps never appear on any screen.
- **Confirmed Decision — Gift-Only Turntable (No Upload Controls)**: Completely removes the *"أضف أسطوانة جديدة"* button, dashed slot, and uploader modal so the site reads strictly as a finished love gift to Jenny; pre-loaded with the existing `song.mp3` and ready for your attached tracks to be embedded permanently.
- **Confirmed Decision — Phone-First Burgundy & 3D Roses Theme**: Tailored for mobile portrait ergonomics (`375px–430px`) with deep masculine burgundy wine, antique brass, aged ivory, old-world romantic copy, and dense multi-depth 3D burgundy roses across the background.

## 1. Overview & Core Concept

- **What It Does**: A cohesive, deeply romantic vertical mobile experience celebrating Kimi and Jenny entering `2027`, blending every real photo, video, verse, and date from `LOVE.J` with a handcrafted 3D sculptural engagement moment and a classic walnut vinyl record player.
- **Target Audience / Persona**: Built personally by Kimi for Jenny ("جنجونتي") to open and savor on her phone.
- **Key Value**: Feels like opening a velvet-lined antique jewelry box on mobile — intimate, unmistakable, gap-free, and genuinely interactive from the very first tap.

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Velvet Burgundy Gate & 3-Question Playful Quiz**: Opening the embossed burgundy doors plays the classic song and leads through the playful runaway-option quiz into the gift.
  2. **Mobile Hero + Full 33-Photo Heart Constellation**: Jenny's cutout portrait stands centered inside a dense, evenly spaced **heart curve built from all 33 real photos** (`HER_IMGS`), each gently floating and tappable into the fullscreen lightbox. Below sits a quiet dual **First-Glance Counter** (`24/3/2025` elapsed & `24/3/2027` upcoming).
  3. **Interactive 3D Bride & Groom Ring-Exchange Showcase (`27/7/2027` Vow)**: Dedicated sculptural centerpiece showcasing the groom placing the antique gold solitaire ring onto the bride's finger inside a softly lit vintage burgundy chamber. Jenny can drag with one finger to rotate around the sculpture, replay the ring placement animation, or switch between close-up ring view and full couple view — paired right below with the live `27/7/2027` countdown and Kimi's 2027 promises.
  4. **Classic Walnut & Brass Vinyl Player (Gift Edition)**: Touch-friendly stacked mobile turntable console with dark walnut wood, brushed brass screws, spinning vinyl LP, pivoting tonearm tracking song progress, `33⅓`/`45` RPM toggle, crackle sound switch, and peeking sleeve crate (zero upload buttons or empty slots).
  5. **Gap-Free Dual Eyes Gallery**: Two stacked rows gliding in opposite directions across the full width, continuously repeating all 7 real eye close-up photos so the screen stays richly filled with zero empty frames; tapping any opens the lightbox and pausing on touch/hover.
  6. **Timeline, Birthdays, Tabbed Archive & Finale**: All original `LOVE.J` dates + `1/1/2027` + `27/7/2027`, Kimi & Jenny birthday counters, full tabbed archive (33 photos, 63 streaming videos with automatic music ducking, couple shots, Kimi gallery), and the WhatsApp *"موافقة"* finale with burgundy-and-gold rose petal burst.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: **Old-World Burgundy Velvet & Brushed Brass** — masculine, rich, calm, romantic vintage craftsmanship layered over deep **3D burgundy roses**.
  - *Color Palette & Mood* (60-30-10):
    - **60% Canvas**: Deep oxblood midnight (`#120508`) layered with subtle 3D burgundy rose photography and drifting dark rose depth petals.
    - **30% Structural Surfaces**: Rich wine velvet (`#240911`), aged dark walnut (`#1D120F`), hairline antique brass borders (`rgba(209, 174, 114, 0.18)`), warm cream prose (`#F3EADE`), and muted rose-taupe captions (`#BCA7A0`).
    - **10% Focal Accent**: Deep royal burgundy (`#7A1830` / `#96223E`) and antique brushed gold (`#CFA96E` / `#E7CEA0`) for active controls, heart seal, wedding ring glint, and key dates.
  - *Typography & Hierarchy*: Calligraphic Arabic serif (`Amiri`) for poetic titles and headings; crisp `IBM Plex Sans Arabic` for mobile prose and thumb-friendly controls; `IBM Plex Mono` tabular numerals for live counters and track durations.
  - *Mobile Touch Ergonomics*: Compact single-row top bar (`<= 56px`), bottom-safe compact navigation dock (combined sticky height strictly `<= 15%` of mobile viewport), all interactive targets `>= 44×44px`, full-bleed mobile layout (`375px–430px`) framed gracefully inside an atmospheric rose-drenched backdrop on wider desktop screens.

- **Interactive Feedback & Motion**:
  - Silky compositor-only transforms for the 33-photo heart orbit, counter-scrolling eyes ribbons, parallax rose depth layers, vinyl rotation, tonearm swing, and rose-petal bursts.
  - Smooth exponentially damped 3D ring placement loop (`THREE.MathUtils.damp`) and touch-orbit camera inside the sculpture viewport, respecting `prefers-reduced-motion`.

## 3. Key Product Decisions & Trade-Offs

- **Real-Time Three.js Sculpture vs. Static 2.5D Illustration**:
  - *Chosen Approach*: Interactive **Three.js** procedural sculptural figurines (matte ivory porcelain/plaster bride gown & veil, deep burgundy-velvet matte tuxedo groom, articulated hands, brushed-gold solitaire engagement ring) seated on a carved marble-and-brass pedestal with warm studio `RoomEnvironment` PBR reflections, soft contact shadow, and drifting 3D rose petals.
  - *Why*: Matches the user's explicit selection for an interactive 3D sculptural scene with genuine depth, tactile drag-to-orbit on phone screens, and zero external 3D model 404 risk.
  - *Alternatives Considered*: Static images or flat SVG silhouettes lacked the requested 3D orbital depth and live ring-slipping animation.
- **Software-WebGL Safe 3D Performance**:
  - *Chosen Approach*: Detect software WebGL via renderer string to cap pixel ratio, disable heavy post-processing/transmission, use on-demand rendering or `afterDraw`-paced looping, and avoid CSS `backdrop-filter` over the WebGL canvas.
  - *Why*: Keeps the 3D scene crisp and responsive even on low-end phones or headless sandboxes while staying visually identical to GPU rendering.
- **Removing All Upload UI (Gift Mode)**:
  - *Chosen Approach*: Strip out the upload button, drag-and-drop crate slot, file input, and customization modal from the visible UI; retain the clean playlist architecture so Kimi's upcoming attached songs can be bundled directly as permanent records.
  - *Why*: Preserves the illusion and intimacy of a finished, personal gift crafted solely for Jenny.
- **Phone-First Presentation Without Broken Desktop Collapse**:
  - *Chosen Approach*: Engineer every section strictly for one-handed phone portrait flow (`max-w-[440px]` centered experience framed over a subtle full-bleed atmospheric burgundy 3D roses backdrop on wide screens).
  - *Why*: Directly satisfies the user's explicit *"يستخدم هاتف فقط"* request while ensuring the site still opens with rich mood and zero stark empty voids if previewed on a laptop.

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌───────────────────────────────────────────────────────────────────┐
│                  Ambient Layer: 3D Burgundy Roses                 │
│     Generated 3D roses backdrop + layered parallax rose petals    │
└───────────────────────────────┬───────────────────────────────────┘
                                │
                                ▼
┌───────────────────────────────────────────────────────────────────┐
│               Phone-First App Shell & Audio Engine                │
│  Single <audio> (bundled song.mp3 + future embedded tracks)       │
│  VinylCrackleEngine · Auto-Ducking · Lightbox · localStorage      │
└───────┬───────────────────────┬───────────────────────┬───────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌────────────────┐  ┌───────────────────────┐  ┌────────────────────┐
│  Entry & Nav   │  │   Signature Moments   │  │   Media & Finale   │
│  Velvet Gate   │  │  Hero: 33-Photo Heart │  │  Gap-Free Dual     │
│  (3-Q Quiz)    │  │  + Dual 24/3 Counter  │  │  Eyes Marquee      │
│  Compact Top   │  │  3D Bride & Groom     │  │  Timeline + Bdays  │
│  & Bottom Nav  │  │  Ring Scene (Three.js)│  │  Tabbed Archive    │
│                │  │  Walnut Vinyl Deck    │  │  WA Finale + Petals│
└────────────────┘  └───────────────────────┘  └────────────────────┘
```

- **Data Model & State**:
  - `VinylTrack`: Bundled static playlist seeded with `song.mp3` (ready to append Kimi's attached audio files directly as permanent records with custom covers and burgundy/gold labels).
  - `HER_IMGS` (all 33 photos mapped to parametric heart coordinates), `EYES_IMGS` (7 close-ups cloned into dual seamless counter-scrolling ribbons), `HER_VIDS` / `HIS_VIDS` / `US_VIDS` (72 videos streamed on demand with instant local posters).
  - `RingSceneState`: `playing | paused | replaying`, `cameraMode` (`couple | ring-closeup`), damped ring slide progress `0 → 1` along the bride's finger axis, isolated inside a dedicated `<div ref>` container so React UI re-renders never tear down WebGL.
- **Interactive Component & State Mapping**:
  - **3D Scene Controls** (compact bottom dock pinned inside the 3D card, no side-panel clutter, no `backdrop-filter` over canvas): Replay ring-placement animation, pause/play loop, switch between couple view and ring close-up, plus drag/pinch orbit via `OrbitControls`.
  - **Heart Constellation**: Tapping any of the 33 orbiting photos opens the fullscreen lightbox at that exact index with swipe/arrow navigation.
  - **Eyes Dual Marquee**: Touching or hovering pauses smoothly; tapping any eye frame opens the lightbox; zero blank gaps via mirrored multi-copy endless track rendering.
  - **Gift Turntable**: Tapping any vinyl sleeve loads and spins that record; brass tonearm sweeps from rest (`-14°`) onto the grooves (`+10° → +30°`); `33⅓`/`45` toggle changes real playback speed; crackle toggle activates soft Web Audio warmth.
  - **Final Song Attachment Step**: When you upload your extra song files in a subsequent turn, we will store them in the bundled audio folder and add each as a finished vinyl sleeve record with matching burgundy/gold styling.
