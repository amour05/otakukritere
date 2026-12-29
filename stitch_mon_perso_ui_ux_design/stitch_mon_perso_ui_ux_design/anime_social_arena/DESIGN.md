---
name: Anime Social Arena
colors:
  surface: '#faf8ff'
  surface-dim: '#d5d9f0'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3ff'
  surface-container: '#ebedff'
  surface-container-high: '#e3e7fe'
  surface-container-highest: '#dee1f9'
  on-surface: '#161b2b'
  on-surface-variant: '#464554'
  inverse-surface: '#2b3041'
  inverse-on-surface: '#eff0ff'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#8127cf'
  on-secondary: '#ffffff'
  secondary-container: '#9c48ea'
  on-secondary-container: '#fffbff'
  tertiary: '#006c49'
  on-tertiary: '#ffffff'
  tertiary-container: '#00885d'
  on-tertiary-container: '#000703'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#faf8ff'
  on-background: '#161b2b'
  surface-variant: '#dee1f9'
typography:
  display-hero:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Montserrat
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  score-display:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  score-display-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-tag:
    fontFamily: Montserrat
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.25rem
  margin-mobile: 1rem
  margin-tablet: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style

This design system establishes an elevated, contemporary aesthetic tailored for a competitive anime trivia and social gaming experience. Instead of succumbing to the dark, hyper-saturated, neon-heavy tropes typical of traditional gaming UIs, the system takes deliberate inspiration from modern editorial luxury, high-end fintech, and crisp social platforms. 

The aesthetic is luminous, structured, and expansive:
- **Atmosphere:** Light, clean, and breathable with purposeful negative space that allows character artwork, match states, and competitive rankings to command attention without visual noise.
- **Tone & Mood:** High-energy yet disciplined, competitive yet inviting, stylishly youthful without feeling immature.
- **Design Philosophy:** Minimalist foundations grounded in deep navy typography, accented by fluid electric indigo-to-purple gradients that signal stakes, victories, and pivotal interactions. Tactile precision and micro-elevations substitute for heavy styling.

## Colors

The color architecture is built around an airy, high-contrast light mode with surgical applications of saturated accents:

- **Primary (`#6366F1` - Electric Indigo):** The active anchor. Used for primary interactive triggers, focused states, countdown timers, and core touchpoints.
- **Secondary (`#A855F7` - Vivid Violet):** Paired with the primary to form the key brand gradient (linear 135deg from `#6366F1` to `#A855F7`), reserved for hero CTAs, rank-up moments, win streaks, and high-tier achievements.
- **Neutral Core (`#0B1020` - Deep Navy):** Replaces pure black for headings, primary text, active tab bars, and high-impact structural anchors, lending an editorial weight without harsh digital contrast.
- **Canvas & Surface Neutrals:**
  - Base Canvas: `#F8FAFC`
  - Elevated Card Surfaces: `#FFFFFF`
  - Structural Recessed Wells: `#F1F5F9`
  - Subtle Dividing Lines: `#E2E8F0`
  - Muted Copy & Meta Labels: `#64748B`
- **Feedback Accents:**
  - Success / Correct Answer: `#10B981` (Subtle Emerald)
  - Error / Penalty / Streak Loss: `#EF4444` (Refined Crimson)

## Typography

The type system blends structural punch with friendly, effortless readability across high-speed gameplay:

- **Headlines, Metric Counters & Leaderboard Scores:** Anchored in **Montserrat**. Its geometric proportions, wide aperture, and decisive weights deliver a competitive edge, framing match wins, character tags, and countdowns with visual punch.
- **Body Text, Trivia Content & Labels:** Powered by **Plus Jakarta Sans** (offering optimal geometric synergy with warm, organic touchpoints). It provides immediate visual clarity under tight timer constraints and avoids visual fatigue during long sessions.
- **Uppercase Discipline:** Apply `label-tag` in uppercase with letter-spacing for category pills, anime franchise identifiers, match statuses (e.g., `ROUND 1`, `MATCH POINT`), and player tiers.

## Layout & Spacing

The layout embraces generous negative space to cultivate a calm, elevated environment during fast-paced social play:

