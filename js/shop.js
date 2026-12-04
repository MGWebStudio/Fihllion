// The shop's rules, shared by the game and the server (worker/src/shop.js): what's for sale, what it
// costs, which items are in this week's shop, and how many Flakes playing earns. The art for every
// item is in cosmetics.js; this file only has what the server needs, so it can't import any drawing.
// Flakes are earned only by playing. Nothing costs real money.
import { hashOf } from './content.js';

// The shop opened with the Christmas update on Nov 30, 2026 (midnight Mountain Time that day). The
// server can open it sooner with SHOP_FROM (the preview server does, for testing).
export const SHOP_OPENS = Date.UTC(2026, 10, 30, 7);

// Earning. A ranked Daily pays its score divided by FLAKES_PER, plus FINISH_BONUS when all seven
// prompts were played. Every ranked Daily ever played pays once, so players who started before the
// shop opened find those Flakes waiting. Endless can't be checked by the server, so it pays a little
// and only a few times a day.
export const FLAKES_PER = 4;
export const FINISH_BONUS = 10;
export const ENDLESS_FLAKES = 2;
export const ENDLESS_PER_DAY = 5;
export const runFlakes = (score, finished) => Math.round(score / FLAKES_PER) + (finished ? FINISH_BONUS : 0);

export const PRICES = { plankton: 100, schooler: 200, rare: 400, deep: 750, fihllion: 1200 };

// Where each kind of item shows: on the fish (skin, hat, face), in the water (anchor, buddy, bubble
// trail, answer board, the whole sea), on the boat (boat, bowl or tank, decor), on the leaderboard
// (name color) and on the player card (card background, title, badges). Boats, the tank and seas are
// drawn in cosmetics-more.js, everything else in cosmetics.js.
export const SLOTS = ['skin', 'hat', 'face', 'buddy', 'anchor', 'bubbles', 'board', 'decor', 'boat', 'bowl', 'sea', 'name', 'card', 'title'];

// rarity: one of PRICES, 'free' (everyone has it), 'default' (what everyone starts with) or 'earn'
// (never sold; see `earn` for how). season: only sold in that season (Christmas is Nov 30-Dec 31, the same
// as the Christmas look), but worn any time once you have it.
const LIST = {
  skin: [
    ['koi', 'rare'], ['midnight', 'rare'], ['bubblegum', 'schooler'], ['ghost', 'rare'], ['golden', 'fihllion'],
    ['candycane', 'schooler', 'christmas'], ['galaxy', 'deep'], ['camo', 'plankton'], ['zebra', 'plankton'],
    ['goldenscales', 'earn'],
  ],
  hat: [
    ['santa', 'free', 'christmas'], ['beanie', 'plankton'], ['cowboy', 'schooler'], ['party', 'schooler'], ['tophat', 'rare'],
    ['viking', 'rare'], ['propeller', 'deep'], ['chef', 'schooler'],
  ],
  face: [['sunglasses', 'plankton'], ['monocle', 'rare'], ['mustache', 'schooler'], ['eyepatch', 'schooler'], ['snorkel', 'rare']],
  anchor: [['gold', 'deep'], ['candycane', 'rare', 'christmas'], ['bowling', 'schooler'], ['boot', 'plankton']],
  buddy: [['snail', 'schooler'], ['shrimp', 'schooler'], ['seahorse', 'rare']],
  bubbles: [['rainbow', 'rare'], ['hearts', 'schooler'], ['stars', 'schooler'], ['snowflakes', 'schooler', 'christmas']],
  board: [['driftwood', 'plankton'], ['chalkboard', 'schooler'], ['neon', 'rare'], ['map', 'rare']],
  decor: [['chest', 'schooler'], ['ship', 'rare'], ['diver', 'schooler'], ['volcano', 'rare']],
  boat: [['pirate', 'deep'], ['canoe', 'schooler'], ['sled', 'rare', 'christmas'], ['raft', 'plankton'], ['yacht', 'deep']],
  bowl: [['square', 'rare']],
  sea: [['purple', 'rare'], ['lava', 'deep'], ['glow', 'rare']],
  name: [['gold', 'fihllion'], ['ocean', 'rare'], ['rainbow', 'deep']],
  card: [['sea', 'default'], ['kelp', 'schooler'], ['sunset', 'schooler'], ['night', 'schooler']],
  title: [['deepdiver', 'rare'], ['planktonhunter', 'schooler'], ['certifiedblub', 'schooler']],
  badge: [['founder', 'earn'], ['snowflake', 'earn', 'christmas'], ['crown', 'earn'], ['brightidea', 'earn'], ['bottle', 'earn']],
};

