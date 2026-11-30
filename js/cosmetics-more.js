// The last of the Christmas shop's art: boats, the square tank and sea themes. Kept out of
// cosmetics.js so it can be merged on its own. Nothing in the game uses it yet;
// preview/wardrobe.html shows it all.
//
// Boats and tanks keep the plain boat's box (sprites.js BOAT): the same size, waterline and bowl
// opening, so the goldfish still sits at the bowl point and world.js lays out nothing new. Every
// hull's deck is row 49, where dressBoatForChristmas stands its presents and tree, and every bowl
// keeps the castle (or a DECOR swap) centred on x 65 with its bottom row on 44.
import { BOAT, XMAS_SKY, boat, silhouette, dressBoatForChristmas } from './sprites.js';
import { dressedFish, HAT_ROOM } from './cosmetics.js';

const DECK = 49;
const GRAVEL = ['#d9b46a', '#b98d4c', '#e8cf95', '#a7773d']; // boat()'s gravel
const BOWL_WATER = { top: '#c6f6f4', mid: '#62d1da', low: '#3fb9c9', air: 'rgba(226,250,255,.2)' };
const GLASS = 'rgba(226,250,255,.85)';
const GOLDFISH_HALF = { w: 15, h: 9 }; // half the goldfish's 30 x 18 grid, so it centres on the bowl point

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgb = ([r, g, b]) => `rgb(${r | 0},${g | 0},${b | 0})`;
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const hash = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x) => {
  const i = Math.floor(x);
  const f = x - i;
  return lerp(hash(i), hash(i + 1), f * f * (3 - 2 * f));
};

function newCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function px(ctx, colour, x, y, w = 1, h = 1) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

function stamp(ctx, rows, colours, left, top) {
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== '.' && colours[ch]) px(ctx, colours[ch], left + x, top + y);
  }));
}

// A canvas of one sprite, one canvas pixel per art pixel.
export function rowsCanvas(rows, colours) {
  const canvas = newCanvas(Math.max(...rows.map((row) => row.length)), rows.length);
  stamp(canvas.getContext('2d'), rows, colours, 0, 0);
  return canvas;
}

