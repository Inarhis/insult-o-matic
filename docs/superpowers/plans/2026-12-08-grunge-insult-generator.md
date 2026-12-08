# Grunge Insult Generator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single-page 2D grunge-flyer insult generator, hosted on GitHub Pages.
**Architecture:** Static site. `insults.js` is a pure ES module (word lists + generator) tested with `node --test`; `app.js` wires it to the DOM; `styles.css` does all the grunge art with CSS + inline SVG noise filters.
**Tech Stack:** HTML, CSS, vanilla JS (ES modules), Google Fonts (Permanent Marker, Special Elite, Rubik Dirt), node:test.
**Spec:** `docs/superpowers/specs/2026-12-08-grunge-insult-generator-design.md`

## Global Constraints
- No build step, no npm dependencies.
- Tone: sarcastic PG-13 roast; no insults about real groups, identity, or looks; no heavy profanity.
- 2D only.

## Review Focus
1. Clicking fast many times — no immediate repeat, animation restarts cleanly.
2. Clipboard API unavailable (http/file) — copy button shows a fallback message instead of throwing.
3. Narrow phone screen — flyer fits, text wraps, no horizontal scroll.
4. Long combo insults — text stays inside the paper.
5. Keyboard users — button reachable, Space/Enter work; insult region is `aria-live`.

---

### Task 1: Insult engine
**Files:** Create `insults.js`, `tests/insults.test.mjs`
**Produces:** `export function createGenerator(rng = Math.random): () => string`; `export const ONE_LINERS: string[]`; `export const ADJECTIVES, NOUNS, PLACES: string[]`.
- [ ] Test: 200 calls all return non-empty strings; no two consecutive results equal; with a seeded rng ≥ 40 distinct results in 200 calls; banned-word list (slurs/identity terms placeholder list) never appears.
- [ ] Run `node --test tests/` → FAIL. Implement (≈50/50 one-liner vs. combo "You [adj] [noun] of a [place]."; reroll on repeat). Run → PASS. Commit.

### Task 2: Page + grunge art
**Files:** Create `index.html`, `styles.css`, `app.js`
**Consumes:** `createGenerator` from Task 1.
- [ ] Flyer layout matching the Figma mockup: title "INSULT-O-MATIC", insult stamp area (`aria-live="polite"`), INSULT ME + COPY buttons, duct tape corners, staples, torn edges (clip-path), SVG turbulence grain overlay, dark concrete wall background.
- [ ] Stamp slam animation (restart via class toggle + reflow), copy with fallback text.
- [ ] Verify in browser at desktop and 375px width; check Review Focus 1–5. Commit.

### Task 3: Ship
- [ ] README; push to public GitHub repo `grunge-insult-generator`; enable Pages from `main` root; confirm live URL loads.
