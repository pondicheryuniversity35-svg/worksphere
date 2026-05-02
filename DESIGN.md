# Design Brief — WorkSphere

**Purpose**: Enterprise HR management dashboard requiring trust, data density, and premium SaaS polish. 8 modules (Employee, Attendance, Leave, Payroll, Performance, Task, Documents, Dashboard).

**Tone**: Premium SaaS — refined, intentional, dark-first glassmorphism. Confident, not playful. Professional minimalism with subtle depth.

**Differentiation**: Glassmorphism frosted cards with `backdrop-blur-md`, per-module accent color badges, inline edit states (Admin), smooth micro-interactions, intentional dark mode tuning.

## Color Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Background | `0.98 0 0` (Off-white) | `0.12 0 0` (Deep charcoal) | Page background |
| Foreground | `0.12 0 0` | `0.92 0 0` | Text & interactive elements |
| Card | `0.99 0 0` | `0.16 0 0` | Surface elevation |
| Primary | `0.50 0.18 250` (Blue) | `0.62 0.18 250` | Employee module, CTA |
| Secondary | `0.65 0.16 180` (Teal) | `0.58 0.20 180` | Attendance, hierarchy |
| Accent | `0.70 0.15 80` (Amber) | `0.75 0.15 80` | Payroll highlights, focus |
| Destructive | `0.55 0.22 25` (Red) | `0.65 0.19 22` | Delete, danger |
| Sidebar | `0.98 0 0` | `0.16 0 0` | Left nav background |

**Chart colors**: Primary (blue), Secondary (teal), Emerald (green), Amber (gold), Orange (accent).

## Typography

| Role | Font | Size | Weight |
|------|------|------|--------|
| Display (headings) | Space Grotesk | 2.25rem–1.125rem | 700 |
| Body (content) | General Sans | 1rem–0.875rem | 400–600 |
| Mono (code/data) | Geist Mono | 0.875rem | 400 |

Type scale: 1.125× progression. Hierarchy via size, weight, color, spacing.

## Structural Zones

| Zone | Treatment | Depth |
|------|-----------|-------|
| Sidebar | Fixed left, dark `--sidebar` bg, module nav pills with active accent | None (layered) |
| Topbar | Subtle `border-b`, search/profile/lang/dark toggle, light elevation | Elevated |
| Content Grid | Cards on `--background`, glass effect w/ `backdrop-blur-md` | Frosted glass |
| Modals | Centered, frosted glass w/ higher blur, shadow-lg | Float over content |
| Footer | When present, `bg-muted/40` with `border-t` | Muted |

## Component Patterns

- **Buttons**: Solid primary/secondary for CTAs, ghost for tertiary, destructive for delete. Hover: opacity shift + lift (shadow-md). Size: 2.5rem (lg), 2.25rem (md), 2rem (sm).
- **Cards**: Frosted glass via `glass-card` utility — `bg-card/40 backdrop-blur-md border border-white/10`. No heavy shadows; rely on backdrop.
- **Tables**: Data-dense, stripe rows alternating `bg-muted/20`, hover highlight on `bg-primary/5`. Module badges inline.
- **Forms**: Input `bg-input` with `border-border`, focus `ring-2 ring-primary`. Inline labels, no floating placeholders.
- **Module Badges**: `.accent-{module}` — Employee (blue), Attendance (teal), Payroll (amber), Performance (purple), Leave (emerald).

## Motion & Animation

| Trigger | Animation | Duration | Curve |
|---------|-----------|----------|-------|
| Page load | `fade-in` | 0.3s | ease-out |
| Dropdown/modal open | `slide-down` | 0.3s | ease-out |
| State change | `pulse-soft` (loading) | 2s | cubic-bezier |
| All interactions | `transition-smooth` | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) |

No bouncy animations; no decorative keyframe abuse. Every motion serves clarity.

## Constraints

- Dark mode is primary; light mode is secondary polish.
- Role-aware: Admin sees edit icons/inline states; Viewer sees read-only UI.
- Session timeout & failed login lockout UI must be prominent but non-alarming.
- CSV export, language toggle (EN/HI/TA/FR/ES) visible in topbar.
- Accessibility: AA+ contrast enforced in both themes via OKLCH L values.
- No decorative gradients on text or body; gradients reserved for data viz (charts).

## Signature Detail

**Glassmorphism frosted cards**: The visual anchor of WorkSphere. Cards use `bg-card/40 backdrop-blur-md` creating depth without material shadows. Borders at `border-white/10` provide subtle separation. Dark mode cards (`bg-card at 0.16 L`) maintain readability while appearing "floating" — this is the product's most recognizable detail.