// A one-pixel line from (x0, y0) to (x1, y1), `thick` pixels wide.
function line(ctx, colour, x0, y0, x1, y1, thick = 1) {
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  ctx.fillStyle = colour;
  for (;;) {
    ctx.fillRect(x0, y0, thick, 1);
    if (x0 === x1 && y0 === y1) return;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

// Fills every pixel of the boat box where inside(x, y) is true, outlining the shape's edge.
function shape(ctx, inside, colour, outline) {
  for (let y = 0; y < BOAT.h; y += 1) {
    for (let x = 0; x < BOAT.w; x += 1) {
      if (!inside(x, y)) continue;
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
      const c = edge ? outline : colour(x, y);
      if (c) px(ctx, c, x, y);
    }
  }
}

// The plain boat split into its bowl and its hull, so either one can be swapped. boat() draws the
// hull from row 49 down, plus a post at each end on rows 46-48; everything else is the bowl.
function plainParts() {
  const { w, h } = BOAT;
  const { back, front } = boat();
  const bowlBack = newCanvas(w, h);
  const hullBack = newCanvas(w, h);
  const bb = bowlBack.getContext('2d');
  const hb = hullBack.getContext('2d');
  bb.drawImage(back, 0, 0);
  hb.drawImage(back, 0, 0);
  bb.clearRect(0, DECK, w, h - DECK);
  bb.clearRect(0, DECK - 3, 12, 3);
  bb.clearRect(w - 12, DECK - 3, 12, 3);
  hb.clearRect(0, 0, w, DECK - 3);
  hb.clearRect(12, DECK - 3, w - 24, 3);
  return { bowlBack, bowlFront: front, hullBack };
}

// Boats -----------------------------------------------------------------------------------------
// Each paints a new hull onto the back layer (and anything that should cover the fish onto the
// front), after the bowl or tank is already there.

function pirateShip(b) {
  const C = {
    line: '#1a0d06', wood: '#4a2a16', plank: '#57331c', seam: '#2e180b', gold: '#e0a412', goldLight: '#ffd24d',
    red: '#a8202a', port: '#120804', gun: '#4a4f5a', sail: '#f3e7c9', sailShade: '#dccca2', sailSeam: '#c4b289',
    bone: '#3a2414', mast: '#5a3a1a', mastLight: '#7a5230', rope: '#c9b48a', flag: '#16161c', flagBone: '#f3e7c9',
    lit: '#ffd34e', litLight: '#fff1a0',
  };
  // Rigging first, so the sail covers it: the forestay down to the bowsprit, and the two sheets.
  line(b, C.rope, 16, 9, 1, 41);
  line(b, C.rope, 5, 34, 4, 45);
  line(b, C.rope, 26, 35, 27, 48);
  // The mast and the black flag streaming back from its top.
  px(b, C.mast, 15, 8, 2, DECK - 8);
  px(b, C.mastLight, 15, 8, 1, DECK - 8);
  stamp(b, [
    'KKKKKKKKK',
    'KWKKWKWWK',
    'KKWWWWWWK',
    'KWKKWKWWK',
    'KKKKKKKK.',
  ], { K: C.flag, W: C.flagBone }, 17, 8);
  // The yard and a square sail bellied out by the wind, with a fishbone painted on it.
  px(b, C.mast, 2, 12, 28, 2);
  px(b, C.mastLight, 2, 12, 28, 1);
  const sailLeft = (y) => 5 - Math.round(Math.sin((Math.PI * (y - 13)) / 22) * 2);
  const sailFoot = (x) => 33 + Math.round(Math.sin((Math.PI * (x - 3)) / 25) * 2);
  const inSail = (x, y) => y >= 14 && x <= 27 && x >= sailLeft(y) && y <= sailFoot(x);
  shape(b, inSail, (x) => (x >= 24 ? C.sailShade : x === 9 || x === 21 ? C.sailSeam : C.sail), C.sailSeam);
  stamp(b, [
    '...........KK..',
    'K...K.K.K.KKKK.',
    '.K..K.K.K.KK.KK',
    '.KKKKKKKKKKKKKK',
    '.K..K.K.K.KKKK.',
    'K...K.K.K..KK..',
  ], { K: C.bone }, 8, 20);
  // The bowsprit sticking out ahead of the bow.
  line(b, C.mast, 8, 45, 0, 41, 2);
  // Hull: a raised bow, a stern castle with lit windows, and a row of gun ports.
  const inset = (y) => Math.round(((y - DECK) / (BOAT.h - 1 - DECK)) ** 1.7 * 20);
  const inHull = (x, y) => y >= DECK && y < BOAT.h && x >= 6 + inset(y) && x <= 97 - inset(y);
  const inBow = (x, y) => y >= 44 && y < DECK && x <= 9 && x >= 4 - Math.floor((48 - y) / 2);
  const inStern = (x, y) => y >= 40 && y < DECK && x >= 90 && x <= 100 - (y >= 46 ? 1 : 0);
  const inside = (x, y) => inHull(x, y) || inBow(x, y) || inStern(x, y);
  const ports = [16, 27, 38, 49, 60, 71, 82];
  shape(b, inside, (x, y) => {
    if (y < DECK) {
      if (y === 41 || (y === 45 && x <= 9)) return C.gold;
      if (y >= 43 && y <= 45 && (x === 92 || x === 93 || x === 96 || x === 97)) return y === 43 ? C.litLight : C.lit;
      return y % 2 ? C.wood : C.plank;
    }
    if (y === 50) return C.goldLight;
    if (y === 51) return C.gold;
    const port = ports.find((p) => x >= p && x <= p + 2);
    if (port !== undefined && y === 53) return C.gold;
    if (port !== undefined && y >= 54 && y <= 56) return x === port + 1 && y === 55 ? C.gun : C.port;
    if (y === 58) return C.gold;
    if (y === 59 || y === 60) return C.red;
    if (y === 63) return C.seam;
    return y % 2 ? C.wood : C.plank;
  }, C.line);
  // A lantern on the stern rail.
  px(b, C.mast, 98, 36, 1, 4);
  stamp(b, ['.K.', 'KGK', 'KLK', 'KYK', 'KKK'], { K: C.line, G: C.gold, L: C.litLight, Y: C.lit }, 97, 31);
}

function canoe(b) {
  const C = {
    line: '#4a120c', red: '#c8392b', light: '#e2553f', shade: '#a02c20', wood: '#d9a85e', woodDark: '#a8743e',
    stripe: '#f3e7c9', paddle: '#d9a85e', paddleDark: '#a8743e', paddleLine: '#5a3414',
  };
  const top = (x) => (x < 12 ? DECK - Math.round(((12 - x) / 10) ** 1.6 * 7) : x > 91 ? DECK - Math.round(((x - 91) / 10) ** 1.6 * 7) : DECK);
  const bottom = (x) => Math.min(BOAT.h - 1, 42 + Math.round(25 * Math.sqrt(Math.max(0, 1 - ((x + 0.5 - 51.5) / 49.5) ** 2))));
  const inside = (x, y) => x >= 2 && x <= 101 && y >= top(x) && y <= bottom(x);
  shape(b, inside, (x, y) => {
    const d = y - top(x);
    if (d === 1) return C.wood;
    if (d === 2) return C.woodDark;
    if (d === 3) return C.light;
    if (d === 5 && x > 9 && x < 94) return C.stripe;
    return y >= 60 ? C.shade : C.red;
  }, C.line);
  // A paddle leaning on the stern with its blade in the water, tilted along its shaft.
  line(b, C.paddleLine, 101, 32, 95, 52, 2);
  line(b, C.paddle, 101, 33, 95, 51);
  px(b, C.paddleLine, 99, 31, 5, 2);
  px(b, C.paddle, 100, 31, 3, 1);
  const along = [-0.287, 0.958];
  const blade = (x, y) => {
    const rx = x + 0.5 - 93.4;
    const ry = y + 0.5 - 57.5;
    const a = rx * along[0] + ry * along[1];
    const c = rx * along[1] - ry * along[0];
    return (a / 6.2) ** 2 + (c / 2.3) ** 2 <= 1;
  };
  shape(b, blade, (x, y) => (x + 0.5 - 93.4) * along[1] - (y + 0.5 - 57.5) * along[0] > 0.6 ? C.paddleDark : C.paddle, C.paddleLine);
}

function iceSled(b) {
  const C = {
    line: '#4a1a04', rim: '#ff9e4a', rimDark: '#f07a24', body: '#e0661a', rib: '#c25a14', shade: '#b84f12',
    runner: '#1e1e2a', strut: '#4a4f5a', snow: '#f4f8ff', snowShade: '#c3d3ec', rope: '#ffd84d', ropeDark: '#c9a227',
    panel: '#cc5814', panelLip: '#f07a24', bucket: '#eef2f6', bucketShade: '#b8c4d0', bucketLine: '#4a5462',
    bucketBand: '#3d7be0', rod: '#2b2f36', reel: '#9aa3ae', fishLine: 'rgba(240,248,255,.75)', bobber: '#e0303a', bobberLight: '#fff6f0',
  };
  // A plastic tub with a lip round the top and a front that sweeps up like a toboggan's.
  const top = (x) => (x >= 13 ? DECK : DECK - Math.round((13 - x) * 0.9));
  const inside = (x, y) => {
    if (x < 3 || x > 98 || y > 60 || y < top(x)) return false;
    if (x === 98 && y > DECK + 2) return false;
    if (x < 13 && y > 50 && Math.hypot(x + 0.5 - 13, y + 0.5 - 50) > 10.5) return false;
    if (x > 92 && y > 55 && Math.hypot(x + 0.5 - 92, y + 0.5 - 55) > 5.5) return false;
    return true;
  };
  // Runners under the tub, curled up at the front, on three struts.
  px(b, C.runner, 16, 62, 74, 1);
  px(b, C.runner, 14, 60, 1, 1);
  px(b, C.runner, 15, 61, 1, 1);
  for (const x of [24, 52, 80]) px(b, C.strut, x, 61, 2, 1);
  const panels = [17, 31, 45, 59, 73];
  shape(b, inside, (x, y) => {
    const d = y - top(x);
    if (d === 1) return C.rim;
    if (d === 2) return C.rimDark;
    if (y >= 58) return C.shade;
    // Moulded panels down the side.
    if (y >= DECK + 4 && y <= 56 && panels.some((p) => x >= p && x <= p + 10)) return y === 56 ? C.panelLip : C.panel;
    return C.body;
  }, C.line);
  // The tow rope, tied through the nose and trailing in the water.
  [[5, 44], [4, 45], [3, 46], [2, 47], [1, 48], [1, 49], [0, 50], [0, 51], [0, 52], [1, 53], [1, 54], [2, 55], [2, 56], [2, 57], [3, 58], [3, 59], [3, 60], [3, 61], [3, 62]]
    .forEach(([x, y], i) => px(b, i % 3 === 2 ? C.ropeDark : C.rope, x, y));
  px(b, C.line, 6, 44);
  // Snow piled on the rim between the things that ride on it.
  stamp(b, ['.SSS..', 'SSSSSs'], { S: C.snow, s: C.snowShade }, 29, 47);
  stamp(b, ['..SSSS...', 'SSSSSSSss'], { S: C.snow, s: C.snowShade }, 66, 47);
  stamp(b, ['.SS..', 'SSSSs'], { S: C.snow, s: C.snowShade }, 4, 39);
  // In the back, a bucket with a fishing rod in it, its line dropping to a bobber in the water.
  line(b, C.rod, 93, 47, 102, 29);
  px(b, C.reel, 96, 40, 2, 2);
  px(b, C.fishLine, 103, 29, 1, 31);
  stamp(b, ['.R', 'RW', 'WW'], { R: C.bobber, W: C.bobberLight }, 102, 60);
  stamp(b, [
    '.hhhhh.',
    'h.....h',
    'KKKKKKK',
    'KWWWWsK',
    'KBBBBBK',
    '.KWWsK.',
    '.KWWsK.',
    '.KKKKK.',
  ], { h: C.bucketLine, K: C.bucketLine, W: C.bucket, s: C.bucketShade, B: C.bucketBand }, 90, 41);
}

function rubberRaft(b) {
  const C = {
    line: '#7a4a05', top: '#fff1a0', light: '#ffe066', body: '#ffcf3a', shade: '#e8a818', dark: '#c98a0e',
    floor: '#3a3f48', rope: '#4a4f5a', ring: '#9aa3ae', patch: '#3d7be0', stitch: '#e8eef8', valve: '#1e1e2a', cap: '#e8eef8',
  };
  const inTube = (x, y) => y >= DECK && y <= 61
    && ((x >= 12 && x <= 92) || Math.hypot(x + 0.5 - 12, y + 0.5 - 55.5) <= 6.6 || Math.hypot(x + 0.5 - 93, y + 0.5 - 55.5) <= 6.6);
  const inFloor = (x, y) => y >= 60 && y < BOAT.h && x >= 13 + (y - 60) && x <= 91 - (y - 60);
  shape(b, inFloor, () => C.floor, '#23262c');
  shape(b, inTube, (x, y) => (y === 50 ? C.top : y === 51 ? C.light : y >= 59 ? C.dark : y >= 57 ? C.shade : C.body), C.line);
  // A grab rope swagged between patches along the side.
  const patches = [22, 37, 52, 67, 82];
  for (let i = 0; i < patches.length - 1; i += 1) {
    for (let x = patches[i] + 1; x < patches[i + 1]; x += 1) {
      px(b, C.rope, x, 54 + Math.round(Math.sin((Math.PI * (x - patches[i])) / 15) * 2));
    }
  }
  for (const p of patches) {
    px(b, C.dark, p - 1, 53, 3, 2);
    px(b, C.ring, p, 54);
  }
  // The valve, and a blue patch where it got a hole once.
  px(b, C.valve, 86, 50, 2, 2);
  px(b, C.cap, 86, 50, 1, 1);
  stamp(b, ['PPPPP', 'PsPsP', 'PPPPP'], { P: C.patch, s: C.stitch }, 70, 56);
}

function tinyYacht(b) {
  const C = {
    line: '#24344a', white: '#f6f9fc', shade: '#d4e0ea', navy: '#1f3a6e', gold: '#e0b84a', red: '#c8283a',
    chrome: '#c9d6e0', chromeDark: '#8a9aaa', glass: '#2b4a7a', glint: '#9fd8ff', teak: '#b07a44', teakDark: '#7a5230',
  };
  const top = (x) => (x < 12 ? DECK - Math.round(((12 - x) / 9) * 3) : DECK);
  const left = (y) => 3 + Math.round(Math.max(0, (y - 46) / 21) ** 0.85 * 17);
  const right = (y) => 96 - Math.round(Math.max(0, (y - DECK) / 18) * 3);
  const inside = (x, y) => y < BOAT.h && y >= top(x) && x >= left(y) && x <= right(y);
  // The swim platform off the stern.
  shape(b, (x, y) => y >= 57 && y <= 59 && x >= 93 && x <= 101, (x, y) => (y === 58 ? C.teak : C.teakDark), C.teakDark);
  shape(b, inside, (x, y) => {
    if (y === 51) return C.gold;
    if (y >= 52 && y <= 54) return C.navy;
    if (y === 61 || y === 62) return C.red;
    return y >= 63 ? C.shade : C.white;
  }, C.line);
  // Portholes, and a life ring on the side.
  for (const x of [24, 32, 64, 72]) stamp(b, ['.c.', 'cGc', '.c.'], { c: C.chromeDark, G: C.glass }, x, 56);
  for (const x of [24, 32, 64, 72]) px(b, C.glint, x + 1, 57);
  stamp(b, ['.RWR.', 'W...W', 'R...R', 'W...W', '.RWR.'], { R: C.red, W: C.white }, 82, 55);
  // A chrome rail along the bow and the stern (the bowl takes up the middle).
  px(b, C.chrome, 7, 44, 22, 1);
  px(b, C.chrome, 76, 44, 18, 1);
  line(b, C.chrome, 7, 44, 4, 45);
  for (const x of [7, 14, 21, 28, 76, 83, 90]) px(b, C.chromeDark, x, 45, 1, top(x) - 45);
  px(b, C.chromeDark, 93, 44, 1, DECK - 44);
  // A flagpole on the stern with a little pennant.
  px(b, C.chromeDark, 95, 33, 1, DECK - 33);
  stamp(b, ['NNNNNN', 'NNYNN.', 'NNNN..'], { N: C.navy, Y: C.gold }, 96, 33);
}

export const BOATS = [
  { id: 'pirate', name: 'Pirate Ship', rarity: 'deep', paint: pirateShip },
  { id: 'canoe', name: 'Canoe', rarity: 'schooler', paint: canoe },
  { id: 'sled', name: 'Ice-Fishing Sled', rarity: 'rare', season: 'christmas', paint: iceSled },
  { id: 'raft', name: 'Rubber Raft', rarity: 'plankton', paint: rubberRaft },
  { id: 'yacht', name: 'Tiny Yacht', rarity: 'deep', paint: tinyYacht },
];

// Bowls -----------------------------------------------------------------------------------------

// A square glass tank with black trim, in place of the round bowl. Its water starts on the same row
// as the bowl's, the gravel top is row 44, and the castle stands where it always does.
function squareTank(b, f) {
  const L = 29;
  const R = 75;
  const waterTop = BOAT.bowl.y - BOAT.bowl.r + 10;
  for (let y = 10; y <= 46; y += 1) {
    for (let x = L + 2; x <= R - 2; x += 1) {
      let colour = BOWL_WATER.air;
      if (y >= 44) colour = GRAVEL[(x * 7 + y * 3) % GRAVEL.length];
      else if (y === waterTop) colour = BOWL_WATER.top;
      else if (y > waterTop) colour = y > BOAT.bowl.y + 12 ? BOWL_WATER.low : BOWL_WATER.mid;
      px(b, colour, x, y);
    }
  }
  // The plastic castle, drawn the same way boat() draws it.
  px(b, '#8c95a3', 61, 37, 8, 8);
  px(b, '#8c95a3', 60, 34, 3, 4);
  px(b, '#8c95a3', 64, 34, 2, 3);
  px(b, '#8c95a3', 67, 34, 3, 4);
  px(b, '#5a6371', 64, 41, 2, 4);
  px(b, '#c6ccd6', 61, 37, 1, 8);
  // The glass walls, the trim along the top and the base, and some shine.
  for (let y = 10; y <= 46; y += 1) {
    px(f, GLASS, L, y);
    px(f, GLASS, R, y);
    px(f, 'rgba(226,250,255,.45)', L + 1, y);
    px(f, 'rgba(226,250,255,.45)', R - 1, y);
  }
  px(f, '#7f8c99', L - 1, 7, R - L + 3, 1);
  px(f, '#4a5462', L - 1, 8, R - L + 3, 1);
  px(f, '#2b323c', L - 1, 9, R - L + 3, 1);
  px(f, '#4a5462', L - 1, 47, R - L + 3, 1);
  px(f, '#2b323c', L - 1, 48, R - L + 3, 1);
  px(f, '#7f8c99', L - 1, 47, 1, 1);
  px(f, '#7f8c99', R + 1, 47, 1, 1);
  f.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 10; i += 1) f.fillRect(37 - Math.floor(i / 2), 12 + i, 2, 1);
  for (let i = 0; i < 4; i += 1) f.fillRect(41 - Math.floor(i / 2), 12 + i, 1, 1);
  f.fillStyle = 'rgba(255,255,255,.2)';
  f.fillRect(R - 3, 14, 1, 26);
}

export const TANKS = [
  { id: 'square', name: 'Square Tank', rarity: 'rare', paint: squareTank },
];

// The boat as `{ back, front }` canvases, the same as sprites.js boat(), with a shop boat and a shop
// tank swapped in (null keeps the plain one). The goldfish goes between the two layers.
export function boatParts(boatId = null, tankId = null) {
  const { w, h } = BOAT;
  const plain = plainParts();
  const back = newCanvas(w, h);
  const front = newCanvas(w, h);
  const b = back.getContext('2d');
  const f = front.getContext('2d');
  const tank = TANKS.find((item) => item.id === tankId);
  if (tank) tank.paint(b, f);
  else {
    b.drawImage(plain.bowlBack, 0, 0);
    f.drawImage(plain.bowlFront, 0, 0);
  }
  const hull = BOATS.find((item) => item.id === boatId);
  if (hull) hull.paint(b, f);
  else b.drawImage(plain.hullBack, 0, 0);
  return { back, front };
}

// Sea themes -------------------------------------------------------------------------------------
// A sea theme swaps the water's colour at every depth and what lives in it: the kelp, plants on the
// walls, the drifting specks, the silhouettes' tint and the colours of their glowing bits.
//
// How world.js applies one (the equipped sea, or DEFAULT_SEA, which is exactly today's sea), building
// plants = seaPlants(sea), motes = seaMotes(sea) and the silhouettes once in buildArt:
// - waterRGB(m) returns seaRGB(sea, m).
// - drawKelp colours a frond rgb(mix(sea.kelp.dark, sea.kelp.lit, shade)) and its top block
//   sea.kelp.tip when set; a cell where hash(c + 61) < sea.plantShare blits plants[c % n] at the root
//   instead (mirrored on the right wall).
// - Silhouettes come from seaSilhouette(name, sea, 'dark' | 'light') instead of silhouette(name, colour).
// - drawSnow uses `rgba(${sea.snow},a)` and `rgba(${sea.glint},a)`, and flake number i with
//   s.blink < sea.moteShare is drawn as motes[i % n], rising instead of sinking if it has `rise`.
// - drawWaves' foam is sea.foam, drawRays' tint sea.rays (sea.raysNight at night), and drawWall mixes
//   toward sea.wall, when set, instead of [lift, lift + 3, lift + 10].

// The glowing bits in sprites.js's silhouettes (its LIT), which a sea can recolour.
const LIT = { g: '#c9ff8f', c: '#8fe9ff', y: '#ffe27a', m: '#ff9ad5', w: '#e8f6ff' };

export const DEFAULT_SEA = {
  id: null, name: 'Open Sea', rarity: 'default',
  ramp: [
    [0, [52, 196, 190]], [40, [31, 158, 172]], [120, [20, 118, 148]], [250, [15, 86, 122]], [500, [12, 60, 100]],
    [1000, [10, 40, 80]], [2000, [11, 26, 64]], [4000, [9, 15, 44]], [6000, [5, 8, 26]], [7000, [2, 4, 13]],
  ],
  kelp: { lit: [30, 128, 82], dark: [14, 70, 66], tip: null },
  tint: { dark: '#04263a', light: '#3f6480' },
  lit: null,
  foam: 'rgba(236,255,250,.9)',
  rays: '232,255,240',
  raysNight: '200,225,255',
  snow: '226,244,255',
  glint: '140,235,255',
  wall: null,
  plants: [],
  plantShare: 0,
  motes: [],
  moteShare: 0,
};

export const SEAS = [
  {
    // Violet water with pink sea fans and anemones on the walls, and little sparkles and jellies.
    id: 'purple', name: 'Deep Purple', rarity: 'rare',
    ramp: [
      [0, [126, 100, 214]], [40, [106, 80, 196]], [120, [86, 60, 170]], [250, [68, 43, 144]], [500, [53, 31, 118]],
      [1000, [40, 21, 92]], [2000, [30, 14, 70]], [4000, [20, 8, 48]], [6000, [11, 4, 28]], [7000, [5, 2, 14]],
    ],
    kelp: { lit: [222, 104, 200], dark: [96, 40, 124], tip: [255, 196, 242] },
    tint: { dark: '#180b3a', light: '#7660b8' },
    lit: { g: '#ffb8f2', c: '#d4b8ff', y: '#ffe6f8', m: '#ff8ad8', w: '#f4ecff' },
    foam: 'rgba(244,234,255,.9)',
    rays: '238,222,255',
    raysNight: '214,200,255',
    snow: '236,226,255',
    glint: '220,170,255',
    wall: [20, 8, 42],
    plants: [
      {
        rows: [
          '..f.f.f.f..',
          '.f.fFfFf.f.',
          'f.fFfFfFf.f',
          '.fFfFfFfFf.',
          '..fFfFfFf..',
          '...fFfFf...',
          '....fFf....',
          '.....S.....',
          '.....S.....',
          '....SSS....',
        ],
        colours: { f: '#ff9ad8', F: '#c04aa8', S: '#7a3aa0' },
      },
      {
        rows: [
          '.t..t..t.',
          't.t.t.t.t',
          '.tTtTtTt.',
          '..TTTTT..',
          '..AaAaA..',
          '.AAAAAAA.',
          'AAAAAAAAA',
        ],
        colours: { t: '#ffd0f4', T: '#e070c8', A: '#6a3090', a: '#9a58c8' },
      },
    ],
    plantShare: 0.4,
    motes: [
      { rows: ['.w.', 'wpw', '.w.'], colours: { w: '#f4ecff', p: '#d4a8ff' } },
      { rows: ['.jj.', 'jjjj', 'j.j.', '.j.j'], colours: { j: 'rgba(255,154,216,.75)' } },
    ],
    moteShare: 0.3,
  },
  {
    // Hot orange water over black rock: smoking vents and tube worms, embers rising, ash falling.
    id: 'lava', name: 'Lava Orange', rarity: 'deep',
    ramp: [
      [0, [238, 128, 54]], [40, [222, 102, 42]], [120, [198, 78, 34]], [250, [168, 56, 28]], [500, [132, 38, 24]],
      [1000, [98, 26, 20]], [2000, [68, 17, 16]], [4000, [44, 10, 12]], [6000, [25, 6, 8]], [7000, [12, 3, 4]],
    ],
    kelp: { lit: [128, 66, 48], dark: [44, 20, 16], tip: [255, 184, 77] },
    tint: { dark: '#2a0905', light: '#b45c3c' },
    lit: { g: '#ffd84d', c: '#ffb84d', y: '#fff1a0', m: '#ff8a5c', w: '#fff0d8' },
    foam: 'rgba(255,232,184,.9)',
    rays: '255,222,160',
    raysNight: '255,190,140',
    snow: '110,92,88',
    glint: '255,170,80',
    wall: [30, 8, 4],
    plants: [
      {
        rows: [
          '..s.s..',
          '.s.s.s.',
          '..sss..',
          '...s...',
          '..KYK..',
          '..KoK..',
          '.KKoKK.',
          '.KoKKK.',
          '.KKoKK.',
          'KKKKoKK',
          'KoKKoKK',
          'KKKKKKK',
        ],
        colours: { s: '#5a4a48', K: '#2a1c18', o: '#ff8a2a', Y: '#ffd84d' },
      },
      {
        rows: [
          '.r....r.',
          'rRr..rRr',
          '.R.r..R.',
          '.W.RrrW.',
          '.W.W.RW.',
          '.W.W.WW.',
          '.W.W.W..',
          'WW.W.W..',
          '.WWWWW..',
          '..BBBB..',
        ],
        colours: { r: '#ff6a5a', R: '#c8202e', W: '#f3e7d9', B: '#3a2420' },
      },
    ],
    plantShare: 0.45,
    motes: [
      { rows: ['o'], colours: { o: '#ffc04d' }, rise: true },
      { rows: ['.y.', 'yoy', '.y.'], colours: { y: 'rgba(255,138,42,.6)', o: '#fff1a0' }, rise: true },
    ],
    moteShare: 0.45,
  },
  {
    // Green water that glows: shining kelp, glowing bulbs and sponges, sparks of plankton everywhere.
    id: 'glow', name: 'Glowing Green', rarity: 'rare',
    ramp: [
      [0, [70, 214, 146]], [40, [46, 184, 126]], [120, [30, 146, 104]], [250, [20, 112, 86]], [500, [14, 84, 68]],
      [1000, [10, 60, 52]], [2000, [7, 42, 38]], [4000, [5, 26, 26]], [6000, [3, 15, 16]], [7000, [1, 7, 8]],
    ],
    kelp: { lit: [112, 236, 122], dark: [16, 96, 64], tip: [232, 255, 150] },
    tint: { dark: '#03261a', light: '#3f9a66' },
    lit: { g: '#d8ff7a', c: '#8fffd2', y: '#f0ff8a', m: '#a8ffc8', w: '#eaffef' },
    foam: 'rgba(222,255,232,.9)',
    rays: '210,255,210',
    raysNight: '170,255,200',
    snow: '200,255,214',
    glint: '150,255,140',
    wall: [4, 22, 16],
    plants: [
      {
        rows: [
          '..o....',
          '.oOo.o.',
          '..o.oOo',
          '..s..o.',
          '.o.s.s.',
          'oOo.s..',
          '.os.s..',
          '..s.s..',
          '...ss..',
          '...ss..',
        ],
        colours: { o: '#b8ff7a', O: '#f4ffd0', s: '#2f9a55' },
      },
      {
        rows: [
          '.c..c....',
          'cCc.cCc..',
          '.C..C.c..',
          '.C..C.Cc.',
          '.CC.C.C..',
          '..CCCCC..',
        ],
        colours: { c: '#eaffc0', C: '#5fd38a' },
      },
    ],
    plantShare: 0.35,
    motes: [
      { rows: ['.h.', 'hGh', '.h.'], colours: { h: 'rgba(150,255,140,.45)', G: '#eaffc0' } },
      { rows: ['g'], colours: { g: '#a8ff7a' } },
    ],
    moteShare: 0.4,
  },
];

const seaById = (seaId) => SEAS.find((sea) => sea.id === seaId) || DEFAULT_SEA;

// The water's colour at depth `m` in a sea, the way world.js waterRGB(m) works out today's.
export function seaRGB(sea, m) {
  const { ramp } = sea || DEFAULT_SEA;
  if (m <= 0) return ramp[0][1];
  for (let i = 1; i < ramp.length; i += 1) {
    if (m <= ramp[i][0]) return mix(ramp[i - 1][1], ramp[i][1], (m - ramp[i - 1][0]) / (ramp[i][0] - ramp[i - 1][0]));
  }
  return ramp[ramp.length - 1][1];
}

export const seaPlants = (sea) => (sea || DEFAULT_SEA).plants.map((plant) => rowsCanvas(plant.rows, plant.colours));
export const seaMotes = (sea) => (sea || DEFAULT_SEA).motes.map((mote) => rowsCanvas(mote.rows, mote.colours));

const toRGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// A silhouette from sprites.js in a sea's tint ('dark' for the shallows, 'light' below 700 m), with
// its glowing bits recoloured to match the sea.
export function seaSilhouette(name, sea = DEFAULT_SEA, which = 'dark') {
  const canvas = silhouette(name, sea.tint[which]);
  if (!sea.lit) return canvas;
  const ctx = canvas.getContext('2d');
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const swaps = Object.entries(sea.lit).map(([ch, to]) => [toRGB(LIT[ch]), toRGB(to)]);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const swap = swaps.find(([from]) => d[i] === from[0] && d[i + 1] === from[1] && d[i + 2] === from[2]);
    if (swap) [d[i], d[i + 1], d[i + 2]] = swap[1];
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function blit(ctx, sprite, x, y, flip = false) {
  if (!flip) {
    ctx.drawImage(sprite, x, y);
    return;
  }
  ctx.save();
  ctx.translate(x + sprite.width, y);
  ctx.scale(-1, 1);
  ctx.drawImage(sprite, 0, 0);
  ctx.restore();
}

const SKY = { top: [116, 203, 238], low: [255, 236, 200] }; // world.js's day sky
const NIGHT_WATER = [8, 30, 64]; // world.js's shallows at night

// A small slice of a sea from the surface down: the water at every depth (squeezed so the shallows
// get the most room), the walls closing in, kelp and plants, a few creatures and the drifting specks.
// `surface` is the row the water starts on; a sky fills the rows above it. `night` uses the
// Christmas lake's sky and darkens the shallows the way world.js does at night.
export function seaSwatch(seaId, { w = 80, h = 120, surface = 6, deepest = 7000, night = false } = {}) {
  const sea = seaById(seaId);
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const span = h - 1 - surface;
  const depth = (y) => deepest * Math.max(0, (y - surface) / span) ** 2.6;
  const rowOf = (m) => Math.round(surface + (m / deepest) ** (1 / 2.6) * span);
  const water = (m) => {
    const colour = seaRGB(sea, m);
    return night ? mix(colour, NIGHT_WATER, 0.45 * (1 - smooth(0, 500, m))) : colour;
  };
  const sky = night ? { top: XMAS_SKY.top, low: XMAS_SKY.low } : SKY;
  for (let y = 0; y < surface; y += 1) px(ctx, rgb(mix(sky.top, sky.low, surface > 1 ? y / (surface - 1) : 1)), 0, y, w, 1);
  for (let y = surface; y < h; y += 1) px(ctx, rgb(water(depth(y))), 0, y, w, 1);

  // Light rays slanting down through the shallows.
  const rays = night ? sea.raysNight : sea.rays;
  for (let i = 0; i < 3; i += 1) {
    const x0 = Math.round(w * (0.18 + i * 0.3));
    const reach = Math.min(h, rowOf(330));
    for (let y = surface; y < reach; y += 1) {
      const t = (y - surface) / Math.max(1, reach - surface);
      px(ctx, `rgba(${rays},${((night ? 0.09 : 0.13) * (1 - t)).toFixed(3)})`, x0 - Math.round((y - surface) * 0.25), y, 4 + Math.round((y - surface) * 0.12), 1);
    }
  }

  // The rock walls, darker in front, narrowing the water as it gets deeper.
  const wallWidth = (m, y, seed) => {
    const entry = smooth(30, 240, m);
    const narrowing = lerp(0.035, 0.17, smooth(800, 7000, m));
    const rough = 0.55 * noise(y * 0.3 + seed) + 0.45 * noise(y * 0.9 + seed * 2);
    return entry * w * (narrowing + rough * 0.075);
  };
  for (const [widen, darken, seed] of [[1.7, 0.32, 3.9], [1, 0.62, 4.1]]) {
    for (let y = surface; y < h; y += 1) {
      const m = depth(y);
      if (m < 30) continue;
      const lift = smooth(1500, 5000, m) * (widen > 1 ? 16 : 7);
      px(ctx, rgb(mix(water(m), sea.wall || [lift, lift + 3, lift + 10], darken)), 0, y, Math.round(wallWidth(m, y, seed) * widen), 1);
      const right = Math.round(wallWidth(m, y, seed + 13.6) * widen);
      px(ctx, rgb(mix(water(m), sea.wall || [lift, lift + 3, lift + 10], darken)), w - right, y, right, 1);
    }
  }

  // Kelp growing off the walls in the shallows, with a plant at some of the roots instead.
  // Fronds are stacks of 2 x 2 blocks, as in world.js, leaning out from the wall and swaying.
  const plants = seaPlants(sea);
  for (let i = 0; i < 9; i += 1) {
    const m = 40 + i * 28;
    if (m > deepest) break;
    const onRight = i % 2 === 1;
    const y0 = rowOf(m);
    const root = Math.round(wallWidth(m, y0, onRight ? 17.7 : 4.1));
    const baseX = onRight ? w - root - 2 : root;
    if (plants.length && i % 3 === 2) {
      const plant = plants[Math.floor(i / 3) % plants.length];
      if (y0 - plant.height + 1 >= surface + 3) blit(ctx, plant, onRight ? baseX - plant.width + 2 : baseX, y0 - plant.height + 1, onRight);
      continue;
    }
    const shade = 1 - smooth(60, 260, m) * 0.68;
    const colour = rgb(mix(sea.kelp.dark, sea.kelp.lit, shade));
    const segments = 5 + Math.floor(hash(i + 9) * 6);
    for (let s = 0; s < segments; s += 1) {
      const x = baseX + (onRight ? -1 : 1) * Math.round(s * 0.55 + Math.sin(s * 0.42 + i) * s * 0.26);
      const y = y0 - 1 - s * 2;
      if (y < surface + 4) break;
      const tip = sea.kelp.tip && (s === segments - 1 || y - 2 < surface + 4);
      px(ctx, tip ? rgb(sea.kelp.tip) : colour, x, y, 2, 2);
      if (s % 3 === 1 && s < segments - 1) px(ctx, colour, x + (s % 2 ? -2 : 2), y, 2, 1);
    }
  }

  // A few creatures at their depths, as world.js tints them (dark above 700 m, light below): a school,
  // a jellyfish, a lanternfish and an anglerfish. Only the ones that fit in the slice are drawn.
  const creatures = [
    ['smallfish', 70, 0.5, 0, 0.5], ['smallfish', 70, 0.62, 3, 0.5], ['smallfish', 70, 0.42, 4, 0.5], ['smallfish', 70, 0.56, -3, 0.5],
    ['jelly', 560, 0.3, 0, 0.8], ['lantern', 1500, 0.55, 0, 0.55], ['angler', 3200, 0.24, 0, 0.55],
  ];
  for (const [name, m, at, dy, alpha] of creatures) {
    const art = seaSilhouette(name, sea, m > 700 ? 'light' : 'dark');
    const y = rowOf(m) + dy - (art.height >> 1);
    if (m > deepest || y < surface + 2 || y + art.height > h) continue;
    ctx.globalAlpha = alpha;
    blit(ctx, art, Math.round(w * at - art.width / 2), y, name === 'lantern');
  }
  ctx.globalAlpha = 1;

  // Marine snow, with some specks swapped for the sea's own motes.
  const motes = seaMotes(sea);
  for (let i = 0; i < 46; i += 1) {
    const x = Math.floor(hash(i + 11) * w);
    const y = surface + 3 + Math.floor(hash(i + 51) * (h - surface - 3));
    const pick = hash(i + 91);
    if (motes.length && pick < sea.moteShare) {
      const mote = motes[i % motes.length];
      ctx.drawImage(mote, x - (mote.width >> 1), y - (mote.height >> 1));
    } else if (depth(y) > 900 && pick > 0.85) {
      px(ctx, `rgba(${sea.glint},.85)`, x, y);
    } else {
      px(ctx, `rgba(${sea.snow},${(0.25 + hash(i + 131) * 0.25).toFixed(2)})`, x, y);
    }
  }

  // The surface: a line of foam.
  if (surface > 0) px(ctx, sea.foam, 0, surface, w, 1);
  return canvas;
}

// A boat floating on a sea, the way it sits on the title screen: the hull and the bowl or tank with
// the goldfish inside, and the water up to the waterline. `christmas` adds dressBoatForChristmas's
// presents and tree, the Santa hat, and the frozen lake's night sky. Returns a canvas `w` by `h`
// with the boat centred and its waterline on row `surface`.
export function boatScene({ boatId = null, tankId = null, seaId = null, christmas = false, w = BOAT.w + 8, h = BOAT.h + 6, surface = BOAT.waterline + 2, deepest = 300 } = {}) {
  const parts = boatParts(boatId, tankId);
  if (christmas) dressBoatForChristmas(parts);
  const canvas = seaSwatch(seaId, { w, h, surface, deepest, night: christmas });
  const ctx = canvas.getContext('2d');
  const left = Math.round((w - BOAT.w) / 2);
  const top = surface - BOAT.waterline;
  const underwater = ctx.getImageData(0, surface, w, h - surface);
  ctx.drawImage(parts.back, left, top);
  const fish = dressedFish(null, christmas ? 'santa' : null);
  ctx.drawImage(fish, left + BOAT.bowl.x - GOLDFISH_HALF.w, top + BOAT.bowl.y - GOLDFISH_HALF.h - HAT_ROOM);
  ctx.drawImage(parts.front, left, top);
  // The water covers the hull below the waterline, as the waves do in the game.
  ctx.putImageData(underwater, 0, surface);
  return canvas;
}
