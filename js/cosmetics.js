// Shop cosmetics for the Christmas update: fish skins and hats, drawn on the same pixel grid as the
// goldfish (sprites.js). The shop (shop-ui.js), the game world (world.js) and the leaderboard draw
// them; preview/wardrobe.html shows them all. Prices and what's for sale are in shop.js.
//
// A skin recolours the goldfish's palette letters (K outline, O body, D body shade, L body light,
// Y belly, T fin, t fin stripe, W eye white, E pupil). A patterned skin also has `pattern(x, y, ch)`,
// which returns a colour for that pixel of the fish or nothing to keep the skin's plain colour.
// A hat is drawn with its bottom row on the top of the head (row 4 of the goldfish grid), starting
// `x` pixels from the fish's left edge, like the pilgrim hat and the leaderboard crown.
import { GOLDFISH, FISH_COLOURS, BOAT, SANTA_HAT, boat, paintCrown } from './sprites.js';

export const RARITY = {
  plankton: { name: 'Plankton', price: 100, colour: '#c4f5d6' },
  schooler: { name: 'Schooler', price: 200, colour: '#62d2f7' },
  rare: { name: 'Rare', price: 400, colour: '#b98aff' },
  deep: { name: 'Deep Cut', price: 750, colour: '#ff8a5c' },
  fihllion: { name: 'One in a Fihllion', price: 1200, colour: '#ffd24d' },
  free: { name: 'Free gift', price: 0, colour: '#ff7fb2' },
  earn: { name: 'Earn only', price: 0, colour: '#ff7fb2' },
  default: { name: 'Default', price: 0, colour: '#a4c2d0' },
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
    id: 'goldenscales', name: 'Golden Scales', rarity: 'earn', earn: 'Find a One in a Fihllion answer',
    colours: { K: '#5a3604', O: '#f2b220', D: '#c98a0e', L: '#ffe27a', Y: '#fff1b0', T: '#e8a218', t: '#ffd75a' },
    // Rows of little scale arcs that catch the light, so it reads differently from the Golden skin.
    pattern(x, y, ch) {
      if (!BODY.has(ch)) return null;
      const row = Math.floor(y / 2);
      const across = (x + (row % 2) * 2) % 4;
      if (y % 2 === 0 && across === 1) return '#fff6c8';
      if (y % 2 === 1 && (across === 0 || across === 2)) return '#a9700a';
      return null;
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
    // The same hat the goldfish wears on the Christmas lake (sprites.js).
    id: 'santa', name: 'Santa Hat', rarity: 'free', season: 'christmas',
    x: SANTA_HAT.x, rows: SANTA_HAT.rows, colours: SANTA_HAT.colours,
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

// Face stuff, drawn over the goldfish at (x, y) on its grid. The eye is columns 22-26, rows 6-9.
export const FACES = [
  {
    id: 'sunglasses', name: 'Sunglasses', rarity: 'plankton', x: 18, y: 6,
    rows: [
      '...KKKKKKK',
      'KKKKLLLlLK',
      '...KLLLLLK',
      '...KKLLLKK',
    ],
    colours: { K: '#111216', L: '#2b2f3a', l: '#9fb6dc' },
  },
  {
    id: 'monocle', name: 'Monocle', rarity: 'rare', x: 21, y: 5,
    rows: [
      '..GGG..',
      '.G...G.',
      'G.....G',
      'G.....G',
      '.G...G.',
      '..GgG..',
      '...g...',
      '..g....',
      '.g.....',
    ],
    colours: { G: '#ffcf3a', g: '#c9a227' },
  },
  {
    id: 'mustache', name: 'Mustache', rarity: 'schooler', x: 21, y: 10,
    rows: [
      '...mMMMMM',
      '.MMMMMMMM',
      'MM.......',
    ],
    colours: { M: '#3b2414', m: '#6b4a2a' },
  },
  {
    id: 'eyepatch', name: 'Eye Patch', rarity: 'schooler', x: 16, y: 3,
    rows: [
      'SS............',
      '..SS..........',
      '....SS.....SSS',
      '.....SPPPPPS..',
      '......PPPPP...',
      '......PpPPP...',
      '.......PPP....',
    ],
    colours: { S: '#3a2414', P: '#141414', p: '#3a3a3a' },
  },
  {
    id: 'snorkel', name: 'Snorkel Mask', rarity: 'rare', x: 17, y: 0,
    rows: [
      '..YYY......',
      '..Y........',
      '..Y........',
      '..Y........',
      '..Y.FFFFFFF',
      'SSYSFgggggF',
      '....Fg...gF',
      '....Fg...gF',
      '....Fg...gF',
      '....FgggggF',
      '....FFFFFFF',
    ],
    colours: { Y: '#ffd84d', F: '#2f6fe0', S: '#1e1e2a', g: 'rgba(200,240,255,.7)' },
  },
];

// Anchors drag the answer board down every round. Each fits the same 17-wide box as the plain
// anchor in sprites.js, with a ring or loop at the top for the rope.
const RING = ['......AAAAA......', '.....AB...BA.....', '.....AB...BA.....', '......AABAA......'];
const PLAIN_ANCHOR = [
  ...RING,
  '.......ABA.......', '...AAAAACAAAAA...', '...ABBBBCBBBBA...', '...AAAAACAAAAA...', '.......ACA.......',
  '.......ACA.......', '.......ACA.......', 'AA.....ACA.....AA', 'ABA....ACA....ABA', 'ACBA...ACA...ABCA',
  'AACBA..ACA..ABCAA', '.AACBAAACAAABCAA.', '..AACBBBCBBBCAA..', '...AAACCCCCAAA...', '......AAAAA......',
];
function bowlingBall() {
  const rows = [...RING];
  const holes = new Set(['11,4', '13,5', '11,7']);
  for (let y = 0; y < 15; y += 1) {
    let row = '';
    for (let x = 0; x < 17; x += 1) {
      const dx = x + 0.5 - 8.5;
      const dy = y + 0.5 - 7.5;
      const d = Math.hypot(dx, dy);
      if (d > 7.6) row += '.';
      else if (d > 6.7) row += 'K';
      else if (holes.has(`${x},${y}`)) row += 'H';
      else if ((x === 5 && y === 3) || (x === 4 && y === 4) || (x === 5 && y === 4)) row += 's';
      else if (dx - dy > 6) row += 'b';
      else if (dx + dy > 5.5) row += 'd';
      else row += 'B';
    }
    rows.push(row);
  }
  return rows;
}
export const ANCHORS = [
  {
    id: 'gold', name: 'Gold Anchor', rarity: 'deep', rows: PLAIN_ANCHOR,
    colours: { A: '#7a4a05', B: '#e0a412', C: '#fff1a0' },
    pattern: (x, y, ch) => ((x === 8 && y === 9) || (x === 4 && y === 13) ? '#ffffff' : null),
  },
  {
    id: 'candycane', name: 'Candy Cane Anchor', rarity: 'rare', season: 'christmas', rows: PLAIN_ANCHOR,
    colours: { A: '#5c1014', B: '#fff6f0', C: '#fff6f0' },
    pattern: (x, y, ch) => (ch !== 'A' && (x + y) % 4 < 2 ? '#e0303a' : null),
  },
  {
    id: 'bowling', name: 'Bowling Ball', rarity: 'schooler', rows: bowlingBall(),
    colours: { A: '#47596a', B: '#8ba4b4', C: '#d3e4ec', K: '#141a3e', H: '#06081a', s: '#9fb4ff', b: '#3f55c8', d: '#1f2b78' },
    // The ball's own body colour is B; the ring keeps the plain anchor's metal.
    pattern: (x, y, ch) => (y >= 4 && ch === 'B' ? '#2b3a9f' : null),
  },
  {
    id: 'boot', name: 'Old Boot', rarity: 'plankton',
    rows: [
      '.....LLL.........',
      '....L...L........',
      '...KKKKKKKK......',
      '...KBBBBBBK......',
      '...KBwBwBBK......',
      '...KBBwBwBK......',
      '...KBwBwBBK......',
      '...KBBwBwBK......',
      '...KBBBBBBK......',
      '...KBBBpBBK......',
      '...KBBBBBBKKKK...',
      '...KBBBBBBBBBBKK.',
      '...KBBBBBBBBpBBBK',
      '...KBBBBBBBBBBBBK',
      '...KSSSSSSSSSSSSK',
      '...KKKKKKKKKKKKgK',
      '...............g.',
      '..............g..',
    ],
    colours: { K: '#2a1a0e', B: '#6b4423', w: '#d8c8a8', S: '#3a2a1a', L: '#c9b48a', p: '#8a5a33', g: '#3cba62' },
  },
];

// Buddies swim next to your fish. Their own little sprites, a bit smaller than the goldfish.
export const BUDDIES = [
  {
    id: 'snail', name: 'Snail', rarity: 'schooler',
    rows: [
      '.....SSSS.....',
      '....SssssS..E.',
      '...SsSSSSsS.bE',
      '...SsSssSsS.b.',
      '...SsSsSsSS.b.',
      '...SsSSsSS.bbb',
      '....SSSSSbbbbb',
      '.bbbbbbbbbbbb.',
    ],
    colours: { S: '#7a3e1a', s: '#e0973f', b: '#c9d68a', E: '#1e1e2a' },
  },
  {
    id: 'shrimp', name: 'Shrimp', rarity: 'schooler',
    rows: [
      '..........AA..',
      '....PPPPP...A.',
      '..PPpPpPPPP.E.',
      '.PPpPpPpPPPPP.',
      'TPPPPPPPPPPP..',
      'TT.l.l.l.l....',
    ],
    colours: { P: '#ff7f6e', p: '#ffb3a6', T: '#e85a4a', l: '#e85a4a', A: '#ffb3a6', E: '#1e1e2a' },
  },
  {
    id: 'seahorse', name: 'Seahorse', rarity: 'rare',
    rows: [
      '...HH...',
      '..HHHH..',
      '..HEhHHH',
      '..HHH...',
      '.fHHH...',
      'fHhHH...',
      'fHhHHH..',
      '.HhHH...',
      '..HHH...',
      '...HH...',
      '..HH....',
      '.HH.H...',
      '..HHH...',
    ],
    colours: { H: '#ffb84d', h: '#ffe08a', E: '#1e1e2a', f: '#ff8a5c' },
  },
];

// Earn-only badges, shown on the player card. Never sold.
export const BADGES = [
  {
    id: 'founder', name: 'Founder', earn: 'One of the first 10 people to play ranked',
    rows: ['RR.....BB', '.RR...BB.', '..RR.BB..', '...KKK...', '..KYYYK..', '.KYYyYYK.', '.KYyyyYK.', '.KYYyYYK.', '..KYYYK..', '...KKK...'],
    colours: { R: '#e0303a', B: '#3d7be0', K: '#7a4a05', Y: '#ffcf3a', y: '#fff1a0' },
  },
  {
    id: 'snowflake', name: 'Snowflake', earn: 'Play every December Daily', season: 'christmas',
    rows: ['....W....', '.W..W..W.', '..W.W.W..', '...WWW...', 'WWWWBWWWW', '...WWW...', '..W.W.W..', '.W..W..W.', '....W....'],
    colours: { W: '#dff6ff', B: '#7fe7dc' },
  },
  {
    id: 'crown', name: 'Crown Trim', earn: 'Finish #1 on a daily leaderboard',
    rows: ['Y...Y...Y', 'YY.YYY.YY', 'YYYYRYYYY', 'YYYYYYYYY', 'yyyyyyyyy'],
    colours: { Y: '#ffc94d', y: '#d98a12', R: '#ff5a6e' },
  },
  {
    // One of a kind (`one`): given by hand to the player whose feedback asked for a currency and
    // rewards to unlock, which became the shop. Who has it is kept on the server, not here.
    id: 'brightidea', name: 'Bright Idea', earn: 'Came up with the shop. Only one exists', one: true,
    rows: [
      '.....r.....',
      '.r.......r.',
      '...OOOOO...',
      'r.OWYYYYO.r',
      '.OWYffYfYO.',
      '.OYfEfffYO.',
      '.OYYffYfYO.',
      '..OYYYYYO..',
      '...OYYYO...',
      '....SSS....',
      '....sss....',
      '....SSS....',
      '.....s.....',
    ],
    colours: { r: '#ffe08a', O: '#d98a12', Y: '#fff1a0', W: '#ffffff', f: '#ff8a1e', E: '#1e1e2a', S: '#a4c2d0', s: '#6f8a99' },
  },
  {
    // Given by hand from the dashboard (Thank them, on a player's feedback). Who has it is kept on
    // the server, in `owned`.
    id: 'bottle', name: 'Message in a Bottle', earn: 'Sent feedback that made the game better',
    rows: [
      '...ccc...',
      '...cCc...',
      '...KGK...',
      '...KwK...',
      '..KGGGK..',
      '.KGwGGGK.',
      '.KwPPPGK.',
      '.KwlllGK.',
      '.KGPPPGK.',
      '.KGlllGK.',
      '.KGPPPgK.',
      '..KKKKK..',
    ],
    colours: { c: '#8a5524', C: '#c98a4a', K: '#1f6f5c', G: '#7fe0c4', g: '#5cc4a6', w: '#e8fff8', P: '#fff1c9', l: '#b9905a' },
  },
];

// Bubble trails: what rises behind your fish as it sinks. Each has a few shapes the trail cycles
// through. Snowflakes are Christmas only.
export const BUBBLES = [
  {
    id: 'rainbow', name: 'Rainbow Bubbles', rarity: 'rare',
    shapes: [['.BB.', 'B.wB', 'B..B', '.BB.']],
    tints: ['#ff5a63', '#ff9a3c', '#ffd84d', '#5fd36a', '#4fb6ff', '#b98aff'],
  },
  {
    id: 'hearts', name: 'Hearts', rarity: 'schooler',
    shapes: [['.B.B.', 'BBBBB', '.BBB.', '..B..'], ['B.B', 'BBB', '.B.']],
    tints: ['#ff7fb2', '#ff5a8a'],
  },
  {
    id: 'stars', name: 'Stars', rarity: 'schooler',
    shapes: [['..B..', 'BBBBB', '.BBB.', '.B.B.'], ['.B.', 'BBB', '.B.']],
    tints: ['#ffd84d', '#fff1a0'],
  },
  {
    id: 'snowflakes', name: 'Snowflakes', rarity: 'schooler', season: 'christmas',
    shapes: [['..B..', 'B.B.B', '.BBB.', 'B.B.B', '..B..'], ['.B.', 'BBB', '.B.']],
    tints: ['#ffffff', '#cfefff'],
  },
];

// The goldfish with a trail of bubbles rising behind it.
export function bubbleTrail(bubbleId, look = {}) {
  const trail = BUBBLES.find((item) => item.id === bubbleId);
  const fish = dressedFish(look.skin, look.hat, look.face);
  const canvas = document.createElement('canvas');
  canvas.width = fish.width;
  canvas.height = fish.height + 14;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(fish, 0, 14);
  // Fixed spots that drift up and back from the fish's mouth.
  const spots = [[25, 15], [21, 10], [24, 5], [18, 3], [13, 8], [9, 1]];
  spots.forEach(([x, y], i) => {
    const shape = trail.shapes[i % trail.shapes.length];
    ctx.fillStyle = trail.tints[i % trail.tints.length];
    shape.forEach((row, dy) => [...row].forEach((ch, dx) => {
      if (ch === 'B') ctx.fillRect(x + dx, y + dy, 1, 1);
    }));
    if (shape[1]?.includes('w')) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + shape[1].indexOf('w'), y + 1, 1, 1);
    }
  });
  return canvas;
}

