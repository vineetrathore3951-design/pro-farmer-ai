# Design Brief — Pro Farmer AI

## Purpose
Smart agriculture assistant for farmers and rural users. Enables plant disease detection and crop recommendations through accessible, touch-optimized AI workflows.

## Direction & Tone
**Agricultural-Tech Modern.** Professional startup aesthetic, beginner-farmer-friendly, no generic AI visual language. Bold green agricultural palette with clean white breathing room. Touch-first, card-based, minimal cognitive load.

## Differentiation
Agriculture-specific tone in UI copy. Large 48px+ touch buttons for rural accessibility. Zone hierarchy — header (profile/weather), content cards, footer nav. Soft shadows, rounded cards, no clutter. Warm accent color for breathing room. AI shimmer loading effects.

## Color Palette (OKLCH)
| Token | Light | Dark | Usage |
|---|---|---|---|
| primary | 0.73 0.19 142 | 0.75 0.18 140 | Feature actions, accent highlights, success states |
| primary-fg | 0.98 0 0 | 0.12 0 0 | Text on primary backgrounds |
| secondary | 0.92 0.02 120 | 0.18 0 0 | Subtle backgrounds, neutral accents |
| accent | 0.88 0.04 70 | 0.8 0.05 70 | Warm off-white, breathing room, card accents |
| destructive | 0.55 0.22 25 | 0.65 0.19 22 | Alerts, warnings, danger actions |
| border | 0.93 0 0 | 0.22 0 0 | Dividers, subtle edges |
| background | 0.98 0 0 | 0.12 0 0 | Page background |
| card | 1.0 0 0 | 0.15 0 0 | Card surfaces, elevated regions |
| muted | 0.92 0 0 | 0.18 0 0 | Disabled state background, subtle fills |
| foreground | 0.2 0 0 | 0.95 0 0 | Primary text |

## Typography
| Layer | Font | Size | Weight | Usage |
|---|---|---|---|---|
| Display | General Sans | 28-32px | 600-700 | Page titles, feature headlines |
| Body | -apple-system (system sans) | 16px | 400 | Body copy, form labels |
| Button | General Sans | 16-18px | 600 | CTA text, action text |
| Mono | Geist Mono | 12-14px | 400 | Code, diagnostic text |

## Elevation & Depth
- **Flat**: Muted backgrounds (`bg-muted/20`), subtle borders, no shadow — secondary UI
- **Card**: White/dark card surfaces, `shadow-md` (4px 6px -1px), rounded 12px — content containers
- **Elevated**: `shadow-lg` (10px 15px -3px) — popovers, modals, overlays

## Structural Zones
| Zone | Layer | Style | Border | Usage |
|---|---|---|---|---|
| Header | Elevated | `bg-card border-b border-border` | Bottom | Profile, greeting, weather widget |
| Content | Base | `bg-background` | None | Feature cards, forms, main content |
| Card Item | Elevated | `bg-card rounded-xl shadow-md` | None | Feature tile, result card, info box |
| Footer Nav | Elevated | `bg-card border-t border-border` | Top | Bottom navigation, fixed position |
| Muted Region | Subtle | `bg-muted/20` | None | Disabled forms, future features, Coming Soon |

## Spacing & Rhythm
- **Padding**: 16px (body), 24px (cards), 12px (button), 32px (sections)
- **Gap**: 16px (card grid), 8px (form inputs), 12px (button groups)
- **Density**: Generous — rural users benefit from clear visual separation

## Component Patterns
- **Button (Primary)**: `bg-primary text-primary-fg rounded-full h-12 px-6 font-semibold` — CTAs, feature launch
- **Button (Secondary)**: `bg-secondary text-secondary-fg rounded-lg h-12 px-6 border border-border` — Secondary actions
- **Button (Ghost)**: `text-foreground hover:bg-muted/50 rounded-lg h-12 px-6` — Tertiary, nav items
- **Card**: `bg-card rounded-xl p-6 shadow-md` — Feature tiles, results, info
- **Form Input**: `bg-input border border-border rounded-lg px-4 py-2 text-base` — Text fields, selects

## Motion & Animation
| Effect | Duration | Easing | Usage |
|---|---|---|---|
| Transition Smooth | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | All interactive element hover/active states |
| Fade In | 300ms | ease-out | Page load, modal entrance |
| Fade Out | 300ms | ease-out | Page exit, modal close |
| Pulse Green | 2s | cubic-bezier(0.4, 0, 0.6, 1) | Loading indicator, active process |
| Shimmer | 2s | Linear | AI scanning animation, data loading |

## Accessibility
- Min touch target: 48px (buttons, nav items)
- Min text size: 16px (body), 18px (buttons)
- Contrast: AA+ for all text on backgrounds
- Touch-friendly spacing: 16px gaps between interactive elements
- Hindi language support: UI text bilingual toggle

## Anti-Pattern Violations Prevented
- ✗ No purple gradients — agricultural green throughout
- ✗ No default blue CTAs — primary green with intent-based button colors
- ✗ No generic system font — General Sans display font set
- ✗ No uniform rounded-lg — varied radii (6px inputs, 12px cards, 24px buttons)
- ✗ No AI chrome badges — clean card layouts, shimmer loading only
- ✗ No full-page gradients — white/light card backgrounds with subtle accents
- ✗ No flat 2D shadows — soft, intentional shadow hierarchy

## Signature Detail
**AI Shimmer Loading**: When analyzing images or generating recommendations, a smooth shimmer gradient pulse across the card surface signals active processing. Green-focused, agricultural-authentic, 2s loop. Reinforces the AI-powered narrative without cheesy animation.

## Responsive Breakpoints
- **Mobile**: 375px–424px (base)
- **Tablet**: 768px–1024px (`md:`)
- **Desktop**: 1280px+ (`lg:`)

Mobile-first: All default styles for 375px, scaled via `sm:`, `md:`, `lg:` for larger screens.
