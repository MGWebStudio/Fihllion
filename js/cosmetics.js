// Shop cosmetics for the Christmas update: fish skins and hats, drawn on the same pixel grid as the
// goldfish (sprites.js). Nothing in the live game uses this yet; preview/wardrobe.html shows them.
//
// A skin recolours the goldfish's palette letters (K outline, O body, D body shade, L body light,
// Y belly, T fin, t fin stripe, W eye white, E pupil). A patterned skin also has `pattern(x, y, ch)`,
// which returns a colour for that pixel of the fish or nothing to keep the skin's plain colour.
// A hat is drawn with its bottom row on the top of the head (row 4 of the goldfish grid), starting
// `x` pixels from the fish's left edge, like the pilgrim hat and the leaderboard crown.
import { GOLDFISH, FISH_COLOURS } from './sprites.js';

export const RARITY = {
  plankton: { name: 'Plankton', price: 100, colour: '#c4f5d6' },
  schooler: { name: 'Schooler', price: 200, colour: '#62d2f7' },
  rare: { name: 'Rare', price: 400, colour: '#b98aff' },
  deep: { name: 'Deep Cut', price: 750, colour: '#ff8a5c' },
  fihllion: { name: 'One in a Fihllion', price: 1200, colour: '#ffd24d' },
  free: { name: 'Free gift', price: 0, colour: '#ff7fb2' },
};