// Answer boards: the sign your answer hangs on (world.js drawSign draws the plain wooden one).
// Each swaps the wood's colours, and some add a touch of their own.
export const BOARDS = [
  {
    id: 'driftwood', name: 'Driftwood', rarity: 'plankton',
    outline: '#3a332a', body: '#a8957a', top: '#c8b89c', mid: '#8a7a62', text: '#fff8ea', grain: '#968669',
  },
  {
    id: 'chalkboard', name: 'Chalkboard', rarity: 'schooler',
    outline: '#4a2e14', frame: '#a8743e', body: '#2d4a3a', top: '#38594a', text: '#f2f2ea', smudge: 'rgba(255,255,255,.08)',
  },
  {
    id: 'neon', name: 'Neon Sign', rarity: 'rare',
    outline: '#ff4fd8', body: '#160a28', top: '#22103a', text: '#8ffbff', glow: '#ff4fd8', textGlow: '#4ff0ff',
  },
  {
    id: 'map', name: 'Treasure Map', rarity: 'rare',
    outline: '#6b4a24', body: '#ead39e', top: '#f5e5bb', mid: '#d9bf86', text: '#5a3414', mark: '#d8322f',
  },
];

// Draws an answer board centred on cx with its bottom edge at `bottom`, in pixel steps of P,
// the same shape as the game's wooden sign. Returns the board's box.
export function drawBoard(ctx, boardId, text, cx, bottom, P, fontPx = 28) {
  const board = BOARDS.find((item) => item.id === boardId) || {
    outline: '#2f1809', body: '#8b5a2c', top: '#9d6a36', mid: '#74481f', text: '#fff1d0',
  };
  ctx.save();
  ctx.font = `${fontPx}px "Jersey 25", monospace`;
  const tw = ctx.measureText(text).width;
  const w = Math.ceil((tw + 18) / P) * P;
  const h = Math.ceil((fontPx + 7) / P) * P;
  const left = cx - Math.round(w / 2 / P) * P;
  const top = bottom - h;
  if (board.glow) {
    ctx.shadowColor = board.glow;
    ctx.shadowBlur = P * 3;
  }
  ctx.fillStyle = board.outline;
  ctx.fillRect(left, top - P, w, h + P * 2);
  ctx.fillRect(left - P, top, w + P * 2, h);
  ctx.shadowBlur = 0;
  if (board.frame) {
    ctx.fillStyle = board.frame;
    ctx.fillRect(left, top, w, h);
  }
  const inset = board.frame ? P : 0;
  ctx.fillStyle = board.body;
  ctx.fillRect(left + inset, top + inset, w - inset * 2, h - inset * 2);
  ctx.fillStyle = board.top;
  ctx.fillRect(left + inset, top + inset, w - inset * 2, P);
  if (board.mid) {
    ctx.fillStyle = board.mid;
    ctx.fillRect(left, top + Math.round(h / 2 / P) * P, w, P);
  }
  if (board.grain) {
    ctx.fillStyle = board.grain;
    for (let x = left + P * 2; x < left + w - P * 2; x += P * 5) ctx.fillRect(x, top + P * 2, P * 2, P);
  }
  if (board.smudge) {
    ctx.fillStyle = board.smudge;
    ctx.fillRect(left + P * 2, top + h - P * 3, P * 4, P);
    ctx.fillRect(left + w - P * 6, top + P * 2, P * 3, P);
  }
  if (board.mark) {
    // A little red X in the corner, where the treasure is.
    ctx.fillStyle = board.mark;
    const x = left + w - P * 3;
    const y = top + h - P * 3;
    [[0, 0], [1, 1], [2, 2], [2, 0], [0, 2]].forEach(([dx, dy]) => ctx.fillRect(x + dx * (P / 2), y + dy * (P / 2), P / 2, P / 2));
  }
  if (board.textGlow) {
    ctx.shadowColor = board.textGlow;
    ctx.shadowBlur = P * 2;
  }
  ctx.fillStyle = board.text;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, left + w / 2, top + h / 2 + 1);
  ctx.restore();
  return { left, top, w, h };
}

