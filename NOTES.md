# NOTES.md — Playground vs. shadcn/ui

## What shadcn (via Radix) handled that my version missed

### 1. Focus trap edge cases
My modal's focus trap only queries focusable elements once, when the keydown
handler runs. Radix's `FocusScope` (used internally by shadcn's Dialog)
recalculates focusable elements dynamically, so it handles cases where
content changes while the dialog is open. My version would break if the
dialog's content changed after opening — the trap boundaries would go stale.

### 2. Portal rendering and background inertness
shadcn's Dialog renders into a React Portal and automatically marks
background content `aria-hidden` / inert while open, so screen readers
can't reach it even via virtual cursor navigation. My hand-rolled modal
only blocks the background visually and via Tab — a screen reader user
could still navigate into background content that's visually hidden behind
the overlay. This is a real accessibility gap, not just polish.

### 3. Tabs: orientation handling
My Tabs component hardcodes ArrowLeft/ArrowRight navigation. Radix's Tabs
(which shadcn wraps) supports an `orientation` prop that switches to
ArrowUp/ArrowDown for vertical tab layouts automatically. My version has no
such option — it would need a manual rewrite to support a vertical layout.

### 4. Data-state attributes for styling hooks
shadcn's generated components expose `data-state="active"/"inactive"` and
similar attributes so CSS transitions can hook into state changes without
extra JS. My version relies on inline conditional styles only — it works,
but doesn't support CSS-driven enter/exit animations as cleanly.

## What I got right
- Core ARIA roles (`dialog`, `tablist`/`tab`/`tabpanel`) matched shadcn's
  output.
- Roving tabindex pattern on Tabs matched how Radix implements the same
  APG pattern.
- Escape-to-close and focus-return-to-trigger on the modal matched Radix's
  observable behavior in manual testing.

## Takeaway
The core ARIA pattern — roles, keyboard interaction — was very learnable
and I implemented it correctly by hand. What's hard to get right without a
library is the edge cases: dynamic content, portal rendering, background
inertness, orientation variants. That's exactly why teams reach for a
maintained primitive library in production, while still needing to
understand what's actually happening underneath it.