// A steady pseudo-random number in [0, 1) for a pixel, so patterns look the same every time.
function noise(x, y, seed = 0) {
  let h = Math.imul(x + 101, 374761393) ^ Math.imul(y + 37, 668265263) ^ Math.imul(seed + 7, 982451653);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const BODY = new Set(['O', 'D', 'L']);
const inBlob = (x, y, cx, cy, rx, ry) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;

export const SKINS = [
  {
    id: 'koi', name: 'Koi', rarity: 'rare',
    colours: { K: '#6b3326', O: '#fff6ee', D: '#eadbcf', L: '#ffffff', Y: '#fffaf4', T: '#e5482d', t: '#ff9a7a' },
    // Red patches on a white body, like a kohaku koi.
    pattern(x, y, ch) {
      if (!BODY.has(ch)) return null;
      const red = inBlob(x, y, 14.5, 8, 3.6, 2.4) || inBlob(x, y, 21, 11.5, 2.6, 1.6) || inBlob(x, y, 19.5, 6, 2.2, 1.2);
      if (!red) return null;
      return ch === 'D' ? '#b8301d' : ch === 'L' ? '#ff6b4a' : '#e5482d';
    },
  },
  {
    id: 'midnight', name: 'Midnight', rarity: 'rare',
    colours: { K: '#070b1f', O: '#1d2a5c', D: '#141d44', L: '#3a4f9a', Y: '#8fa3d8', T: '#2b3f88', t: '#7f9ae6', W: '#e8f0ff', E: '#05070f' },
    // A few silver glints along the back.
    pattern(x, y, ch) {
      if (ch === 'L' && noise(x, y, 3) < 0.35) return '#c9d6ff';
      return null;
    },
  },
  {
    id: 'bubblegum', name: 'Bubblegum', rarity: 'schooler',
    colours: { K: '#7a2350', O: '#ff8fc8', D: '#e86aa8', L: '#ffbde0', Y: '#ffe3f2', T: '#ff6fb5', t: '#ffb3da' },
  },
  {
    id: 'ghost', name: 'Ghost', rarity: 'rare',
    // See-through: the water shows through everything but the outline and the eye.
    colours: {
      K: 'rgba(150,200,235,.9)', O: 'rgba(220,240,255,.38)', D: 'rgba(170,205,235,.38)', L: 'rgba(255,255,255,.6)',
      Y: 'rgba(235,248,255,.48)', T: 'rgba(200,232,255,.32)', t: 'rgba(255,255,255,.55)', W: '#ffffff', E: '#16324a',
    },
  },
  {
    id: 'golden', name: 'Golden', rarity: 'fihllion',
    colours: { K: '#7a4a05', O: '#ffcf3a', D: '#e0a412', L: '#fff1a0', Y: '#fff7d0', T: '#f5b81e', t: '#ffe27a' },
    // Sparkles: four-point glints in fixed spots.
    pattern(x, y, ch) {
      if (ch === 'K' || ch === 'W' || ch === 'E') return null;
      const glints = [[15, 7], [21, 12], [5, 9]];
      for (const [gx, gy] of glints) {
        if (x === gx && y === gy) return '#ffffff';
        if (Math.abs(x - gx) + Math.abs(y - gy) === 1) return '#fffbe6';
      }
      return null;
    },
  },
  {
    id: 'candycane', name: 'Candy Cane', rarity: 'schooler', season: 'christmas',
    colours: { K: '#5c1014', O: '#fff6f0', D: '#e9ddd6', L: '#ffffff', Y: '#fff6f0', T: '#e0303a', t: '#fff6f0' },
    // Red and white stripes running diagonally across the body.
    pattern(x, y, ch) {
      if (!BODY.has(ch) && ch !== 'Y') return null;
      if ((x + y) % 6 >= 3) return null;
      return ch === 'D' ? '#b51f2a' : ch === 'L' ? '#ff5a63' : '#e0303a';
    },
  },
  {
    id: 'galaxy', name: 'Galaxy', rarity: 'deep',
    colours: { K: '#0d0624', O: '#2a1b5e', D: '#1a1040', L: '#5b3fb0', Y: '#3a2a80', T: '#3d2a8a', t: '#b48cff', W: '#f4ecff', E: '#07020f' },
    // Stars scattered over a night-sky body, with a purple glow along the middle.
    pattern(x, y, ch) {
      if (!BODY.has(ch) && ch !== 'Y' && ch !== 'T' && ch !== 't') return null;
      const r = noise(x, y, 11);
      if (r < 0.06) return '#ffffff';
      if (r < 0.10) return '#9ff3ff';
      if (r < 0.13) return '#ffb8f2';
      if (BODY.has(ch) && inBlob(x, y, 17, 9.5, 7, 2)) return '#4a2f9a';
      return null;
    },
  },
  {
    id: 'camo', name: 'Camo', rarity: 'plankton',
    colours: { K: '#26300f', O: '#6b7a3a', D: '#4a5a2a', L: '#8a8a52', Y: '#b9b38a', T: '#4a5a2a', t: '#6b7a3a' },
    // Blotches made by smoothing noise over 3x3 cells.
    pattern(x, y, ch) {
      if (!BODY.has(ch) && ch !== 'T') return null;
      const cell = (cx, cy) => noise(Math.floor(cx / 3), Math.floor(cy / 2), 21);
      const v = (cell(x, y) * 2 + cell(x + 1, y) + cell(x, y + 1)) / 4;
      if (v < 0.3) return '#3a4520';
      if (v < 0.5) return '#6b7a3a';
      if (v < 0.68) return '#8a7a4a';
      return '#55663a';
    },
  },
  {
    id: 'zebra', name: 'Zebra Stripes', rarity: 'plankton',
    colours: { K: '#000000', O: '#f4f4f4', D: '#d8d8d8', L: '#ffffff', Y: '#ffffff', T: '#1b1b1b', t: '#f4f4f4' },
    // Black stripes that lean back, two pixels wide.
    pattern(x, y, ch) {
      if (!BODY.has(ch) && ch !== 'Y') return null;
      return (x + Math.floor(y / 2)) % 4 < 2 ? '#1b1b1b' : null;
    },
  },
];

export const HATS = [
  {
    id: 'santa', name: 'Santa Hat', rarity: 'free', season: 'christmas', x: 16,
    rows: [
      'WW.........',
      'WWK.KKK....',
      '.KRKRRRK...',
      '..KRRRRRK..',
      '..KRRRRRRK.',
      '..KrRRRRRK.',
      '.KWWWWWWWWK',
      '.KWwWWwWWwK',
      '.KKKKKKKKKK',
    ],
    colours: { K: '#4a0e12', R: '#e0303a', r: '#a81c26', W: '#fff8f0', w: '#d9d2cc' },
  },
  {
    id: 'beanie', name: 'Beanie', rarity: 'plankton', x: 17,
    rows: [
      '....WWW....',
      '...KWWWK...',
      '..KBBBBBK..',
      '.KBbBbBbBK.',
      '.KBBBBBBBK.',
      'KCCCCCCCCCK',
      'KcCcCcCcCcK',
      'KKKKKKKKKKK',
    ],
    colours: { K: '#132447', B: '#3d7be0', b: '#2a5bb0', C: '#e8eef8', c: '#c3cde0', W: '#ffffff' },
  },
  {
    id: 'cowboy', name: 'Cowboy Hat', rarity: 'schooler', x: 16,
    rows: [
      '...KKK.KKK...',
      '..KhHHKHHhK..',
      '..KHHHHHHHK..',
      '..KbbbbbbbK..',
      '.KKHHHHHHHKK.',
      'KHHHHHHHHHHHK',
      '.KKKKKKKKKKK.',
    ],
    colours: { K: '#3a2210', H: '#9b6a3a', h: '#c08a52', b: '#3b2414' },
  },
  {
    id: 'party', name: 'Party Hat', rarity: 'schooler', x: 19,
    rows: [
      '..WWW..',
      '..WWW..',
      '..KPK..',
      '..KPK..',
      '.KYPYK.',
      '.KPPPK.',
      'KPYPYPK',
      'KPPPPPK',
      'KKKKKKK',
    ],
    colours: { K: '#5a1236', P: '#ff5fa2', Y: '#ffd84d', W: '#7fe7dc' },
  },
  {
    id: 'tophat', name: 'Top Hat', rarity: 'rare', x: 18,
    rows: [
      '.KKKKKKK.',
      '.KhkkkkK.',
      '.KhkkkkK.',
      '.KhkkkkK.',
      '.KhkkkkK.',
      '.KRRRRRK.',
      '.KkkkkkK.',
      'KKKKKKKKK',
    ],
    colours: { K: '#0c0b10', k: '#24222c', h: '#3b3846', R: '#c8283a' },
  },
  {
    id: 'viking', name: 'Viking Helmet', rarity: 'rare', x: 16,
    rows: [
      'C...........C',
      'Cc..KKKKK..cC',
      '.CcKSSSSsKcC.',
      '..KSSSSSSsK..',
      '..KSSSSSSSK..',
      '.KBBBBBBBBBK.',
      '.KBbBbBbBbBK.',
      '.KKKKKKKKKKK.',
    ],
    colours: { K: '#2b2f36', C: '#f3e7c9', c: '#cbb98d', S: '#a7b4c0', s: '#d8e2ea', B: '#c58a3a', b: '#8f5f22' },
  },
  {
    id: 'propeller', name: 'Propeller Cap', rarity: 'deep', x: 17,
    rows: [
      'RRRR.K.YYYY.',
      '.....K......',
      '...KKKKK....',
      '..KRRYBBK...',
      '.KRRRYBBBK..',
      '.KGGGYRRRK..',
      '.KKKKKKKKVVV',
      '..........K.',
    ],
    colours: { K: '#1e1e2a', R: '#e0303a', Y: '#ffd84d', B: '#3d7be0', G: '#3cba62', V: '#e0303a' },
    // The visor sticks out over the forehead, so this hat's bottom row is one lower.
    drop: 1,
  },
  {
    id: 'chef', name: "Chef's Hat", rarity: 'schooler', x: 18,
    rows: [
      '..KK.KK..',
      '.KWWKWWK.',
      'KWWWWWWWK',
      'KWWwWWwWK',
      '.KWWWWWK.',
      '.KWWWWWK.',
      '.KwwwwwK.',
      '.KKKKKKK.',
    ],
    colours: { K: '#6c7a88', W: '#ffffff', w: '#dfe4ea' },
  },
];

const HEAD_TOP = 4; // the goldfish grid row the hats sit on
const skinById = new Map(SKINS.map((skin) => [skin.id, skin]));
const hatById = new Map(HATS.map((hat) => [hat.id, hat]));

// Draws the goldfish in a skin (or its own colours, for no skin) with its top-left at (left, top).
export function paintFish(ctx, skinId, left = 0, top = 0) {
  const skin = skinById.get(skinId);
  const colours = { ...FISH_COLOURS, ...(skin?.colours || {}) };
  GOLDFISH.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.') return;
      ctx.fillStyle = skin?.pattern?.(x, y, ch) || colours[ch];
      ctx.fillRect(left + x, top + y, 1, 1);
    });
  });
}

// Draws a hat on a goldfish whose top-left is at (left, top).
export function paintHat(ctx, hatId, left = 0, top = 0) {
  const hat = hatById.get(hatId);
  if (!hat) return;
  const bottom = top + HEAD_TOP + (hat.drop || 0);
  hat.rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.' || !hat.colours[ch]) return;
      ctx.fillStyle = hat.colours[ch];
      ctx.fillRect(left + hat.x + x, bottom - (hat.rows.length - 1) + y, 1, 1);
    });
  });
}

// How far above the fish's own top edge the tallest hat reaches, so a canvas can leave room for it.
export const HAT_ROOM = Math.max(...HATS.map((hat) => hat.rows.length - 1 - HEAD_TOP - (hat.drop || 0)), 0);

// A canvas with the goldfish dressed in a skin and a hat, one canvas pixel per art pixel.
export function dressedFish(skinId, hatId) {
  const canvas = document.createElement('canvas');
  canvas.width = GOLDFISH[0].length;
  canvas.height = GOLDFISH.length + HAT_ROOM;
  const ctx = canvas.getContext('2d');
  paintFish(ctx, skinId, 0, HAT_ROOM);
  if (hatId) paintHat(ctx, hatId, 0, HAT_ROOM);
  return canvas;
}