// Bowl decorations: swaps for the plastic castle on the gravel (sprites.js boat()). Each sits with
// its bottom row on the gravel, centred where the castle stands.
export const DECOR = [
  {
    id: 'chest', name: 'Treasure Chest', rarity: 'schooler',
    rows: [
      '..KKKKKKKK..',
      '.KBBBBBBBBK.',
      'KBbBBBBBBbBK',
      'KKKKKYYKKKKK',
      'KBBBBYyBBBBK',
      'KBbBBBBBBbBK',
      'KBBBBBBBBBBK',
      'KKKKKKKKKKKK',
    ],
    colours: { K: '#3a2210', B: '#8b5a2c', b: '#ffcf3a', Y: '#ffcf3a', y: '#7a4a05' },
  },
  {
    id: 'ship', name: 'Sunken Ship', rarity: 'rare',
    rows: [
      '......M.......',
      '......MSS.....',
      '......MSSS....',
      '......MSs.....',
      '......M.......',
      '.H....M......H',
      '.HH.HHHHHHHHH.',
      '..HhHhHhHhHH..',
      '..HHHHHHHHHH..',
      '...HHH.HHHH...',
      '....HHHHHH....',
    ],
    colours: { M: '#5a3a1a', S: '#e8dcc0', s: '#b8a888', H: '#6b4423', h: '#2b1a0e' },
  },
  {
    id: 'diver', name: 'Tiny Diver', rarity: 'schooler',
    rows: [
      '........b.',
      '...KKKK...',
      '..KCCCCK.b',
      '.KCwwwCCK.',
      '.KCwwwCCK.',
      '..KCCCCK..',
      '..KSSSSK..',
      '.KSSSSSSK.',
      '.KSSySSSK.',
      '..KSSSSK..',
      '..KS..SK..',
      '.KKK..KKK.',
    ],
    colours: { K: '#1e1e2a', C: '#d9a441', w: '#9fd8ff', S: '#5b6b8a', y: '#ffd84d', b: '#e0f7ff' },
  },
  {
    id: 'volcano', name: 'Volcano', rarity: 'rare',
    rows: [
      '.....b..b.....',
      '......rr......',
      '.....RrrR.....',
      '....KRRRRK....',
      '....KGRGGK....',
      '...KGGRGGGK...',
      '...KGGGRGGK...',
      '..KGGGGGRGGK..',
      '..KGgGGGGGgGK.',
      '.KGGGGGGGGGGGK',
      'KKKKKKKKKKKKKK',
    ],
    colours: { K: '#2a2420', G: '#6b5e55', g: '#8a7d72', R: '#ff5a2a', r: '#ffb84d', b: '#e0f7ff' },
  },
];

