# Grunge Insult Generator — Design (short)

**Why:** a fun side quest. Success = it makes people laugh and looks like a 2000s grunge flyer.

**Goals**
- One 2D web page styled like a photocopied grunge flyer stapled to a wall: torn paper, xerox grain, duct tape, marker + typewriter fonts, muddy green / rust / off-black palette.
- "INSULT ME" button stamps a new insult onto the flyer with a slam animation; copy button.
- Insults: hand-written one-liners + mad-libs combos so repeats are rare.

**Non-goals:** accounts, backend, sharing beyond copy, 3D.
**Anti-goals:** insults about real groups, identity, or looks; heavy profanity. Tone = sarcastic PG-13 roast.

**Approaches considered**
- Plain HTML/CSS/JS, no build step (picked — simplest, hosts free on GitHub Pages).
- Canvas-drawn page (more work, worse text/accessibility, no visual gain).
- React/Vite (overkill for one page).

**Decided with user:** Figma mockup first; code in VS Code; public GitHub repo + GitHub Pages.
**Left to builder:** exact copy, texture technique (SVG noise filters + CSS), layout details.
