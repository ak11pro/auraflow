# Design Brief — AuraFlow

## Direction

Premium AI wellness super-app: dark + glowing + minimal aesthetic with glassmorphism. Futuristic calm energy. Every interactive element breathes, pulses, or floats. Brand mascot "Aura" (glowing orb with subtle eyes) creates premium, alive presence.

## Palette

| Token                | L    | C    | H   | Usage                                    |
| -------------------- | ---- | ---- | --- | ---------------------------------------- |
| `--background`       | 0.06 | 0    | 0   | Deep charcoal page background (AMOLED)   |
| `--foreground`       | 0.95 | 0    | 0   | White text on dark                       |
| `--card`             | 0.12 | 0    | 0   | Glassmorphism card substrate             |
| `--primary`          | 0.62 | 0.22 | 270 | Purple glow accent (primary actions)     |
| `--accent`           | 0.68 | 0.21 | 188 | Neon cyan (highlights, secondary accent) |
| `--border`           | 0.22 | 0    | 0   | Subtle card borders with glow tint       |
| `--destructive`      | 0.62 | 0.25 | 25  | Error/warning red                        |
| `--success`          | 0.65 | 0.19 | 45  | XP/achievement completion                |

## Fonts

| Layer   | Font Family        | Scale    | Weight              | Purpose                   |
| ------- | ------------------ | -------- | ------------------- | ------------------------- |
| Display | Nunito             | 28–32px  | 700 (bold)          | Headings, hero text       |
| Body    | Nunito             | 14–16px  | 400 (regular)       | Copy, UI labels           |
| Mono    | Geist Mono         | 12–14px  | 400–700             | Code, data, timestamps    |

## Elevation & Depth

| Zone           | Style                                                | Usage                            |
| -------------- | ---------------------------------------------------- | -------------------------------- |
| Background     | Solid `#0B0F1A` (deep dark)                          | Page backdrop                    |
| Card (default) | Glass (blur 10px, opacity 40%, border glow)          | Feature cards, panels            |
| Elevated       | Glass (blur 20px, opacity 60%, border enhanced)      | Popovers, modals, modals         |
| Glow layer     | Purple/cyan radial glow (opacity 30–40%, blurred)    | Behind mascot, hover states      |

## Structural Zones

| Zone       | Background         | Border                | Purpose                        |
| ---------- | ------------------ | --------------------- | ------------------------------ |
| Header     | `card` glass       | Subtle border + glow  | Profile, streak, top nav       |
| Content    | `background` solid | None                  | Main area                      |
| Card grid  | `card` glass       | Glow border           | Feature tiles, tasks           |
| Modal      | `card` elevated    | Strong glow accent    | Dialogs, overlays              |
| Footer     | Transparent        | Top border subtle     | Bottom nav, secondary controls |

## Spacing & Rhythm

8px grid system. Vertical rhythm: 16px gaps between sections, 8px padding within cards. Dense clustering for related items, spacious isolation for primary actions.

## Component Patterns

**Button**: 52px height, 16px radius, full gradient background (primary → accent), glow shadow on hover. Text: 16px bold white. Animation: scale 0.96 on press, bounce on release.

**Card**: 20px radius, glass substrate, glow border. Padding: 16px. Icon animated (float/pulse/wave).

**Input**: 50px height, 14px radius, glass background, focus: glow border + ring.

**Icon**: Every icon animated — breathing (meditation), pulsing (active tasks), floating (mascot), wave (audio/voice).

## Motion

**Pulse Glow**: 2s loop, opacity fade (80% → 100%), used on primary UI elements and mascot.

**Float**: 3s ease-in-out, ±8px vertical drift, used for mascot and floating accent elements.

**Breathing**: 2.5s loop, scale 0.95 → 1.05, used for meditation & breathwork icons.

**Wave**: 0.6s loop, ±4px x-axis + 5deg rotation, used for audio/voice input icons.

All animations use `cubic-bezier(0.4, 0, 0.2, 1)` for smooth easing. Stagger multi-element animations by 100–200ms.

## Signature Detail

**Aura Mascot**: Glowing orb with subtle animated eyes. Appears on login, home, and key milestones. Breathing and floating by default, pulsing on interaction. Purple glow gradient surrounds it (radial, blurred). Creates emotional connection and premium app personality.

## Constraints & Anti-Patterns

✅ Use OKLCH tokens exclusively (no hex, no rgb literals)  
✅ Every interactive element: scale transform + glow shadow  
✅ Glassmorphism on all cards (blur 10–20px + 40–60% opacity)  
✅ Dark mode only — no light variant  
✅ Animated icons everywhere (not static SVGs)

❌ No default Tailwind blues or purples — use custom palette  
❌ No flat colors without glow (even neutral text has subtle shadow)  
❌ No rounded corners below 12px (too rigid for premium feel)  
❌ No motion without intentional orchestration (choreograph stagger)  
❌ No lorem ipsum — design assumes real personalization content (user names, XP, streaks)

## Next Phase

Frontend team implements 110+ screens following this system. Every card, button, icon, animation, and color must resolve to these tokens and patterns. Design QA gates all PRs against this brief.