// Puts a decoration in place of the castle, on the back half of the boat (boat().back).
export function decorateBowl(back, decorId) {
  const decor = DECOR.find((item) => item.id === decorId);
  if (!decor) return;
  const ctx = back.getContext('2d');
  // Paint the castle over with the water and gravel behind it, the same way boat() draws them.
  const gravel = ['#d9b46a', '#b98d4c', '#e8cf95', '#a7773d'];
  for (let y = 34; y <= 44; y += 1) {
    for (let x = 60; x <= 69; x += 1) {
      ctx.fillStyle = y >= 44 ? gravel[(x * 7 + y * 3) % gravel.length] : y > BOAT.bowl.y + 12 ? '#3fb9c9' : '#62d1da';
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const width = Math.max(...decor.rows.map((row) => row.length));
  const left = 65 - Math.floor(width / 2);
  const top = 45 - decor.rows.length;
  decor.rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.' || !decor.colours[ch]) return;
    ctx.fillStyle = decor.colours[ch];
    ctx.fillRect(left + x, top + y, 1, 1);
  }));
}

// The boat and bowl as they sit on the title screen, with a decoration in place of the castle.
export function bowlScene(decorId) {
  const { back, front } = boat();
  decorateBowl(back, decorId);
  const canvas = document.createElement('canvas');
  canvas.width = BOAT.w;
  canvas.height = BOAT.h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(back, 0, 0);
  ctx.drawImage(front, 0, 0);
  return canvas;
}

