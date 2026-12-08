# INSULT-O-MATIC

Free abuse. No refunds. Est. 2003.

A 2D insult generator styled like a photocopied 2000s grunge flyer stapled to a wall.
Hit **INSULT ME**, tear off a tab for a freebie, or **COPY** the burn to send to a friend.

- Plain HTML, CSS and JavaScript. No build step, no dependencies.
- Grunge textures are SVG noise filters + CSS; the torn edges are re-ripped on every load.
- Insults are PG-13 roasts: never about real groups, identity or looks.

## Run it locally

```bash
python3 -m http.server 8743
```

Then open http://localhost:8743. Tests: http://localhost:8743/tests/test.html

## Add your own insults

Edit the lists at the top of [`insults.js`](insults.js).