// Every item, keyed "slot:id" ("skin:koi"), since some ids repeat across slots (a gold anchor and a
// gold name).
export const ITEMS = Object.entries(LIST).flatMap(([slot, rows]) => rows.map(([id, rarity, season]) => ({
  key: `${slot}:${id}`, slot, id, rarity, ...(season ? { season } : {}), price: PRICES[rarity] || 0,
})));
export const ITEM = new Map(ITEMS.map((item) => [item.key, item]));
export const forSale = (item) => Boolean(PRICES[item.rarity]);
// Items everyone has without buying them.
export const GIVEN = ITEMS.filter((item) => item.rarity === 'free' || item.rarity === 'default').map((item) => item.key);

// Seasons run on the same dates as the seasonal looks in theme.js.
const SEASONS = { christmas: { from: [11, 30], to: [12, 31] } };
export function seasonOn(season, date) {
  const range = SEASONS[season];
  if (!range) return false;
  const today = (date.getMonth() + 1) * 100 + date.getDate();
  return today >= range.from[0] * 100 + range.from[1] && today <= range.to[0] * 100 + range.to[1];
}

// This week's shop. Weeks start on Monday, the same as the weekly leaderboard: Day 1 (Nov 3, 2026)
// was a Tuesday, so Mondays are the day numbers divisible by 7. Each week shows the next WEEKLY items
// of a fixed lineup that takes one of each kind of item in turn, so a week has a bit of everything
// and every item comes around before any comes back. Seasonal items aren't in it: they're on their
// own shelf all season. Adding items changes the lineup, so add them on a Monday.
export const WEEKLY = 12;
export const weekStart = (day) => day - (day % 7);
const LINEUP = (() => {
  const bySlot = SLOTS.map((slot) => ITEMS
    .filter((item) => item.slot === slot && forSale(item) && !item.season)
    .sort((a, b) => hashOf(`lineup:${a.key}`) - hashOf(`lineup:${b.key}`)));
  const out = [];
  for (let i = 0; bySlot.some((list) => i < list.length); i += 1) {
    for (const list of bySlot) if (list[i]) out.push(list[i].key);
  }
  return out;
})();

// The week of Mon Nov 30, 2026, when the shop opens, starts at the top of the lineup: one of each kind.
const FIRST_WEEK = 4;
export function weekItems(day) {
  const week = Math.floor(day / 7) - FIRST_WEEK;
  const n = LINEUP.length;
  const start = (((week * WEEKLY) % n) + n) % n;
  return Array.from({ length: Math.min(WEEKLY, LINEUP.length) }, (_, i) => LINEUP[(start + i) % LINEUP.length]);
}

// The seasonal shelf: what's sold only this season, plus the season's free gift.
export const seasonItems = (date) => ITEMS.filter((item) => item.season && item.slot !== 'badge' && seasonOn(item.season, date)).map((item) => item.key);

// Whether an item can be bought on this day: it's in this week's shop or on the seasonal shelf.
export function onSale(key, day, date) {
  const item = ITEM.get(key);
  if (!item || !forSale(item)) return false;
  return item.season ? seasonOn(item.season, date) : weekItems(day).includes(key);
}

// A look is what's worn in each slot: { skin: 'koi', hat: null, ... }. Only known items in their own
// slot are kept.
export function cleanLook(look) {
  const out = {};
  if (!look || typeof look !== 'object') return out;
  for (const slot of SLOTS) {
    const id = look[slot];
    if (typeof id === 'string' && ITEM.has(`${slot}:${id}`)) out[slot] = id;
  }
  return out;
}