// Player card backgrounds, as CSS backgrounds for the card that opens when you tap a name.
export const CARD_BACKGROUNDS = [
  { id: 'sea', name: 'Open Sea', rarity: 'default', css: 'linear-gradient(180deg,#2a6f8f,#0f3550)' },
  { id: 'kelp', name: 'Kelp Forest', rarity: 'schooler', css: 'repeating-linear-gradient(100deg,rgba(60,186,98,.0) 0 18px,rgba(60,186,98,.28) 18px 24px),linear-gradient(180deg,#1f6b5a,#0b2e2a)' },
  { id: 'sunset', name: 'Sunset Surface', rarity: 'schooler', css: 'linear-gradient(180deg,#ff9a3c 0%,#ff5f7a 38%,#3a2a6e 39%,#14204a 100%)' },
  { id: 'night', name: 'Starry Night', rarity: 'schooler', css: 'radial-gradient(circle at 20% 30%,#fff 0 1px,transparent 2px),radial-gradient(circle at 70% 20%,#cfefff 0 1px,transparent 2px),radial-gradient(circle at 45% 70%,#fff 0 1px,transparent 2px),radial-gradient(circle at 85% 60%,#ffd84d 0 1px,transparent 2px),linear-gradient(180deg,#1a1040,#06081a)' },
];

