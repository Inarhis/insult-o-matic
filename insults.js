// Insult engine. Pure module: no DOM, so it can be tested on its own.
// Tone rule: sarcastic PG-13 roast. Never about real groups, identity, or looks.

export const ONE_LINERS = [
  "You're the human equivalent of a buffering icon.",
  "You have the energy of a dial-up modem at 3 a.m.",
  "Your vibe is a burned mix CD with one song on it.",
  "You're the reason the instructions say “do not eat.”",
  "You peaked during a fire drill.",
  "You're a screen-door on a submarine of ideas.",
  "Your personality came free with a cereal box.",
  "You bring the same energy as a wet sock.",
  "Your playlist is just the Windows startup sound on loop.",
  "You're the expired coupon of people.",
  "You're like a pop-up ad nobody can close.",
  "Your brain has too many tabs open and they're all frozen.",
  "You argue like a car alarm: loud, constant, ignored.",
  "You're the lag in everyone's group chat.",
  "If boredom were a band, you'd be the opening act.",
  "You're a participation trophy that lost the participation.",
  "Your best idea is still in beta. Forever.",
  "You have the charisma of a damp cardboard box.",
  "You're the unskippable ad of this conversation.",
  "Even your shadow asked for a transfer.",
  "Your comebacks arrive by snail mail.",
  "You're the parking ticket of friendships.",
  "You run on 2% battery and pure delusion.",
  "Your aura is a beige minivan idling.",
  "You were the plot twist nobody asked for.",
  "Your secret talent is staying secret.",
  "You're a ‘reply all’ in human form.",
  "You're the scratch on everyone's favorite CD.",
  "You have the attention span of a goldfish on espresso.",
  "Calling you mid would be a promotion.",
  "You're as useful as a screensaver.",
  "Your hot takes come out room temperature.",
  "Somewhere, a village is missing its least interesting person.",
  "You're the cold fry at the bottom of the bag.",
  "Your WiFi password is the most mysterious thing about you.",
  "You make elevator music sound like a rebellion.",
  "You're a loading screen with no game after it.",
  "You're the beta version they never patched.",
  "You'd lose a staring contest with a houseplant.",
  "You're a sticky note that fell off the fridge.",
];

export const ADJECTIVES = [
  "lukewarm", "soggy", "off-brand", "expired", "half-charged", "unplugged",
  "glitchy", "moist", "flat", "discount", "knock-off", "rusty", "beige",
  "pixelated", "crusty", "deflated", "secondhand", "malfunctioning",
  "unflavored", "low-budget", "lint-covered", "warm-ish", "fossilized",
  "unsubscribed", "dial-up", "out-of-tune", "scratched", "clearance-bin",
  "watered-down", "buffering", "overcooked", "unseasoned", "fake-leather",
  "decaf", "Velcro", "two-star", "self-checkout", "bootleg",
];

export const NOUNS = [
  "sock puppet", "traffic cone", "potato chip", "mall kiosk", "fax machine",
  "screensaver", "rubber chicken", "pop-up ad", "sea cucumber", "flip phone",
  "lawn gnome", "parking meter", "pool noodle", "lava lamp", "Tamagotchi",
  "car alarm", "foam finger", "kazoo", "garden hose", "mixtape",
  "bean bag", "shopping cart", "snow globe", "cassette tape", "doorstop",
  "spork", "mousepad", "hall monitor", "dust bunny", "punch card",
  "ringtone", "fanny pack", "bobblehead", "rice cake", "sticky note",
  "printer jam", "ceiling fan", "gas station hot dog",
];

export const PLACES = [
  "a parking lot", "a dentist's waiting room", "a closed Blockbuster",
  "a gas station bathroom", "a school bus", "the DMV", "a mall food court",
  "a dollar store", "a laundromat", "a bowling alley", "a vending machine",
  "a Tuesday afternoon", "a group project", "a dial-up connection",
  "a lost-and-found bin", "a fire drill", "a voicemail", "a car wash",
  "a skate park", "a motel lobby", "a rained-out concert", "a PTA meeting",
  "a soggy cereal bowl", "an empty mosh pit", "a broken jukebox",
  "a 3 a.m. infomercial", "the clearance aisle", "a dead mall",
];

const TEMPLATES = [
  (a, n, p) => `You ${a} ${n} of ${p}.`,
  (a, n) => `You absolute ${a} ${n}.`,
  (a, n, p) => `Look at you, the ${a} ${n} of ${p}.`,
  (a, n) => `Nobody asked, you ${a} ${n}.`,
  (a, n, p) => `You have the vibes of a ${a} ${n} in ${p}.`,
  (a, n) => `Sit down, you ${a} ${n}.`,
  (a, n, p) => `Even ${p} doesn't want you, you ${a} ${n}.`,
];

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Returns a function that produces a new insult each call and never
 * repeats the previous one back-to-back.
 * @param {() => number} rng  returns a float in [0, 1)
 * @returns {() => string}
 */
export function createGenerator(rng = Math.random) {
  const pick = (list) => list[Math.floor(rng() * list.length) % list.length];
  let last = null;
  let nudge = 0; // used to escape a stuck rng

  const make = () => {
    if (rng() < 0.4) return pick(ONE_LINERS);
    const tpl = pick(TEMPLATES);
    return capitalize(tpl(pick(ADJECTIVES), pick(NOUNS), pick(PLACES)));
  };

  return function next() {
    let s = make();
    for (let tries = 0; s === last && tries < 10; tries++) s = make();
    if (s === last) {
      // rng is stuck: walk through the one-liners deterministically.
      nudge = (nudge + 1) % ONE_LINERS.length;
      s = ONE_LINERS[nudge] === last ? ONE_LINERS[(nudge + 1) % ONE_LINERS.length] : ONE_LINERS[nudge];
    }
    last = s;
    return s;
  };
}