- **Mobile First Container:** A 4-column fluid layout with a maximum handheld content width of 480px, transitioning to an 8-column layout on tablets (maximum reading canvas 720px).
- **Rhythm & Padding:** Strict 8pt structural rhythm. Compact units (`space-xs`, `space-sm`) are dedicated to badge internal spacing and icon pairings. Larger tokens (`space-lg`, `space-xl`) separate trivia cards, duel participant profiles, and primary action docks.
- **Safe Area Anchoring:** Top navigation and persistent bottom gameplay triggers respect safe area insets, reserving floating action docks that hover cleanly above the canvas.

## Elevation & Depth

Visual hierarchy uses crisp, ambient soft-shadows and subtle micro-borders, maintaining a light, weightless feel:

- **Flat Canvas:** Background canvas sits at `#F8FAFC`. It does not use drop shadows.
- **Card Tier (Level 1):** Solid `#FFFFFF` background bound by a hairline outline (`1px solid #F1F5F9`) and backed by an ultra-soft ambient shadow: `box-shadow: 0 4px 20px -2px rgba(11, 16, 32, 0.04), 0 2px 6px -1px rgba(11, 16, 32, 0.02)`.
- **Floating Controls & Modals (Level 2):** Elevated action trays, answer sheet overlays, and real-time pop-ups feature an indigo-tinted soft dispersion: `box-shadow: 0 12px 32px -4px rgba(99, 102, 241, 0.08), 0 4px 12px -2px rgba(11, 16, 32, 0.04)`.
- **Pressed & Active Feedback:** Elimination of harsh skeuomorphism. Active buttons sink downward by `1px` with reduced shadow offset, giving immediate physical feedback on tap.

## Shapes

The design uses a clean, rounded shape scale that balances contemporary software polish with approachable, casual gaming vibes:

- **Core Radius (`rounded-lg` / 1rem / 16px):** Standard for quiz option tiles, match cards, list modules, and input blocks.
- **Large Surface Radius (`rounded-xl` / 1.5rem / 24px):** Applied to full-width character duel cards, score summaries, and bottom sheets.
- **Full Pill (`9999px`):** Reserved for category chips, live countdown pills, ranking badges, and primary action buttons.

## Components

### Buttons
- **Primary Gradient CTA:** Full-width height of 56px on mobile for thumb reach. Background is a linear gradient (135deg, `#6366F1` to `#A855F7`), text is pure `#FFFFFF` using `Montserrat SemiBold`, with roundedness of 9999px (pill).
- **Secondary / Action Ghost:** White surface with `1.5px solid #E2E8F0`, deep navy text (`#0B1020`), transitioning to a light `#F1F5F9` on tap.
- **Answer Selection Buttons:** 60px minimum height. In idle state: white background, `1px solid #F1F5F9`, ambient drop shadow. In selected state: `2px solid #6366F1`, background tinted with `#6366F1` at 4% opacity. Correct state fills with `#10B981` at 10% opacity with emerald outline; penalty state transitions to `#EF4444` at 10% opacity with crimson outline.

### Cards
- Standard gameplay card sits on `#FFFFFF` with `rounded-xl` (24px), framed with a single `1px solid #F1F5F9` line.
- Ample inner padding (`space-lg` / 24px) ensures character portraits, anime source labels, and quote text never crowd the container edge.

### Chips & Badges
- **Franchise & Meta Tags:** Height of 28px, pill-shaped, neutral fill `#F1F5F9` with deep navy text `#0B1020` and `label-tag` typography.
- **Rank / Streak Indicators:** Gradient fill (`#6366F1` to `#A855F7`) with bold white monospace or geometric numbers.

### Lists & Leaderboards
- Player rows feature a flat-to-elevated architecture: transparent row containers divided by hairline separators `#F1F5F9`, with the top 3 podium entries highlighted inside individual white elevation cards.
- Avatar frames are circular, outlined by a 2px offset border in primary indigo for the current authenticated user.

### Inputs & Search
- Generous 52px height with continuous `rounded-lg` (16px), background in `#F8FAFC`, transitioning to `#FFFFFF` with a `1.5px solid #6366F1` focus ring. Muted placeholder in `#64748B`.

### Game Timer & Match Dynamics
- **Countdown Bar:** Slender 6px linear indicator with a pill radius, animated smoothly from indigo to violet, shifting to `#EF4444` when under 3 seconds remaining.