// Titles shown under a name on the player card.
export const TITLES = [
  { id: 'deepdiver', name: 'Deep Diver', rarity: 'rare' },
  { id: 'planktonhunter', name: 'Plankton Hunter', rarity: 'schooler' },
  { id: 'certifiedblub', name: 'Certified Blub', rarity: 'schooler' },
];

// Name colors for the leaderboard. Each is a CSS style for the player's name.
export const NAME_COLORS = [
  { id: 'gold', name: 'Gold Name', rarity: 'fihllion', css: 'color:#ffc94d;text-shadow:0 0 6px rgba(255,201,77,.55),0 2px 0 #7a4a05' },
  { id: 'ocean', name: 'Ocean Blue Name', rarity: 'rare', css: 'color:#62d2f7;text-shadow:0 2px 0 #0d3a5c' },
  { id: 'rainbow', name: 'Rainbow Name', rarity: 'deep', css: 'background:linear-gradient(90deg,#ff5a63,#ff9a3c,#ffd84d,#5fd36a,#4fb6ff,#b98aff);-webkit-background-clip:text;background-clip:text;color:transparent' },
];

// A canvas for any small sprite in this file: a buddy or a badge.
export function spriteCanvas(item) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(...item.rows.map((row) => row.length));
  canvas.height = item.rows.length;
  const ctx = canvas.getContext('2d');
  item.rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.' || !item.colours[ch]) return;
    ctx.fillStyle = item.colours[ch];
    ctx.fillRect(x, y, 1, 1);
  }));
  return canvas;
}

