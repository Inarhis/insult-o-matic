import { createGenerator } from './insults.js';

const nextInsult = createGenerator();

const $ = (id) => document.getElementById(id);
const wrap = document.querySelector('.flyer-wrap');
const insultEl = $('insult');
const stampEl = $('stamp');
const tabsEl = $('tabs');

// Restart a CSS animation even if it is already running (fast clicking).
function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth; // force reflow
  el.classList.add(cls);
}

// Give every element with .torn a random ripped-paper edge.
function tearEdges(el, depth = 1.6) {
  const pts = [];
  const step = 3; // percent between teeth
  const jag = () => (Math.random() * depth).toFixed(2);
  for (let x = 0; x <= 100; x += step) pts.push(`${x}% ${jag()}%`);
  for (let y = step; y <= 100; y += step) pts.push(`${100 - jag() / 2}% ${y}%`);
  for (let x = 100; x >= 0; x -= step) pts.push(`${x}% ${100 - jag()}%`);
  for (let y = 100; y >= step; y -= step) pts.push(`${jag() / 2}% ${y}%`);
  el.style.clipPath = `polygon(${pts.join(',')})`;
}
document.querySelectorAll('.torn').forEach((el) => tearEdges(el));

function showInsult() {
  insultEl.textContent = `“${nextInsult()}”`;
  replay(insultEl, 'slam');
  replay(wrap, 'shake');
  setStamp('CERTIFIED BURN');
}

function setStamp(text) {
  stampEl.textContent = text;
  replay(stampEl, 'thunk');
}

async function copyInsult() {
  const text = insultEl.textContent.replace(/^“|”$/g, '');
  try {
    await navigator.clipboard.writeText(text);
    setStamp('COPIED');
  } catch {
    // Older browsers / insecure context: fall back to a hidden textarea.
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
    if (ok) {
      setStamp('COPIED');
    } else {
      // Last resort: select the text so the user can copy it by hand.
      getSelection().selectAllChildren(insultEl);
      setStamp('COPY IT YOURSELF');
    }
  }
}

// Tear-off tabs: each one is a free insult. They grow back when all are gone.
const TAB_COUNT = 8;
function buildTabs() {
  tabsEl.replaceChildren();
  for (let i = 0; i < TAB_COUNT; i++) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.textContent = 'insult-o-matic';
    tab.setAttribute('aria-label', 'Tear off a tab for a free insult');
    tab.addEventListener('click', () => tearTab(tab));
    tabsEl.appendChild(tab);
  }
}

function tearTab(tab) {
  const r = tab.getBoundingClientRect();
  const piece = document.createElement('div');
  piece.className = 'falling-tab';
  piece.textContent = tab.textContent;
  Object.assign(piece.style, {
    left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`,
  });
  piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 200}px`);
  piece.style.setProperty('--rot', `${(Math.random() - 0.5) * 120}deg`);
  document.body.appendChild(piece);
  piece.addEventListener('animationend', () => piece.remove());
  setTimeout(() => piece.remove(), 2000); // reduced-motion safety net

  tab.classList.add('torn-off');
  tab.disabled = true;
  showInsult();

  const visible = [...tabsEl.children].filter((t) => t.offsetParent !== null);
  if (visible.every((t) => t.classList.contains('torn-off'))) setTimeout(buildTabs, 900);
}

$('insult-btn').addEventListener('click', showInsult);
$('copy-btn').addEventListener('click', copyInsult);
buildTabs();
