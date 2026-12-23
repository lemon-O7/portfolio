# Design System

## Visual World

**Swiss Field-Manual & Laboratory Instrument Sheet** — a daylight-legible, high-contrast engineering surface built on warm drafting paper (`#F5F4F0`), crisp 1px architectural hairlines (`#D5D2CA`), and committed cobalt ink (`#1B4DFF`). Designed to prove full-stack and AI/ML engineering judgment through inspectable, working artifacts rather than dark-mode terminal clichés or decorative chrome.

## Color Tokens

| Token | Value | Role |
|---|---|---|
| `--bg-ground` | `#F5F4F0` | Primary page canvas (warm stone-white paper) |
| `--bg-surface` | `#FFFFFF` | Elevated workbench sheet and secondary button surface |
| `--bg-well` | `#ECEAE3` | Recessed tab bar and hover well |
| `--bg-signal-soft` | `#FDF3EC` | Synthetic-data notice & status pill surface |
| `--ink-primary` | `#141517` | Primary headings, active telemetry, strong borders |
| `--ink-secondary` | `#4B4E54` | Body copy, stage details, nav links |
| `--ink-muted` | `#5C5F66` | Captions, component metadata, field labels |
| `--accent` | `#1B4DFF` | Primary action fill, active tab, focus ring, selection |
| `--accent-hover` | `#123CD6` | Primary action hover state |
| `--signal-amber` | `#9A4109` | Synthetic-data indicator text |
| `--line-subtle` | `#D5D2CA` | Structural 1px hairlines and dividers |
| `--line-strong` | `#B8B4AA` | Interactive control borders |

## Typography

- **Display (`--font-display`):** `Bricolage Grotesque` (weights 600, 700), tight tracking (`-0.03em` on hero `h1`), `text-wrap: balance`.
- **Body & UI (`--font-sans`):** `Public Sans` (weights 400, 500, 600), 16px base, `1.55`–`1.62` line-height, 58ch–65ch measure.
- **Telemetry & Payloads (`--font-mono`):** `JetBrains Mono` (weights 400, 500) with `tabular-nums`, reserved strictly for queries, latency metrics, component identifiers, and JSON traces.

## Layout & Motion

- **Grid:** 1240px max-width shell with an asymmetric 12-column-proportioned hero (`1.05fr` copy / `0.95fr` interactive workbench), collapsing cleanly at `980px` and `640px`.
- **Motion:** Single authored trace-stepping reveal using `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`, respecting `prefers-reduced-motion: reduce`.