// Draws a face item on a goldfish whose top-left is at (left, top).
export function paintFace(ctx, faceId, left = 0, top = 0) {
  const face = FACES.find((item) => item.id === faceId);
  if (!face) return;
  face.rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.' || !face.colours[ch]) return;
    ctx.fillStyle = face.colours[ch];
    ctx.fillRect(left + face.x + x, top + face.y + y, 1, 1);
  }));
}

// A canvas with one anchor, one canvas pixel per art pixel.
export function anchorCanvas(anchorId) {
  const anchor = ANCHORS.find((item) => item.id === anchorId);
  const rows = anchor ? anchor.rows : PLAIN_ANCHOR;
  const colours = anchor ? anchor.colours : { A: '#47596a', B: '#8ba4b4', C: '#d3e4ec' };
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(...rows.map((row) => row.length));
  canvas.height = rows.length;
  const ctx = canvas.getContext('2d');
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    const colour = ch === '.' ? null : anchor?.pattern?.(x, y, ch) || colours[ch];
    if (!colour) return;
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, 1, 1);
  }));
  return canvas;
}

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

// A canvas with the goldfish dressed in a skin, a hat and face stuff, one canvas pixel per art pixel.
export function dressedFish(skinId, hatId, faceId) {
  const canvas = document.createElement('canvas');
  canvas.width = GOLDFISH[0].length;
  canvas.height = GOLDFISH.length + HAT_ROOM;
  const ctx = canvas.getContext('2d');
  paintFish(ctx, skinId, 0, HAT_ROOM);
  if (faceId) paintFace(ctx, faceId, 0, HAT_ROOM);
  if (hatId) paintHat(ctx, hatId, 0, HAT_ROOM);
  return canvas;
}

// Looks ----------------------------------------------------------------------------------------
// A look is what a player wears in each shop slot (shop.js), like { skin: 'koi', hat: 'beanie' }.

const byId = (list, id) => list.find((item) => item.id === id) || null;
const blank = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// The goldfish in a skin and face stuff, the size of the plain goldfish, for the game world.
export function fishSprite(look = {}) {
  const canvas = blank(GOLDFISH[0].length, GOLDFISH.length);
  const ctx = canvas.getContext('2d');
  paintFish(ctx, look.skin, 0, 0);
  if (look.face) paintFace(ctx, look.face, 0, 0);
  return canvas;
}

// A hat on its own, and where its top-left sits on the goldfish grid, the way world.js draws hats.
export function hatSprite(hatId) {
  const hat = hatById.get(hatId);
  if (!hat) return null;
  return { canvas: spriteCanvas(hat), at: { x: hat.x, y: HEAD_TOP + (hat.drop || 0) - (hat.rows.length - 1) } };
}

// A player's fish as the leaderboard and player card show it: in their look, or crowned for first place.
export function lookFish(look = {}, { crown = false } = {}) {
  if (!crown) return dressedFish(look.skin, look.hat, look.face);
  const canvas = blank(GOLDFISH[0].length, GOLDFISH.length + 4);
  const ctx = canvas.getContext('2d');
  paintFish(ctx, look.skin, 0, 4);
  if (look.face) paintFace(ctx, look.face, 0, 4);
  paintCrown(ctx, 0, 0);
  return canvas;
}

export const buddySprite = (buddyId) => {
  const buddy = byId(BUDDIES, buddyId);
  return buddy ? spriteCanvas(buddy) : null;
};

// A bubble trail's shapes, one canvas per shape and tint, for the bubbles behind the fish in world.js.
export function trailSprites(bubbleId) {
  const trail = byId(BUBBLES, bubbleId);
  if (!trail) return null;
  const out = [];
  for (const tint of trail.tints) {
    for (const shape of trail.shapes) {
      const canvas = blank(Math.max(...shape.map((row) => row.length)), shape.length);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = tint;
      shape.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch === 'B') ctx.fillRect(x, y, 1, 1);
      }));
      if (shape[1]?.includes('w')) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(shape[1].indexOf('w'), 1, 1, 1);
      }
      out.push(canvas);
    }
  }
  return out;
}

export const boardStyle = (boardId) => byId(BOARDS, boardId);

// Shop pictures --------------------------------------------------------------------------------

// The goldfish with a buddy swimming just below and behind it.
export function withBuddy(buddyId, look = {}) {
  const fish = dressedFish(look.skin, look.hat, look.face);
  const art = buddySprite(buddyId);
  const canvas = blank(fish.width + 4, fish.height + Math.max(0, art.height - 8));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(fish, 4, 0);
  ctx.drawImage(art, 0, canvas.height - art.height);
  return canvas;
}

// An anchor hanging from a rope, the way it shows during a dive.
export function onRope(anchorId) {
  const art = anchorCanvas(anchorId);
  const canvas = blank(30, art.height + 6);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c9b48a';
  ctx.fillRect(Math.floor((canvas.width - art.width) / 2) + 8, 0, 1, 7);
  ctx.drawImage(art, Math.floor((canvas.width - art.width) / 2), 6);
  return canvas;
}

// An answer board on its rope above the plain anchor. Its text is drawn in the game's font, so wait
// for the font before drawing one.
export function boardScene(boardId, text = 'Pizza') {
  const canvas = blank(240, 150);
  const ctx = canvas.getContext('2d');
  const anchor = anchorCanvas(null);
  const anchorH = anchor.height * 3;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(anchor, 120 - (anchor.width * 3) / 2, 150 - anchorH - 4, anchor.width * 3, anchorH);
  ctx.fillStyle = '#c9a66b';
  ctx.fillRect(118, 150 - anchorH - 24, 4, 22);
  drawBoard(ctx, boardId, text, 120, 150 - anchorH - 24, 4, 38);
  return canvas;
}

// A badge in the middle of a small tile.
export function badgeTile(badgeId) {
  const art = spriteCanvas(byId(BADGES, badgeId));
  const canvas = blank(Math.max(20, art.width + 4), Math.max(16, art.height + 2));
  canvas.getContext('2d').drawImage(art, Math.floor((canvas.width - art.width) / 2), Math.floor((canvas.height - art.height) / 2));
  return canvas;
}

// The picture on an item's tile in the shop. Things worn on the fish are shown on the player's own
// fish. Name colors, card backgrounds and titles are text and CSS, drawn by the shop itself.
export function itemArt(slot, id, look = {}) {
  if (slot === 'skin') return dressedFish(id, look.hat, look.face);
  if (slot === 'hat') return dressedFish(look.skin, id, look.face);
  if (slot === 'face') return dressedFish(look.skin, look.hat, id);
  if (slot === 'buddy') return withBuddy(id, look);
  if (slot === 'anchor') return onRope(id);
  if (slot === 'bubbles') return bubbleTrail(id, look);
  if (slot === 'decor') return bowlScene(id);
  if (slot === 'board') return boardScene(id);
  if (slot === 'badge') return badgeTile(id);
  return null;
}

// Names, rarities and CSS for every item, by slot, so the shop can find an item from its key.
const ART = {
  skin: SKINS, hat: HATS, face: FACES, anchor: ANCHORS, buddy: BUDDIES, bubbles: BUBBLES, board: BOARDS,
  decor: DECOR, card: CARD_BACKGROUNDS, title: TITLES, name: NAME_COLORS, badge: BADGES,
};
export const artFor = (slot, id) => byId(ART[slot] || [], id);
