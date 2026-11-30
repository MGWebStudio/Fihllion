// All the game's pixel art. Each sprite is a list of rows; '.' is transparent and every
// other character looks up a colour. Rasterized once to a small canvas, then scaled up
// with smoothing off.

const FISH = {
  K: '#6f2a0c', O: '#ff8c1a', D: '#e9650f', L: '#ffb54a', Y: '#ffe39a',
  T: '#ff6a2b', t: '#ffa46a', W: '#fff8e8', E: '#1d0f08',
};

const LIT = { g: '#c9ff8f', c: '#8fe9ff', y: '#ffe27a', m: '#ff9ad5', w: '#e8f6ff' };

export const GOLDFISH = [
  '...................KKK........',
  '................KKKTTTK.......',
  '..............KKTTTtTTTK......',
  'KKK..........KTTTTtTTTTTK.....',
  'KTTK........KKKKKKKKKKKKKKK...',
  'KTTTK.....KKDDDDOOOOOOOOOOOKK.',
  'KTtTTK...KDDDOOOOLLLLOOWWWWOOK',
  'KTTtTTK.KDDOOOOOLLLLOOWWEEWOOK',
  '.KTTtTTKDDOOOOOOOOOOOOWWEEWOOK',
  '..KTTtTTDOOOOKKKOOOOOOOWWWWOKK',
  '..KTTtTTDOOOKTTTKOOOOOOOOOOOK.',
  '.KTTtTTKDOOOKTtTKOOOOOOOOYYOK.',
  'KTTtTTK.KOYYKTTKOOOOOYYYYYYK..',
  'KTtTTK...KYYYKKYYYYYYYYYYKK...',
  'KTTTK.....KKYYYYYYYYYYKKKK....',
  'KTTK........KKKKKKKKKK........',
  'KKK..........KTTK.KTTK........',
  '...............KK...KK........',
];

const ANCHOR = {
  palette: { A: '#47596a', B: '#8ba4b4', C: '#d3e4ec' },
  rows: [
    '......AAAAA......',
    '.....AB...BA.....',
    '.....AB...BA.....',
    '......AABAA......',
    '.......ABA.......',
    '...AAAAACAAAAA...',
    '...ABBBBCBBBBA...',
    '...AAAAACAAAAA...',
    '.......ACA.......',
    '.......ACA.......',
    '.......ACA.......',
    'AA.....ACA.....AA',
    'ABA....ACA....ABA',
    'ACBA...ACA...ABCA',
    'AACBA..ACA..ABCAA',
    '.AACBAAACAAABCAA.',
    '..AACBBBCBBBCAA..',
    '...AAACCCCCAAA...',
    '......AAAAA......',
  ],
};

const SILHOUETTES = {
  smallfish: [
    '.....##..',
    '#..#####.',
    '#########',
    '#..#####.',
    '.....##..',
  ],
  turtle: [
    '......#######......',
    '....###########....',
    '...#############.##',
    '..###############.#',
    '..#################',
    '.####.########.###.',
    '##.....#####...##..',
    '#......###......#..',
    '........##.........',
  ],
  whale: [
    '#.#.............................................',
    '###.............................................',
    '.###................############................',
    '..####..........######################..........',
    '...#####.....#############################......',
    '....#############################################...',
    '......##############################################.',
    '........###########################################w#',
    '.........############################################',
    '...........#########################...................',
    '..............####################.....................',
    '.................#############.........................',
    '.....................#######...........................',
    '.......................####............................',
  ],
  jelly: [
    '....ccccc....',
    '..ccccccccc..',
    '.ccc#####ccc.',
    '.cc#######cc.',
    'cc#########cc',
    'cc#########cc',
    'ccccccccccccc',
    '.c.c.c.c.c.c.',
    '.c.c.c.c.c.c.',
    '..c.c.c.c.c..',
    '..c.c.c.c.c..',
    '.c..c.c.c..c.',
    '.c..c...c..c.',
    '....c...c....',
  ],
  squid: [
    '#.................',
    '##...........#....',
    '.##.......#######.',
    '..###..############',
    '...###############w#',
    '#########################',
    '...###############w#',
    '..###..############',
    '.##.......#######.',
    '##...........#....',
    '#.................',
  ],
  lantern: [
    '....#####...',
    '#..########.',
    '##.######w##',
    '############',
    '#g#g#g#g#g#.',
    '.....####...',
  ],
  angler: [
    '................gg......',
    '...............gyyg.....',
    '................gg.#....',
    '..................#.....',
    '.............####.#.....',
    '#..........#########....',
    '##.......############...',
    '###....###############..',
    '#####.##########w#######',
    '#########################',
    '###.####################.',
    '##.....###########w.w.w.w',
    '#.........#############..',
    '............##########...',
    '...............#####.....',
  ],
  dumbo: [
    '......####......',
    '....########....',
    '##.##########.##',
    '################',
    '.##.#########.##',
    '....##w###w##...',
    '....#########...',
    '...###########..',
    '...###########..',
    '..##.##.##.##...',
    '..#..#..#...#...',
  ],
  eel: [
    '..............................###.',
    '#########################.########',
    '################################w#',
    '#########################.########',
    '..............................###.',
  ],
  snail: [
    '.........#####..',
    '#.....#########.',
    '###############w',
    '###############.',
    '.......#######..',
  ],
  wreck: [
    '...................##.........##...................',
    '...................##.........##...................',
    '..................###........###...................',
    '............#.....####.......####....#.............',
    '............#..#############################.......',
    '...#########################################.####..',
    '..##################################################',
    '...################################################.',
    '....##############################################..',
    '.....############################################...',
    '......#########################################.....',
    '.......#####################################........',
    '........#################################...........',
  ],
};

const ICONS = {
  iconPlankton: { palette: { g: '#c4f5d6', G: '#effff6' }, rows: [
    '.........',
    '..ggg....',
    '.gGGGg...',
    '.gGGGg.g.',
    '..ggg.gGg',
    '.......g.',
    '...gg....',
    '...gg....',
    '.........',
  ] },
  iconClever: { palette: { p: '#ff7fb2', P: '#ffd0e2', k: '#8d3e5e' }, rows: [
    '...ppp...',
    '..pPPPp..',
    '.pPPPPPp.',
    '.pPPPPPp.',
    '..pPPPp..',
    '...pPp...',
    '...kkk...',
    '...kkk...',
    '.........',
  ] },
  iconSchooler: { palette: { b: '#62d2f7', W: '#fff', E: '#0a2a3f' }, rows: [
    '.........',
    '.....bbb.',
    'b..bbbbbb',
    'bbbbbbWEb',
    'bbbbbbbbb',
    'b..bbbbbb',
    '.....bbb.',
    '.........',
    '.........',
  ] },
  iconRare: { palette: { p: '#7d5be6', P: '#b98aff', W: '#fff' }, rows: [
    '...ppp...',
    '..pPPPp..',
    '.pPWPPPp.',
    '.pWPPPPp.',
    '.pPPPPPp.',
    '.pPPPPPp.',
    '..pPPPp..',
    '...ppp...',
    '.........',
  ] },
  iconDeep: { palette: { r: '#ff8a5c', E: '#3b0d0a', W: '#fff' }, rows: [
    '....r....',
    '...rrr...',
    '..rrrrr..',
    '..rWErW..',
    '..rrrrr..',
    '...rrr...',
    '.r.r.r.r.',
    '.r.r.r.r.',
    'r..r.r..r',
  ] },
  iconGem: { palette: { y: '#d98a12', Y: '#ffd24d', W: '#fff6cf' }, rows: [
    '..yyyyy..',
    '.yYWWYYy.',
    'yYWYYYYYy',
    'yyyyyyyyy',
    '.yYYYYYy.',
    '..yYYYy..',
    '...yYy...',
    '....y....',
    '.........',
  ] },
  iconMiss: { palette: { x: '#8ea5b1' }, rows: [
    '.........',
    '.xx...xx.',
    '..xx.xx..',
    '...xxx...',
    '...xxx...',
    '..xx.xx..',
    '.xx...xx.',
    '.........',
    '.........',
  ] },
};

const LETTERS = {
  F: ['######', '######', '##....', '##....', '#####.', '#####.', '##....', '##....', '##....'],
  I: ['####', '####', '.##.', '.##.', '.##.', '.##.', '.##.', '####', '####'],
  H: ['##..##', '##..##', '##..##', '##..##', '######', '######', '##..##', '##..##', '##..##'],
  L: ['##....', '##....', '##....', '##....', '##....', '##....', '##....', '######', '######'],
  O: ['..####..', '.######.', '##....##', '##....##', '##....##', '##....##', '##....##', '.######.', '..####..'],
  N: ['##...##', '###..##', '###..##', '####.##', '##.####', '##..###', '##..###', '##...##', '##...##'],
};
const LOGO_ROWS = ['#fff6d2', '#fff0b4', '#ffe28a', '#ffd266', '#ffc24a', '#ffb12f', '#ffa023', '#ff8f1c', '#f97d14'];

function newCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function paint(rows, palette) {
  const canvas = newCanvas(Math.max(...rows.map((row) => row.length)), rows.length);
  const ctx = canvas.getContext('2d');
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.' || !palette[ch]) return;
      ctx.fillStyle = palette[ch];
      ctx.fillRect(x, y, 1, 1);
    });
  });
  return canvas;
}

export const goldfish = () => paint(GOLDFISH, FISH);
// The goldfish's own colours, for shop skins that recolour it (cosmetics.js).
export const FISH_COLOURS = FISH;
export const anchor = () => paint(ANCHOR.rows, ANCHOR.palette);
export const silhouette = (name, color) => paint(SILHOUETTES[name], { ...LIT, '#': color });
export const icon = (name) => paint(ICONS[name].rows, ICONS[name].palette);

export function paintIcon(canvas, name) {
  const source = icon(name);
  canvas.width = source.width;
  canvas.height = source.height;
  canvas.getContext('2d').drawImage(source, 0, 0);
}

export function iconURL(name) {
  return icon(name).toDataURL();
}

const inCircle = (x, y, cx, cy, r) => Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= r;

export function cloud(seed) {
  const rnd = (n) => {
    const s = Math.sin((seed + 1) * (n + 1) * 91.17) * 4375.5453;
    return s - Math.floor(s);
  };
  const w = 64 + Math.floor(rnd(1) * 40);
  const h = 26;
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const puffs = [];
  const count = 4 + Math.floor(rnd(2) * 3);
  for (let i = 0; i < count; i += 1) {
    const r = 6 + rnd(3 + i) * 7;
    puffs.push({ x: r + (i / (count - 1)) * (w - 2 * r), y: h - r * (0.7 + rnd(9 + i) * 0.35), r });
  }
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (!puffs.some((p) => inCircle(x, y, p.x, p.y, p.r))) continue;
      ctx.fillStyle = y > h - 6 ? '#dff1f7' : '#ffffff';
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return canvas;
}

const SUN_RINGS = [[36, 'rgba(255,240,190,.28)'], [29, 'rgba(255,236,170,.42)'], [23, '#ffe88f'], [18, '#fff2b5']];

export function sun(rings = SUN_RINGS) {
  const size = 72;
  const canvas = newCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  for (const [r, color] of rings) {
    ctx.fillStyle = color;
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        if (inCircle(x, y, c, c, r)) ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  return canvas;
}

// Quantized alpha steps keep the goldfish's light looking like part of the pixel art.
export function glow(r, g, b) {
  const size = 96;
  const canvas = newCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const d = Math.hypot(x + 0.5 - c, y + 0.5 - c) / c;
      if (d >= 1) continue;
      const alpha = Math.round((1 - d) ** 2.2 * 14) / 14;
      if (alpha <= 0) continue;
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return canvas;
}

// A very small boat carrying a very large goldfish bowl. Split in two so the live goldfish
// can swim between the water and the front of the glass.
export const BOAT = { w: 104, h: 68, waterline: 63, bowl: { x: 52, y: 27, r: 24 } };

export function boat() {
  const { w, h, bowl } = BOAT;
  const back = newCanvas(w, h);
  const front = newCanvas(w, h);
  const bc = back.getContext('2d');
  const fc = front.getContext('2d');
  const top = bowl.y - bowl.r + 5;
  const waterTop = top + 5;
  const hullTop = 49;

  // The bowl sits down inside the boat, so none of its glass is drawn over the hull.
  for (let y = 0; y < hullTop; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const d = Math.hypot(x + 0.5 - bowl.x, y + 0.5 - bowl.y);
      if (d > bowl.r || y < top) continue;
      if (d > bowl.r - 1.6) {
        fc.fillStyle = 'rgba(226,250,255,.85)';
        fc.fillRect(x, y, 1, 1);
      } else if (y >= waterTop) {
        bc.fillStyle = y === waterTop ? '#c6f6f4' : y > bowl.y + 12 ? '#3fb9c9' : '#62d1da';
        bc.fillRect(x, y, 1, 1);
      } else {
        bc.fillStyle = 'rgba(226,250,255,.2)';
        bc.fillRect(x, y, 1, 1);
      }
    }
  }

  // Rim of the bowl.
  const half = Math.round(Math.sqrt(bowl.r ** 2 - (top - bowl.y) ** 2));
  fc.fillStyle = '#eefdff';
  fc.fillRect(bowl.x - half - 2, top - 2, half * 2 + 4, 2);
  fc.fillStyle = '#b7e6ee';
  fc.fillRect(bowl.x - half - 2, top, half * 2 + 4, 1);

  // Glass highlights.
  fc.fillStyle = 'rgba(255,255,255,.75)';
  [[34, 14], [33, 15], [32, 16], [31, 18], [30, 20], [30, 21], [29, 23], [29, 24], [29, 26]].forEach(([x, y]) => fc.fillRect(x, y, 2, 1));

  // Gravel and the plastic castle. The gravel runs all the way down to the glass, so no water
  // shows between it and the boat.
  const gravel = ['#d9b46a', '#b98d4c', '#e8cf95', '#a7773d'];
  for (let x = bowl.x - 15; x < bowl.x + 15; x += 1) {
    for (let y = 44; y <= bowl.y + bowl.r; y += 1) {
      if (!inCircle(x, y, bowl.x, bowl.y, bowl.r - 1.6)) continue;
      bc.fillStyle = gravel[(x * 7 + y * 3) % gravel.length];
      bc.fillRect(x, y, 1, 1);
    }
  }
  bc.fillStyle = '#8c95a3';
  bc.fillRect(61, 37, 8, 8);
  bc.fillRect(60, 34, 3, 4);
  bc.fillRect(64, 34, 2, 3);
  bc.fillRect(67, 34, 3, 4);
  bc.fillStyle = '#5a6371';
  bc.fillRect(64, 41, 2, 4);
  bc.fillStyle = '#c6ccd6';
  bc.fillRect(61, 37, 1, 8);

  // Hull.
  const hullBottom = h - 1;
  for (let y = hullTop; y <= hullBottom; y += 1) {
    const t = (y - hullTop) / (hullBottom - hullTop);
    const inset = Math.round(t ** 1.7 * 26);
    const x0 = 11 + inset;
    const x1 = w - 12 - inset;
    bc.fillStyle = '#3b1e0e';
    bc.fillRect(x0, y, x1 - x0 + 1, 1);
    if (y === hullTop || y === hullBottom) continue;
    bc.fillStyle = y <= hullTop + 2 ? '#e0a45e' : (y - hullTop) % 5 === 3 ? '#7f4a22' : y % 2 ? '#b06e36' : '#a4632e';
    bc.fillRect(x0 + 1, y, x1 - x0 - 1, 1);
  }
  bc.fillStyle = '#3b1e0e';
  bc.fillRect(8, hullTop - 3, 3, 3);
  bc.fillRect(w - 12, hullTop - 3, 4, 3);
  bc.fillStyle = '#e0a45e';
  bc.fillRect(9, hullTop - 2, 2, 2);
  bc.fillRect(w - 11, hullTop - 2, 2, 2);

  return { back, front };
}

// The wordmark, drawn as pixels so the O can be a fishbowl. Returns the art size.
export function drawLogo(canvas, fishShift = 0) {
  const word = 'FIHLLION';
  const pad = 2;
  const widths = [...word].map((ch) => LETTERS[ch][0].length);
  const artW = widths.reduce((sum, w) => sum + w, 0) + (word.length - 1) + pad * 2 + 1;
  const artH = 9 + pad * 2 + 2;
  canvas.width = artW;
  canvas.height = artH;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, artW, artH);

  const cells = [];
  let cursor = pad;
  let bowlX = 0;
  [...word].forEach((ch, i) => {
    if (ch === 'O') bowlX = cursor;
    LETTERS[ch].forEach((row, y) => {
      [...row].forEach((c, x) => {
        if (c === '#') cells.push([cursor + x, pad + y, y]);
      });
    });
    cursor += widths[i] + 1;
  });

  ctx.fillStyle = 'rgba(6,62,88,.55)';
  for (const [x, y] of cells) ctx.fillRect(x + 1, y + 2, 1, 1);
  ctx.fillStyle = '#54210a';
  for (const [x, y] of cells) ctx.fillRect(x - 1, y - 1, 3, 3);

  // Water and a tiny goldfish inside the O.
  ctx.fillStyle = '#6fe0e8';
  ctx.fillRect(bowlX + 2, pad + 3, 4, 4);
  ctx.fillStyle = '#c6f6f4';
  ctx.fillRect(bowlX + 2, pad + 2, 4, 1);
  ['..oo', 'oooe', '..oo'].forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.') return;
      ctx.fillStyle = ch === 'e' ? '#54210a' : '#ff7a12';
      ctx.fillRect(bowlX + 2 + x, pad + 3 + fishShift + y, 1, 1);
    });
  });

  for (const [x, y, row] of cells) {
    ctx.fillStyle = LOGO_ROWS[row];
    ctx.fillRect(x, y, 1, 1);
  }
  return { artW, artH };
}

// Thanksgiving ---------------------------------------------------------------------------

// L is the leaf's colour, D a darker vein.
const LEAF_SHAPES = [
  [
    '....L....',
    '..L.L.L..',
    'L.LLLLL.L',
    'LLLLDLLLL',
    '.LLLDLLL.',
    'LLLLDLLLL',
    '..LLDLL..',
    '....D....',
    '....D....',
  ],
  [
    '..LL..',
    '.LLLL.',
    'LLLDLL',
    '.LLDL.',
    'LLLDLL',
    '.LLDL.',
    'LLLDLL',
    '..LD..',
    '...D..',
  ],
  [
    '..L..',
    '.LLL.',
    'LLDLL',
    'LLDLL',
    '.LDL.',
    '..D..',
    '..D..',
  ],
];
const LEAF_COLOURS = [['#c7352b', '#8a1f1a'], ['#de6a2a', '#9c3f14'], ['#eb9b30', '#a8601a'], ['#f2c24e', '#b07f22'], ['#a35a2b', '#6b3417']];

// Every shape in every colour, so a pile of leaves never looks copy-pasted.
export function leaves() {
  return LEAF_SHAPES.flatMap((rows) => LEAF_COLOURS.map(([L, D]) => paint(rows, { L, D })));
}

// Where the hat sits on the GOLDFISH grid: the brim rests on the top of the head, and the
// crown hides the front of the dorsal fin, so the fin pokes out behind it.
export const HAT_AT = { x: 18, y: -3 };
// A tapered crown with a square buckle centred on its band. The brim is a short ledge that ends
// on the head; a longer one read as a stray line sticking out over the forehead.
export function pilgrimHat() {
  return paint([
    '..KKKKK..',
    '..KhkkK..',
    '.KhkkkkK.',
    '.KhkkkkK.',
    '.KBYYYBK.',
    '.KBYByBK.',
    '.KByyyBK.',
    'KKKKKKKKK',
  ], { K: '#141217', k: '#34313a', h: '#56525e', B: '#0e0d11', Y: '#f2c14e', y: '#b8862a' });
}

// First place on the leaderboard: the goldfish in a crown. The crown sits where the pilgrim hat
// does, its band on top of the head and the dorsal fin poking out behind it.
const CROWN = [
  '.K...K...K.',
  'KWK.KWK.KWK',
  'KYK.KYK.KYK',
  'KYYKYYYKYYK',
  'KYYYYLYYYYK',
  'KYRYYBYYRYK',
  'KYYYYYYYYYK',
  'KyyyyyyyyyK',
  'KKKKKKKKKKK',
];
const CROWN_COLOURS = { K: '#5a2a06', W: '#fff8e0', Y: '#ffc94d', L: '#fff1b8', y: '#d98a12', R: '#ff5a6e', B: '#7fe7dc' };

export function champion() {
  const canvas = newCanvas(GOLDFISH[0].length, GOLDFISH.length + 4);
  const ctx = canvas.getContext('2d');
  stamp(ctx, GOLDFISH, FISH, 0, 4);
  stamp(ctx, CROWN, CROWN_COLOURS, 17, 0);
  return canvas;
}

// The same crown on a goldfish drawn with its top-left at (left, top + 4), for a fish in a shop skin.
export const paintCrown = (ctx, left, top) => stamp(ctx, CROWN, CROWN_COLOURS, left + 17, top);

function stamp(ctx, rows, palette, left, top) {
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.' || !palette[ch]) return;
      ctx.fillStyle = palette[ch];
      ctx.fillRect(left + x, top + y, 1, 1);
    });
  });
}

// The bowl moves indoors for Thanksgiving: a dining-room wall, a window onto an autumn
// afternoon, a leaf garland, and the back rim of the tank the boat floats in.
const ROOM = {
  wallTop: [146, 154, 106], wallLow: [212, 210, 160], panel: [118, 128, 84],
  trim: '#ece2c4', trimShade: '#c4b78f', trimDark: '#7d7a5c',
  wood: '#5c3822', woodLight: '#8f633f', woodDark: '#33200f',
  curtain: '#8e2a2a', curtainLight: '#ad3a32', curtainDark: '#5c191b',
  twine: '#6e5230', brass: '#d0a040', brassDark: '#8a6420',
};
const rgbText = ([r, g, b]) => `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
const blend = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// The view out of the window, painted at the size of its glass. Leaves fall across it live.
export function windowView(w, h) {
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  for (let y = 0; y < h; y += 2) {
    fill(rgbText(blend([112, 150, 200], [255, 200, 146], Math.min(1, y / (h * 0.74)))), 0, y, w, 2);
  }
  const sx = w * 0.3;
  const sy = h * 0.6;
  for (const [r, color] of [[10, 'rgba(255,196,128,.35)'], [7, '#ffb25c'], [5, '#ffd28a']]) {
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        if (inCircle(x, y, sx, sy, r)) fill(color, x, y);
      }
    }
  }
  for (let x = 0; x < w; x += 1) {
    const top = Math.round(h * 0.68 + Math.sin(x * 0.17) * 1.6 + Math.sin(x * 0.06 + 1) * 2.4);
    fill('#9a7682', x, top, 1, h - top);
  }
  const trees = [['#c7352b', '#8a1f1a'], ['#de6a2a', '#9c3f14'], ['#eb9b30', '#a8601a'], ['#f2c24e', '#b07f22']];
  for (let i = 0, cx = 2; cx < w + 4; i += 1, cx += 5 + ((i * 7) % 4)) {
    const r = 3 + ((i * 5) % 3);
    const cy = h * 0.8 - (i % 2);
    const [leaf, shade] = trees[(i * 3) % trees.length];
    fill('#4a2c18', Math.round(cx), Math.round(cy + r - 1), 1, 4);
    for (let y = Math.floor(cy - r); y <= cy + r; y += 1) {
      for (let x = Math.floor(cx - r); x <= cx + r; x += 1) {
        if (inCircle(x, y, cx, cy, r)) fill(y > cy + r / 3 ? shade : leaf, x, y);
      }
    }
  }
  const ground = Math.round(h * 0.88);
  fill('#9c7a44', 0, ground, w, 1);
  fill('#7d5f34', 0, ground + 1, w, h - ground - 1);
  return canvas;
}

// Thanksgiving dinner -------------------------------------------------------------------

// The roast turkey on its platter, drawn as ellipses so the dome comes out smooth.
function roastTurkey() {
  const w = 28;
  const h = 15;
  const base = h - 1;
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const fill = (color, x, y) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };
  const inside = (x, y, cx, cy, rx, ry) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2;
  for (let y = base - 2; y <= base; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (inside(x, y, 14, base - 0.6, 14, 1.9) <= 1) fill(y === base ? '#a9b4b9' : '#e6ecee', x, y);
    }
  }
  for (let y = 0; y <= base - 2; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const d = inside(x, y, 14, base - 2, 10.5, 9);
      if (d > 1) continue;
      const t = (y - (base - 11)) / 9;
      fill(d > 0.8 ? '#5a2a0e' : t < 0.3 ? '#e3a052' : t < 0.62 ? '#c87432' : '#a2541f', x, y);
    }
  }
  for (const cx of [4.5, 23.5]) {
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const d = inside(x, y, cx, base - 5.5, 2.7, 2.7);
        if (d <= 1) fill(d > 0.6 ? '#5a2a0e' : '#c06c2c', x, y);
      }
    }
    const out = cx < 14 ? -1 : 1;
    const bx = Math.round(cx - 0.5);
    fill('#f3e6c8', bx + out, base - 8);
    fill('#f3e6c8', bx + out * 2, base - 9);
    for (const [dx, dy] of [[2, -10], [3, -10], [2, -11], [3, -11], [4, -11], [3, -12]]) fill('#ffffff', bx + out * dx, base + dy);
    fill('#dd9446', bx - 1, base - 6);
  }
  for (const [x, y] of [[9, 6], [10, 6], [11, 6], [8, 7], [9, 7]]) fill('#f6cf86', x, y);
  for (const [x, y] of [[1, base - 1], [2, base - 2], [3, base - 1], [24, base - 1], [25, base - 2], [26, base - 1]]) fill('#4f8a2b', x, y);
  return canvas;
}

const DISHES = {
  pie: paint([
    '...W...W...',
    '.CcWcCcWcC.',
    'CFFfFFFfFFC',
    'CCCCCCCCCCC',
    '.ttttttttt.',
  ], { W: '#fff8ec', C: '#c98a3e', c: '#e2a95a', F: '#d9701e', f: '#ee8a32', t: '#9aa3a8' }),
  potatoes: paint([
    '..s....s..',
    '...s..s...',
    '....yy....',
    '..MMyyMM..',
    '.MMMMMmMM.',
    'MmMMMMMMMm',
    'BBBBBBBBBB',
    '.BbBBBBbB.',
    '..BBBBBB..',
  ], { s: 'rgba(255,255,255,.5)', y: '#f7d64a', M: '#f4ecd6', m: '#d8ccb0', B: '#3d6fa8', b: '#2a4f7c' }),
  cranberry: paint([
    '.RRRRRR.',
    '.rcRRRr.',
    '.RRRRRR.',
    '.rcRRRr.',
    '.RRRRRR.',
    'pppppppp',
    '.qqqqqq.',
  ], { R: '#b0202c', r: '#7a1020', c: '#d8505a', p: '#e6ecee', q: '#a9b4b9' }),
  cider: paint([
    '.yy.',
    '.GG.',
    '.GG.',
    '.Gg.',
    'GGgG',
    'GGgG',
    'LLLL',
    'LllL',
    'LLLL',
    'GGgG',
    'GGgG',
    'GGGG',
  ], { y: '#d0a040', G: '#2e5a2a', g: '#5f9a54', L: '#efe2c0', l: '#c8622a' }),
  rolls: paint([
    '..LlL.LlL..',
    '.LLLLLLLLL.',
    'WwWwWwWwWwW',
    'wWwWwWwWwWw',
    '.WwWwWwWwW.',
    '..wwwwwww..',
  ], { L: '#e6a95a', l: '#b87830', W: '#a8783a', w: '#7a5226' }),
  beans: paint([
    '..oOooOoOo..',
    '.GgoGgOgGgo.',
    'DDDDDDDDDDDD',
    'DddddddddddD',
    '.DDDDDDDDDD.',
  ], { o: '#e0a050', O: '#b8762a', G: '#4f8a2b', g: '#356a1c', D: '#ece6d8', d: '#c9c0ae' }),
  sweetPotato: paint([
    '.WwW.WwW.WwW',
    'OWWOOWWOOWWO',
    'OOOOOOOOOOOO',
    'RRRRRRRRRRRR',
    '.RrrrrrrrrR.',
  ], { W: '#fff6e4', w: '#d9a066', O: '#e8862e', R: '#a8432e', r: '#7c2e1e' }),
  stuffing: paint([
    '..sbsbbs..',
    '.bsbBsbsb.',
    'sbBsbbsBbs',
    'YYYYYYYYYY',
    '.YyyyyyyY.',
    '..YYYYYY..',
  ], { s: '#7a5a30', b: '#a8783e', B: '#5d7a2b', Y: '#e8c23a', y: '#b8922a' }),
  pecanPie: paint([
    '.CcCcCcCcC.',
    'CPpPpPpPpPC',
    'CPPPPPPPPPC',
    'CCCCCCCCCCC',
    '.ttttttttt.',
  ], { C: '#c98a3e', c: '#e2a95a', P: '#5a2a12', p: '#8a4a22', t: '#9aa3a8' }),
  corn: paint([
    '..gYYYYYYg..',
    '.gYyYyYyYyg.',
    'ggYYYYYYYYgg',
    'pppppppppppp',
    '.qqqqqqqqqq.',
  ], { Y: '#f2c84a', y: '#d8a52c', g: '#7aa043', p: '#e6ecee', q: '#a9b4b9' }),
};

// A plate and a glass of cider, for the gaps between dishes.
const placeSetting = () => paint([
  '.........gaag',
  '.........gaag',
  '.........gAAg',
  '..........gg.',
  '..nnnn....gg.',
  'PPPPPPPP.gggg',
  '.pppppp......',
], { g: '#cfe7ea', a: '#e0962c', A: '#c47a1c', n: '#c8622a', P: '#f6f3ea', p: '#c9c4b4' });

// A taper in a brass holder. Its flame is drawn live, just above the wick.
const candle = () => Object.assign(paint([
  '.k..',
  ...Array(9).fill('.Cc.'),
  '.bb.',
  '.Bb.',
  '.BB.',
  'bBBb',
  'BBBB',
], { k: '#3a2a1a', C: '#f6ecd2', c: '#d9cba6', B: '#d0a040', b: '#8a6420' }), { isCandle: true });

const chair = () => paint([
  '.KK......KK.',
  'KTTKKKKKKTTK',
  'KTTTTTTTTTTK',
  'KTttttttttTK',
  'KKKKKKKKKKKK',
  ...Array(12).fill('KTK.K..K.KTK'),
  'KKKKKKKKKKKK',
  ...Array(5).fill('KTK......KTK'),
], { K: '#3e2414', T: '#8a5530', t: '#6a3e20' });

const GARLAND_ROWS = 22; // the garland hangs this far below the ceiling
const FLAME_ROWS = 4;
const DISH_GAP = 3;
const rowWidth = (row) => row.reduce((sum, img) => sum + img.width, 0) + DISH_GAP * Math.max(0, row.length - 1);
// How far down the lowest of `boxes` reaches over columns c0..c1 (boxes are { c0, c1, row }).
const reach = (boxes, c0, c1) => boxes.reduce((row, b) => (b.c1 < c0 || b.c0 > c1 ? row : Math.max(row, b.row)), -Infinity);

// The run of columns at least `width` wide where every cap is at least `height`, nearest the
// middle of the room.
function findRun(caps, w, height, width) {
  let best = null;
  const offCentre = (run) => Math.abs((run.l + run.r) / 2 - w / 2);
  for (let c = 0, start = null; c <= w; c += 1) {
    if (c < w && caps[c] !== null && caps[c] >= height) {
      if (start === null) start = c;
    } else if (start !== null) {
      const run = { l: start, r: c - 1 };
      if (run.r - run.l + 1 >= width && (!best || offCentre(run) < offCentre(best))) best = run;
      start = null;
    }
  }
  return best;
}

// Decides where the dinner table, window and portrait go. The table rises as high as it can
// (30 rows above the water) while its widest gap still fits the turkey and its candles under
// whatever is above: the title text, the window or the portrait. `text` lists the title's
// lines as { c0, c1, row } in room pixels.
function planRoom({ w, waterY, boatAt, boatOnRight, text }) {
  const turkey = roastTurkey();
  const turkeyRow = turkey.width + 2 * candle().width + 2 * DISH_GAP;
  const ww0 = Math.min(64, Math.max(36, Math.round(w * 0.16)));
  const winCentre = w * (boatOnRight ? 0.14 : 0.82);
  let plan = null;
  const textBottom = reach(text, 0, w);
  for (let rise = Math.max(15, Math.min(30, waterY - textBottom - 3)); rise >= 15; rise -= 1) {
    const top = waterY - rise;
    const base = top + 1; // the row dishes stand on
    let win = null;
    for (const gap of [20, 4]) {
      const bottom = top - gap;
      const ceiling = Math.max(GARLAND_ROWS, reach(text, winCentre - ww0 / 2 - 11, winCentre + ww0 / 2 + 11) + 7); // room for the curtain rod
      const wh = Math.min(Math.round(ww0 * 1.2), bottom - ceiling);
      if (wh < 30) continue;
      const ww = Math.min(ww0, Math.round(wh / 1.2));
      win = { x: Math.round(winCentre - ww / 2), y: bottom - wh, w: ww, h: wh };
      break;
    }
    const px = Math.round(boatOnRight ? boatAt + 28 : (boatAt - BOAT.bowl.r - 2) / 2 - 19);
    const py = top - 22 - 28;
    const picture = px >= 2 && px + 40 <= w && py - 8 >= Math.max(GARLAND_ROWS, reach(text, px, px + 38) + 1)
      ? { x: px, y: py } : null;
    // Down low the boat's own turkey and pumpkins would hide dishes, so the whole boat stays clear.
    const half = rise < 24 ? BOAT.w / 2 + 2 : BOAT.bowl.r + 2;
    const boatSpan = [Math.round(boatAt - half), Math.round(boatAt + half)];
    const above = [...text];
    if (win) above.push({ c0: win.x - 11, c1: win.x + win.w + 11, row: win.y + win.h + 3 });
    if (picture) above.push({ c0: picture.x, c1: picture.x + 38, row: picture.y + 28 });
    // How tall a dish can stand in each column (null behind the boat).
    const caps = Array.from({ length: w }, (_, c) => (
      c < 1 || c > w - 2 || (c >= boatSpan[0] && c <= boatSpan[1]) ? null : base - reach(above, c, c)));
    // The turkey and its candles go in the run of columns tall enough for a candle flame that's
    // nearest the middle of the screen. At the lowest table height the turkey can go alone.
    let main = findRun(caps, w, candle().height + FLAME_ROWS, turkeyRow);
    if (main) main.candles = true;
    else if (rise === 15) main = findRun(caps, w, turkey.height, turkey.width);
    if (main) main.maxH = Math.min(...caps.slice(main.l, main.r + 1));
    // Everywhere else, runs of columns with the same headroom.
    const segments = [];
    caps.forEach((maxH, c) => {
      if (maxH === null || (main && c >= main.l && c <= main.r)) return;
      const last = segments[segments.length - 1];
      if (last && last.r === c - 1 && last.maxH === maxH) last.r = c;
      else segments.push({ l: c, r: c, maxH });
    });
    plan = { top, base, win, picture, boatSpan, above, segments, main };
    if (main) break;
  }
  return plan;
}

// The dinner table runs the width of the room behind the tank. Chairs stand behind it wherever
// they'd show; dishes fill each gap, as tall as that gap allows. Returns where each flame goes.
function dinnerTable(ctx, { w, rimTop, plan }) {
  const { top, base, boatSpan, above, segments, main } = plan;
  const fill = (color, x, y, cw = 1, ch = 1) => {
    if (cw <= 0 || ch <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };

  const seat = chair();
  for (let x = 6; x + seat.width < w; x += 46) {
    const chairTop = top - seat.height + 3;
    if (x + seat.width > boatSpan[0] && x < boatSpan[1]) continue;
    if (chairTop <= reach(above, x, x + seat.width) + 1) continue;
    ctx.drawImage(seat, x, chairTop);
  }

  // Tablecloth: the top, its front edge, folds, and a plaid band near the hem when it shows.
  fill('#f7f0de', 0, top, w, 1);
  fill('#efe5cc', 0, top + 1, w, 1);
  fill('#e6d9bc', 0, top + 2, w, 1);
  fill('#cdbd98', 0, top + 3, w, 1);
  const drop = rimTop - top - 4;
  fill('#f1e7cf', 0, top + 4, w, drop);
  for (let x = 3; x < w; x += 7) {
    fill('#dccdab', x, top + 4, 1, drop);
    fill('#fbf5e6', x + 1, top + 4, 1, drop);
  }
  if (drop >= 8) {
    fill('#e8c23a', 0, rimTop - 6, w, 1);
    for (let x = 0; x < w; x += 4) {
      fill('#c8622a', x, rimTop - 5, 2, 2);
      fill('#a24a1c', x + 2, rimTop - 5, 2, 2);
    }
  }

  const queue = ['pie', 'potatoes', 'cranberry', 'sweetPotato', 'cider', 'rolls', 'stuffing', 'beans', 'pecanPie', 'corn']
    .map((name) => DISHES[name]);
  const setting = placeSetting();
  const candles = [];
  const ordered = [main, ...segments.filter((seg) => seg !== main).sort((a, b) => b.r - b.l - (a.r - a.l))].filter(Boolean);
  for (const seg of ordered) {
    const room = seg.r - seg.l + 1;
    const fits = (img) => img.height + (img.isCandle ? FLAME_ROWS : 0) <= seg.maxH;
    let row = [];
    if (seg === main) row = main.candles ? [candle(), roastTurkey(), candle()] : [roastTurkey()];
    let right = true;
    const add = (img) => {
      row = right ? [...row, img] : [img, ...row];
      right = !right;
    };
    for (let k = 0; k < queue.length;) {
      if (fits(queue[k]) && rowWidth([...row, queue[k]]) <= room) add(queue.splice(k, 1)[0]);
      else k += 1;
    }
    while (fits(setting) && rowWidth([...row, setting]) <= room) add(setting);
    let x = Math.round(seg.l + (room - rowWidth(row)) / 2);
    for (const img of row) {
      ctx.drawImage(img, x, base - img.height + 1);
      if (img.isCandle) candles.push({ x: x + 1, y: base - img.height });
      x += img.width + DISH_GAP;
    }
  }
  return candles;
}

// Everything above the water, painted once per screen size at sprite scale. The window's glass
// is left clear so the view and its leaves can be drawn underneath. Rows from waterY down sit
// behind the waves.
export function thanksgivingRoom({ w, h, waterY, boatAt, boatOnRight, text }) {
  const plan = planRoom({ w, waterY, boatAt, boatOnRight, text });
  const { win, picture } = plan;
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  const rimTop = waterY - 12;

  // Wallpaper, darker toward the ceiling, with a pale stripe and a small diamond in each panel.
  for (let y = 0; y < h; y += 2) {
    const t = Math.min(1, Math.floor((y / rimTop) * 14) / 14);
    fill(rgbText(blend(ROOM.wallTop, ROOM.wallLow, t)), 0, y, w, 2);
  }
  for (let x = 0; x < w; x += 14) {
    fill('rgba(255,250,224,.09)', x, 0, 4, h);
    fill('rgba(46,56,30,.07)', x - 1, 0, 1, h);
    fill('rgba(46,56,30,.07)', x + 4, 0, 1, h);
    for (let y = 12; y < rimTop; y += 16) {
      fill('rgba(255,250,224,.11)', x + 9, y, 1, 3);
      fill('rgba(255,250,224,.11)', x + 8, y + 1, 3, 1);
    }
  }

  // Crown moulding along the ceiling.
  fill(ROOM.trimShade, 0, 0, w, 1);
  fill(ROOM.trim, 0, 1, w, 2);
  fill(ROOM.trimShade, 0, 3, w, 1);
  fill('rgba(30,36,18,.22)', 0, 4, w, 1);

  if (picture) {
    const { x, y } = picture;
    fill(ROOM.twine, x + 18, y - 7, 2, 1);
    for (let i = 1; i <= 7; i += 1) {
      fill(ROOM.twine, x + 18 - Math.round(i * 2.2), y - 7 + i);
      fill(ROOM.twine, x + 19 + Math.round(i * 2.2), y - 7 + i);
    }
    fill(ROOM.brassDark, x, y, 38, 28);
    fill(ROOM.brass, x + 1, y + 1, 36, 26);
    fill('#f0cd70', x + 1, y + 1, 36, 1);
    fill(ROOM.brassDark, x + 2, y + 2, 34, 24);
    fill('#2f4a36', x + 3, y + 3, 32, 22);
    fill('#3b5a42', x + 3, y + 3, 32, 8);
    stamp(ctx, GOLDFISH, FISH, x + 4, y + 6);
    ctx.drawImage(pilgrimHat(), x + 4 + HAT_AT.x, y + 6 + HAT_AT.y);
    fill('rgba(30,36,18,.25)', x + 1, y + 28, 38, 1);
  }

  if (win) {
    const { x, y, w: ww, h: wh } = win;
    // Glass: cleared for the view underneath, then the frame and its cross bars.
    ctx.clearRect(x + 3, y + 3, ww - 6, wh - 6);
    fill(ROOM.trimShade, x, y, ww, 3);
    fill(ROOM.trimShade, x, y + wh - 3, ww, 3);
    fill(ROOM.trimShade, x, y, 3, wh);
    fill(ROOM.trimShade, x + ww - 3, y, 3, wh);
    fill(ROOM.trim, x + 1, y + 1, ww - 2, 1);
    fill(ROOM.trim, x + 1, y + 1, 1, wh - 2);
    fill(ROOM.trim, x + ww - 2, y + 1, 1, wh - 2);
    const midX = x + Math.floor(ww / 2) - 1;
    const midY = y + 3 + Math.round((wh - 6) * 0.42);
    fill(ROOM.trim, midX, y + 3, 2, wh - 6);
    fill(ROOM.trim, x + 3, midY, ww - 6, 2);
    fill(ROOM.trimShade, midX + 1, y + 3, 1, wh - 6);
    // Sill.
    fill(ROOM.trim, x - 3, y + wh, ww + 6, 2);
    fill(ROOM.trimShade, x - 3, y + wh + 2, ww + 6, 1);
    fill('rgba(30,36,18,.25)', x - 2, y + wh + 3, ww + 4, 1);
    // Curtains gathered with brass ties, hanging from a rod.
    const rodY = y - 4;
    fill(ROOM.brassDark, x - 9, rodY, ww + 18, 2);
    fill(ROOM.brass, x - 9, rodY, ww + 18, 1);
    fill(ROOM.brass, x - 11, rodY - 1, 2, 4);
    fill(ROOM.brass, x + ww + 9, rodY - 1, 2, 4);
    const tieY = y + Math.round(wh * 0.56);
    const bottom = y + wh + 6;
    for (let row = rodY + 2; row < bottom; row += 1) {
      const into = row < tieY
        ? 8 - Math.round(((row - rodY) / (tieY - rodY)) * 9)
        : -1 + Math.round(((row - tieY) / (bottom - tieY)) * 4);
      const width = 8 + into;
      for (let i = 0; i < width; i += 1) {
        const fold = i % 3 === 0 ? ROOM.curtainDark : i % 3 === 1 ? ROOM.curtainLight : ROOM.curtain;
        fill(fold, x - 8 + i, row);
        fill(fold, x + ww + 7 - i, row);
      }
    }
    fill(ROOM.brass, x - 8, tieY, 7, 2);
    fill(ROOM.brass, x + ww + 1, tieY, 7, 2);
  }

  // A garland of leaves swagged between hooks under the moulding.
  const swags = Math.max(2, Math.round(w / 90));
  const leafRows = [LEAF_SHAPES[1], LEAF_SHAPES[2]];
  let n = 0;
  for (let s = 0; s < swags; s += 1) {
    const x0 = Math.round((s * w) / swags);
    const x1 = Math.round(((s + 1) * w) / swags);
    const half = (x1 - x0) / 2;
    let prev = null;
    const cord = (x) => Math.round(5 + 7 * (1 - ((x - x0 - half) / half) ** 2));
    for (let x = x0; x <= x1; x += 1) {
      const y = cord(x);
      fill(ROOM.twine, x, Math.min(y, prev ?? y), 1, Math.abs(y - (prev ?? y)) + 1);
      prev = y;
    }
    for (let x = x0 + 5; x < x1 - 3; x += 7, n += 1) {
      const rows = leafRows[n % 2];
      const [L, D] = LEAF_COLOURS[(n * 2) % LEAF_COLOURS.length];
      stamp(ctx, rows, { L, D }, x - Math.floor(rows[0].length / 2), cord(x));
    }
    stamp(ctx, ['R.R', '.R.', 'R.R'], { R: ROOM.curtainLight }, x0 - 1, 4);
  }

  const candles = dinnerTable(ctx, { w, rimTop, plan });

  // The back rim of the tank, with the wall showing through the glass below it.
  fill(ROOM.woodLight, 0, rimTop, w, 1);
  fill(ROOM.wood, 0, rimTop + 1, w, 2);
  fill(ROOM.woodDark, 0, rimTop + 3, w, 1);
  fill('rgba(127,231,220,.22)', 0, rimTop + 4, w, h - rimTop - 4);
  fill('rgba(240,255,250,.5)', 0, rimTop + 4, w, 1);

  return { canvas, candles, win };
}

// A turkey on the stern and two pumpkins on the bow, painted onto the boat's front layer.
export function dressBoatForThanksgiving({ front }) {
  const ctx = front.getContext('2d');
  const pumpkin = { O: '#ee8a26', d: '#c25f17', S: '#5d7a2b' };
  stamp(ctx, [
    '....S....',
    '..OOSOO..',
    '.OdOOOdO.',
    'OdOOdOOdO',
    'OdOOdOOdO',
    '.OdOOOdO.',
    '..OOOOO..',
  ], pumpkin, 13, 42);
  stamp(ctx, [
    '..S...',
    '.OOOO.',
    'OdOOdO',
    'OdOOdO',
    '.OOOO.',
  ], pumpkin, 22, 44);
  stamp(ctx, [
    '.........RORR.',
    '........ROYOOR',
    '........RYOYOR',
    '..HH....ROYYOR',
    '.HEHH...RYOYOR',
    'FHHHH..BROYOR.',
    '.wHHBBBBBRRR..',
    '.w.BBBbbbBB...',
    '...BBbbbbBB...',
    '....BBBBBB....',
    '.....F..F.....',
    '....FF.FF.....',
  ], {
    R: '#a8402a', O: '#e07b2c', Y: '#f2c14e', H: '#c2453a', E: '#1a0d08', F: '#e8a33a', w: '#d63a2e', B: '#7a4a26', b: '#56331a',
  }, BOAT.w - 26, 37);
}

// Christmas ------------------------------------------------------------------------------

// Christmas Eve on a frozen lake. Above the water there's a night sky, snowy mountains, a pine
// forest along the far shore, a decorated tree and a log cabin with its lights on. The lake is
// frozen over except for a hole around the boat, which is where the goldfish dives in. The stars,
// northern lights, moon, sleigh, falling snow, bulbs, lanterns and chimney smoke move live
// (world.js); the shore and the ice are painted once per screen size. The sky is dark, so the
// title text turns light (style.css, [data-theme="christmas"]).
const XMAS = {
  pine: '#1d5233', pineDark: '#113420', pineLight: '#2f7346', pineTip: '#56a06a',
  gold: '#f2c14e', goldLight: '#ffe08a',
  snow: '#eef4fc', snowTop: '#f8fbff', snowShade: '#c3d3ec', snowDeep: '#93abd4', sparkle: '#ffffff',
  log: '#76462a', logShade: '#5a341c', logSeam: '#2e180c', logEnd: '#b48452',
  frame: '#3a2010', lit: '#ffcf6a', litBright: '#fff0b8', muntin: '#9a6a32',
  stone: '#6e6862', stoneDark: '#4e4842',
  red: '#d0283a', redDark: '#8e1420', coal: '#1e1e2a', carrot: '#f08a24', carrotTip: '#c8601a',
  stick: '#5a3a1a', icicle: '#d8f0ff', cream: '#fff8f0',
  bankTop: '#d3dff3', bank: '#b7c7e4', bankShade: '#9aadd4',
};
export const XMAS_SKY = { top: [8, 13, 38], low: [52, 64, 116] };

// The four bulb colours: lit, unlit, and the rgb of the glow. world.js twinkles them.
export const LIGHT_COLOURS = [
  { on: '#ff5a52', off: '#6e1d1f', glow: [255, 96, 84] },
  { on: '#ffd34e', off: '#6e5418', glow: [255, 211, 92] },
  { on: '#5fe08a', off: '#1d5630', glow: [100, 230, 140] },
  { on: '#6cb4ff', off: '#1e3c70', glow: [110, 180, 255] },
];

// The goldfish's Santa hat. `x` is where it starts on the GOLDFISH grid, and its bottom row rests
// on row 4, the top of the head, like the pilgrim hat. It's the shop's free Santa Hat too.
export const SANTA_HAT = {
  x: 16,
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
};
export const santaHat = () => paint(SANTA_HAT.rows, SANTA_HAT.colours);

// A repeatable 0..1 value for a pixel, so texture and decorations land the same way every time.
const grain = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const BANK_ROWS = 6; // the far shore's snow rises about this far above the water
const ICE_ABOVE = 26; // the ice's canvas starts this far above the water, for what stands on it,
const ICE_BELOW = 44; // and reaches this far below it, for the shadow under the ice

// The full moon with a soft halo, `r` pixels from its middle to its edge.
export function moon(r) {
  const halo = r + 7;
  const size = halo * 2;
  const canvas = newCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const craters = [[-0.35, -0.15, 0.28], [0.3, 0.32, 0.2], [0.05, -0.52, 0.14], [-0.22, 0.5, 0.12], [0.48, -0.14, 0.1]];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x + 0.5 - halo;
      const dy = y + 0.5 - halo;
      const d = Math.hypot(dx, dy);
      let colour = null;
      if (d <= r) {
        colour = '#f6f1dc';
        if (craters.some(([cx, cy, cr]) => Math.hypot(dx - cx * r, dy - cy * r) <= cr * r)) colour = '#ddd5b8';
        else if (d > r - 1.3 && dx + dy > 0) colour = '#e4dcc2';
      } else if (d <= r + 1.8) colour = 'rgba(246,241,220,.28)';
      else if (d <= r + 4.2) colour = 'rgba(214,224,255,.13)';
      else if (d <= halo) colour = 'rgba(214,224,255,.06)';
      if (colour) {
        ctx.fillStyle = colour;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  return canvas;
}

// Santa's sleigh and a reindeer, both facing right, in silhouette: they're only ever seen
// against the night sky and the moon. world.js harnesses a few reindeer ahead of the sleigh.
const SLEIGH_ROWS = [
  '........##.........',
  '.......####........',
  '......#####........',
  '.##...######.......',
  '####..#######......',
  '#####.########..##.',
  '##################.',
  '.#################.',
  '..################.',
  '...##############..',
  '....#.........#...#',
  '...###############.',
];
const DEER_ROWS = [
  '...........#.#',
  '..........#.#.',
  '..........##..',
  '.........#####',
  '.#######.##...',
  '##########....',
  '.#########....',
  '.#.#.....##...',
  '#...#......##.',
];
export function sleigh(colour = '#070b1d') {
  return { sled: paint(SLEIGH_ROWS, { '#': colour }), deer: paint(DEER_ROWS, { '#': colour }) };
}

// How many rows each column has above `base` before it would reach the title text. Each column
// gives way to its neighbours too, so what's painted under the text slopes down to clear it
// instead of stepping.
function headroom(text, w, base, slope = 1) {
  const room = Array.from({ length: w }, (_, c) => base - (reach(text, c, c) + 3));
  for (let c = 1; c < w; c += 1) room[c] = Math.min(room[c], room[c - 1] + slope);
  for (let c = w - 2; c >= 0; c -= 1) room[c] = Math.min(room[c], room[c + 1] + slope);
  return room;
}

// A range of peaks standing on `base`, lit on the side facing the moon, with snow above a line
// `snowLine` of the way up. Each peak is kept low enough to stay under the title text.
function mountains(ctx, { w, base, maxH, room, moonSide, seed, colours, snowLine }) {
  const peaks = [];
  const count = Math.max(3, Math.round(w / 44));
  for (let i = 0; i < count; i += 1) {
    const px = Math.round(((i + 0.15 + grain(i, seed) * 0.7) / count) * w);
    const s = 0.42 + grain(i, seed + 1) * 0.65;
    let ph = maxH * (0.36 + grain(i, seed + 2) * 0.64);
    const spread = Math.ceil(ph / s);
    for (let c = Math.max(0, px - spread); c <= Math.min(w - 1, px + spread); c += 1) {
      ph = Math.min(ph, room[c] + Math.abs(c - px) * s);
    }
    if (ph >= 6) peaks.push({ px, s, ph: Math.round(ph) });
  }
  for (let c = 0; c < w; c += 1) {
    let peak = null;
    let height = 0;
    for (const p of peaks) {
      const ph = p.ph - Math.abs(c - p.px) * p.s;
      if (ph > height) {
        height = ph;
        peak = p;
      }
    }
    if (!peak || height < 1) continue;
    const ridge = Math.round(base - height + grain(c, seed + 3) * 1.4);
    const lit = c === peak.px || Math.sign(c - peak.px) === moonSide;
    const snowTo = Math.round(base - peak.ph * (1 - snowLine) + (grain(c, seed + 4) - 0.5) * 3);
    ctx.fillStyle = lit ? colours.lit : colours.shade;
    ctx.fillRect(c, ridge, 1, base - ridge + 1);
    if (snowTo > ridge) {
      ctx.fillStyle = lit ? colours.snowLit : colours.snowShade;
      ctx.fillRect(c, ridge, 1, snowTo - ridge);
    }
  }
}
const FAR_PEAKS = { lit: '#3c4c84', shade: '#2d3a68', snowLit: '#aebde4', snowShade: '#7888b8' };
const NEAR_HILLS = { lit: '#2a3964', shade: '#1f2b50', snowLit: '#cbd7f0', snowShade: '#8e9fca' };

const PINES = {
  far: { light: '#2b4068', body: '#21324f', dark: '#18253e', snow: '#9cb0d6', trunk: '#141c30' },
  near: { light: '#27564f', body: '#1b4040', dark: '#122e31', snow: '#d2dff2', trunk: '#1c1612' },
  lit: { light: XMAS.pineLight, body: XMAS.pine, dark: XMAS.pineDark, snow: XMAS.snow, trunk: '#4a2c18' },
};

// A snowy pine `height` rows from its tip to the ground, its boughs in tiers. Snow lies on the top
// pixel or two of each column wherever nothing hangs over it, and the side facing the moon is lit.
// With `lights`, bulbs go into the boughs and a star on top.
function pine(ctx, { cx, foot, height, colours, litSide, lights = null }) {
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  const trunk = Math.max(1, Math.round(height * 0.12));
  const crown = height - trunk;
  const top = foot - height + 1;
  const tiers = crown < 9 ? 2 : crown < 18 ? 3 : 4;
  const half = Math.max(1.5, crown * 0.34);
  const firstRow = new Map();
  const boughs = [];
  fill(colours.trunk, cx, foot - trunk + 1, 1, trunk + 1);
  for (let y = top; y <= foot - trunk; y += 1) {
    const k = (y - top + 1) / crown;
    const inTier = (k * tiers) % 1 || 1;
    const hw = Math.round(half * k * (0.5 + 0.5 * inTier));
    for (let x = cx - hw; x <= cx + hw; x += 1) {
      if (!firstRow.has(x)) firstRow.set(x, y);
      const u = ((x - cx) / Math.max(1, hw)) * litSide;
      const depth = y - firstRow.get(x);
      let colour = u > 0.3 ? colours.light : u < -0.45 ? colours.dark : colours.body;
      if (depth === 0 || (depth === 1 && hw > 2 && grain(x, y) > 0.45)) colour = colours.snow;
      else boughs.push([x, y]);
      fill(colour, x, y);
    }
  }
  if (!lights) return;
  boughs.filter(([x, y]) => y > top + 2 && (x * 3 + y * 5) % 11 === 0).forEach(([x, y]) => {
    const c = (lights.length + x) % LIGHT_COLOURS.length;
    fill(LIGHT_COLOURS[c].off, x, y);
    lights.push({ x, y, c });
  });
  fill('#ffd34e', cx, top - 1);
}

// The far shore: two rows of snowy pines, the back one smaller and bluer with distance.
function forest(ctx, { w, waterY, room, moonSide }) {
  const rows = [
    { foot: waterY - BANK_ROWS - 1, min: 6, spread: 7, gap: [3, 3], colours: PINES.far, seed: 61 },
    { foot: waterY - BANK_ROWS + 2, min: 8, spread: 9, gap: [5, 6], colours: PINES.near, seed: 67 },
  ];
  for (const row of rows) {
    for (let cx = 1 + Math.floor(grain(row.seed, 1) * 4), i = 0; cx < w; i += 1) {
      let height = Math.round(row.min + grain(i, row.seed) * row.spread);
      const hw = Math.ceil(height * 0.32);
      for (let c = Math.max(0, cx - hw); c <= Math.min(w - 1, cx + hw); c += 1) {
        height = Math.min(height, room[c] - (waterY - row.foot));
      }
      if (height >= 5) pine(ctx, { cx, foot: row.foot, height, colours: row.colours, litSide: moonSide });
      cx += row.gap[0] + Math.floor(grain(i, row.seed + 1) * row.gap[1]);
    }
  }
}

// The snowbank along the far shore, in front of the forest and behind the ice. It's in the
// forest's shadow, a shade dimmer than the ice, so the hole in the ice shows.
function bank(ctx, { w, waterY, h }) {
  for (let c = 0; c < w; c += 1) {
    const top = waterY - BANK_ROWS + Math.round(Math.sin(c * 0.09) * 0.8 + Math.sin(c * 0.021 + 1.7) * 1.3);
    ctx.fillStyle = XMAS.bankTop;
    ctx.fillRect(c, top, 1, 1);
    ctx.fillStyle = XMAS.bank;
    ctx.fillRect(c, top + 1, 1, 2);
    ctx.fillStyle = XMAS.bankShade;
    ctx.fillRect(c, top + 3, 1, h - top - 3);
    if (grain(c, 13) > 0.9) {
      ctx.fillStyle = XMAS.snowShade;
      ctx.fillRect(c, top + 1 + Math.floor(grain(c, 14) * 3), 1, 1);
    }
  }
}

// Snow heaped against the foot of something standing from column `l` to `r`.
function drift(ctx, l, r, foot) {
  for (let x = l; x <= r; x += 1) {
    const edge = Math.min(x - l, r - x);
    const tall = Math.min(3, 1 + Math.floor(edge / 2)) - (grain(x, foot) > 0.7 ? 1 : 0);
    if (tall <= 0) continue;
    ctx.fillStyle = XMAS.snow;
    ctx.fillRect(x, foot - tall + 1, 1, tall + 1);
    ctx.fillStyle = XMAS.snowTop;
    ctx.fillRect(x, foot - tall + 1, 1, 1);
  }
}

const ORNAMENTS = [['#d0283a', '#ff8a8a'], ['#f2c14e', '#fff1b0'], ['#3d7be0', '#a8cbff'], ['#d9e4ec', '#ffffff']];
const PRESENT_COLOURS = [
  ['#c8202e', '#8e1420', '#ffd34e'],
  ['#2f8a4f', '#1d5a34', '#fff8f0'],
  ['#3d6fd0', '#26478e', '#ffd34e'],
  ['#f2c14e', '#b8862a', '#c8202e'],
  ['#f4f0e8', '#c9c2b4', '#2f8a4f'],
];

// A decorated tree `height` rows tall from its star to its lowest boughs, which reach `half`
// columns each side of `cx`, with snow on its boughs and presents at its foot. Its lights are
// added to `lights`; returns where the star is.
function christmasTree(ctx, { cx, foot, height, half, lights, litFrom }) {
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  const top = foot - height;
  const foliageTop = top + 4;
  const span = foot - foliageTop;
  const tiers = height < 34 ? 3 : 4;
  const tierH = Math.round(span * (tiers === 3 ? 0.5 : 0.4));
  const leaf = new Set();
  const key = (x, y) => `${x},${y}`;
  fill('#4a2c18', cx - 2, foot - 3, 5, 6);
  fill('#6a4024', cx - 2, foot - 3, 2, 6);
  // Bottom tier first, so each one above hangs over the one below and shades it.
  for (let i = tiers - 1; i >= 0; i -= 1) {
    const t0 = Math.round(foliageTop + (i * (span - tierH)) / (tiers - 1));
    const t1 = i === tiers - 1 ? foot : t0 + tierH;
    const hw = half * (0.4 + (0.6 * i) / (tiers - 1));
    for (let y = t0; y <= t1; y += 1) {
      const k = (y - t0 + 1) / (t1 - t0 + 1);
      const wy = Math.round(hw * (i === 0 ? k : 0.18 + 0.82 * k));
      for (let x = cx - wy; x <= cx + wy; x += 1) {
        if (y === t1 && (x + y) % 2 && Math.abs(x - cx) > 1) continue;
        const u = ((x - cx) / Math.max(1, wy)) * litFrom;
        const g = grain(x, y);
        let colour = XMAS.pine;
        if (u > 0.5 || g < 0.1) colour = XMAS.pineLight;
        if (u < -0.55) colour = XMAS.pineDark;
        if (g > 0.95 || (y === t1 && u > -0.4)) colour = XMAS.pineTip;
        fill(colour, x, y);
        leaf.add(key(x, y));
      }
    }
    if (i < tiers - 1) {
      for (let x = cx - Math.round(hw); x <= cx + Math.round(hw); x += 1) {
        if (leaf.has(key(x, t1 + 1)) && (x + t1) % 2 === 0) fill(XMAS.pineDark, x, t1 + 1);
      }
    }
  }
  // Snow on the top of each column of boughs, where nothing above shelters it.
  for (let x = cx - half - 1; x <= cx + half + 1; x += 1) {
    let y = foliageTop - 1;
    while (y <= foot && !leaf.has(key(x, y))) y += 1;
    if (y > foot) continue;
    fill(grain(x, y) > 0.8 ? XMAS.sparkle : XMAS.snow, x, y);
    leaf.delete(key(x, y));
    if (leaf.has(key(x, y + 1)) && grain(x, y + 1) > 0.5) {
      fill(XMAS.snowShade, x, y + 1);
      leaf.delete(key(x, y + 1));
    }
  }
  // Gold bead garlands, swagged across the boughs.
  [0.3, 0.55, 0.8].forEach((at, s) => {
    const slope = s % 2 ? 0.28 : -0.28;
    for (let x = cx - half; x <= cx + half; x += 1) {
      const y = Math.round(foliageTop + at * span + (x - cx) * slope);
      if (leaf.has(key(x, y)) && x % 2 === 0) fill(x % 4 ? XMAS.gold : XMAS.goldLight, x, y);
    }
  });
  // Baubles, then lights in the boughs between them.
  const taken = new Set();
  let n = 0;
  for (let y = foliageTop + 5; y < foot - 2; y += 5) {
    for (let x = cx - half + ((y / 5) % 2 ? 2 : 5); x < cx + half; x += 7) {
      const bx = x + Math.floor(grain(x, y) * 3) - 1;
      const cells = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([dx, dy]) => key(bx + dx, y + dy));
      if (!cells.every((cell) => leaf.has(cell))) continue;
      const [colour, shine] = ORNAMENTS[n % ORNAMENTS.length];
      fill(colour, bx, y, 2, 2);
      fill(shine, bx, y);
      cells.forEach((cell) => taken.add(cell));
      n += 1;
    }
  }
  for (let y = foliageTop + 3; y < foot - 1; y += 4) {
    for (let x = cx - half + (y % 2 ? 1 : 3); x <= cx + half; x += 5) {
      const lx = x + (grain(x, y + 7) > 0.5 ? 1 : 0);
      if (!leaf.has(key(lx, y)) || taken.has(key(lx, y))) continue;
      const c = (lights.length * 3 + lx) % LIGHT_COLOURS.length;
      fill(LIGHT_COLOURS[c].off, lx, y);
      lights.push({ x: lx, y, c });
    }
  }
  stamp(ctx, ['..Y..', '.YYY.', 'YYWYY', '.YYY.', '.Y.Y.'], { Y: '#ffd34e', W: '#fff8e0' }, cx - 2, top);
  // Presents under the tree, half sunk in the snow.
  const bw = Math.max(6, Math.min(11, Math.round(half * 0.5)));
  const gifts = [
    { x: cx - half + 1, w: bw, h: Math.round(bw * 0.8), c: 0 },
    { x: cx + half - bw, w: bw + 1, h: Math.round(bw * 0.7), c: 2 },
    { x: cx - Math.round(bw * 0.4), w: bw - 2, h: Math.round(bw * 0.6), c: 3 },
  ];
  gifts.forEach(({ x, w: gw, h: gh, c }) => {
    const [body, shade, ribbon] = PRESENT_COLOURS[c];
    const y = foot + 2 - gh;
    fill(body, x, y, gw, gh);
    fill(shade, x + gw - 1, y, 1, gh);
    const rx = x + Math.floor(gw / 2);
    fill(ribbon, rx, y, 1, gh);
    fill(ribbon, x, y + Math.floor(gh * 0.4), gw, 1);
    for (const [dx, dy] of [[-2, -2], [-1, -1], [0, -1], [1, -1], [2, -2]]) fill(ribbon, rx + dx, y + dy);
    fill(XMAS.snow, x, y, Math.ceil(gw / 3), 1);
  });
  drift(ctx, cx - half - 2, cx + half + 2, foot + 1);
  return { x: cx, y: top + 2 };
}

// A log cabin `cw` columns wide. Overhanging snowy roof, icicles and a string of bulbs on the
// eave, both windows lit, a wreath on the door and a stone chimney (world.js adds the smoke).
const cabinSize = (cw) => ({ wall: Math.round(cw * 0.38), roof: Math.round(cw * 0.3), over: 3 });
function cabin(ctx, { x0, cw, foot, lights, glows }) {
  const fill = (color, x, y, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const { wall, roof, over } = cabinSize(cw);
  const x1 = x0 + cw - 1;
  const wallTop = foot - wall + 1;
  const ridge = wallTop - roof;
  // The chimney stands behind the ridge.
  const chX = x0 + Math.round(cw * 0.68);
  fill(XMAS.stone, chX, ridge - 5, 4, roof + 5);
  fill(XMAS.stoneDark, chX + 3, ridge - 5, 1, roof + 5);
  for (let y = ridge - 4; y < ridge + 1; y += 2) fill(XMAS.stoneDark, chX + (y % 4 ? 1 : 2), y);
  fill(XMAS.stoneDark, chX - 1, ridge - 6, 6, 1);
  fill(XMAS.snow, chX - 1, ridge - 7, 6, 1);
  // Log walls, two rows a log, with the round ends showing past both corners.
  for (let y = wallTop; y <= foot; y += 1) {
    const upper = (y - wallTop) % 2 === 0;
    fill(upper ? XMAS.log : XMAS.logShade, x0, y, cw, 1);
    fill(upper ? XMAS.logEnd : XMAS.logSeam, x0 - 1, y);
    fill(upper ? XMAS.logEnd : XMAS.logSeam, x1 + 1, y);
    if (upper) for (let x = x0 + 2; x < x1; x += 1) if (grain(x, y) > 0.93) fill(XMAS.logShade, x, y);
  }
  // The door with a wreath on it.
  const doorH = Math.min(wall - 2, 9);
  const doorX = x0 + Math.round(cw / 2) - 2;
  fill(XMAS.frame, doorX - 1, foot - doorH, 7, doorH + 1);
  fill('#5c3418', doorX, foot - doorH + 1, 5, doorH);
  fill('#4a2a14', doorX + 2, foot - doorH + 1, 1, doorH);
  fill(XMAS.gold, doorX + 3, foot - Math.floor(doorH / 2) + 1);
  stamp(ctx, ['.GgG.', 'G...R', 'g...g', 'R...G', '.GrG.'], { G: '#2f7a45', g: '#1d5233', R: '#ff5a52', r: XMAS.red }, doorX, foot - doorH + 2);
  // Two lit windows with snow on their sills.
  const winW = 6;
  const winH = Math.min(5, wall - 5);
  for (const wx of [x0 + 3, x1 - 2 - winW]) {
    const wy = wallTop + 2;
    fill(XMAS.frame, wx - 1, wy - 1, winW + 2, winH + 2);
    fill(XMAS.lit, wx, wy, winW, winH);
    fill(XMAS.litBright, wx, wy, 2, 2);
    fill(XMAS.muntin, wx + winW / 2, wy, 1, winH);
    fill(XMAS.muntin, wx, wy + Math.floor(winH / 2), winW, 1);
    fill(XMAS.snow, wx - 2, wy + winH + 1, winW + 4, 1);
    glows.push({ x: wx + winW / 2, y: wy + winH / 2, r: 12 });
  }
  // The roof, deep in snow, overhanging the walls.
  for (let r = 0; r < roof; r += 1) {
    const y = ridge + r;
    const inset = Math.round((roof - 1 - r) * 0.5);
    const l = x0 - over + inset;
    const rr = x1 + over - inset;
    for (let x = l; x <= rr; x += 1) {
      let colour = r === 0 ? XMAS.snowTop : r > roof - 4 ? XMAS.snowShade : XMAS.snow;
      if (x === l || x === rr) colour = XMAS.snowShade;
      if (r === roof - 1) colour = XMAS.logSeam;
      else if (grain(x, y) > 0.94) colour = XMAS.sparkle;
      fill(colour, x, y);
    }
    if (r === 0) for (let x = l + 1; x < rr; x += 1) if (grain(x, ridge - 1) > 0.55) fill(XMAS.snow, x, ridge - 1);
  }
  // Bulbs along the eave, with icicles between them.
  let n = 0;
  for (let x = x0 - over + 1; x <= x1 + over - 1; x += 1) {
    const at = (x - x0 + over) % 4;
    if (at === 1) {
      const c = n % LIGHT_COLOURS.length;
      n += 1;
      fill(LIGHT_COLOURS[c].off, x, wallTop);
      lights.push({ x, y: wallTop, c });
    } else if (at === 3 && grain(x, wallTop) > 0.25) {
      fill(XMAS.icicle, x, wallTop, 1, 1 + Math.floor(grain(x, wallTop + 1) * 3));
    }
  }
  drift(ctx, x0 - 3, x1 + 3, foot + 1);
  return { x: chX + 2, y: ridge - 8 };
}

// A snowman in a knitted hat and scarf, facing `face` with his carrot nose and a waving arm.
function snowman(ctx, { cx, foot, face, litSide }) {
  const fill = (color, x, y, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const ball = (cy, r) => {
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y += 1) {
      for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x += 1) {
        const dx = x - cx;
        const dy = y + 0.5 - cy;
        if (Math.hypot(dx, dy) > r) continue;
        const shade = (-dx * litSide + dy * 1.2) / r;
        fill(shade > 0.7 ? XMAS.snowDeep : shade > 0.15 ? XMAS.snowShade : XMAS.snow, x, y);
      }
    }
  };
  ball(foot - 3.9, 4.4);
  ball(foot - 10.6, 3.4);
  ball(foot - 15.9, 2.7);
  // Arms: one waving toward `face`, one hanging back.
  [[4, -11], [5, -12], [6, -13], [6, -14], [7, -14]].forEach(([dx, dy]) => fill(XMAS.stick, cx + dx * face, foot + dy));
  [[-4, -11], [-5, -11], [-6, -10], [-6, -12]].forEach(([dx, dy]) => fill(XMAS.stick, cx + dx * face, foot + dy));
  fill(XMAS.coal, cx - 1, foot - 17);
  fill(XMAS.coal, cx + 1, foot - 17);
  fill(XMAS.carrot, cx, foot - 16);
  fill(XMAS.carrot, cx + face, foot - 16);
  fill(XMAS.carrotTip, cx + 2 * face, foot - 16);
  fill(XMAS.coal, cx, foot - 11);
  fill(XMAS.coal, cx, foot - 9);
  fill(XMAS.coal, cx, foot - 5);
  // Scarf, its end blowing back.
  fill(XMAS.red, cx - 2, foot - 14, 5, 1);
  fill(XMAS.redDark, cx - 2 * face, foot - 13, 1, 3);
  fill(XMAS.cream, cx - 2 * face, foot - 12);
  // Knitted hat with a bobble.
  fill(XMAS.cream, cx - 2, foot - 19, 5, 1);
  fill(XMAS.red, cx - 2, foot - 20, 5, 1);
  fill(XMAS.red, cx - 1, foot - 21, 3, 1);
  fill(XMAS.cream, cx - face, foot - 22);
  drift(ctx, cx - 6, cx + 6, foot + 1);
}

// A striped marker pole beside the hole, with a lantern hanging from its crook over the water.
function markerPole(ctx, { x, foot, hook, glows }) {
  const fill = (color, px, py) => {
    ctx.fillStyle = color;
    ctx.fillRect(px, py, 1, 1);
  };
  const top = foot - 14;
  const stripe = (i) => (Math.floor(i / 2) % 2 ? XMAS.cream : XMAS.red);
  for (let y = top + 1; y <= foot; y += 1) fill(stripe(y - top), x, y);
  [[0, 0], [1, -1], [2, -1], [3, 0]].forEach(([dx, dy], i) => fill(stripe(i + 1), x + dx * hook, top + dy));
  const lx = x + 3 * hook;
  fill('#2a1a10', lx, top + 1);
  stamp(ctx, ['kkk', 'kLk', 'kWk', 'kkk'], { k: '#2a1a10', L: '#ffd36a', W: '#fff0b8' }, lx - 1, top + 2);
  glows.push({ x: lx, y: top + 4, r: 9 });
  drift(ctx, x - 2, x + 2, foot + 1);
}

// The ice, painted onto the lake's own canvas: snow on top, its clear edge, the part under the
// water, and the shadow it throws on the water below. `hole` is the open water around the boat.
function iceSheet(ctx, { w, waterY, hole }) {
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  // Where the broken edge of the ice is on each row.
  const edge = (y, side) => (side < 0
    ? hole.c0 + Math.floor(grain(hole.c0, y) * 3) - 1
    : hole.c1 - Math.floor(grain(hole.c1, y) * 3) + 1);
  const isIce = (x, y) => x < edge(y, -1) || x > edge(y, 1);
  // The shadow first, under everything: deepest under the ice, softening at the hole's edges.
  const cover = Array.from({ length: w }, (_, x) => {
    const d = x < hole.c0 ? 0 : x > hole.c1 ? 0 : Math.min(x - hole.c0, hole.c1 - x);
    return Math.max(0, 1 - d / 9);
  });
  for (let y = waterY + 1; y < waterY + ICE_BELOW; y += 1) {
    const fade = (1 - (y - waterY - 1) / (ICE_BELOW - 1)) ** 2;
    for (let x = 0; x < w;) {
      const a = Math.round(0.34 * fade * cover[x] * 50) / 50;
      let end = x + 1;
      while (end < w && Math.round(0.34 * fade * cover[end] * 50) / 50 === a) end += 1;
      if (a > 0) fill(`rgba(4,14,36,${a})`, x, y, end - x, 1);
      x = end;
    }
  }
  for (let x = 0; x < w; x += 1) {
    const thick = 4 + Math.floor(grain(x, 7) * 3);
    const nearEdge = Math.min(Math.abs(x - edge(waterY, -1)), Math.abs(x - edge(waterY, 1))) < 3;
    if (isIce(x, waterY - 4) && !nearEdge && grain(x, 3) > 0.55) fill(XMAS.snow, x, waterY - 4);
    if (isIce(x, waterY - 3)) fill(nearEdge ? '#e2f3fb' : grain(x, 5) > 0.92 ? XMAS.sparkle : XMAS.snow, x, waterY - 3);
    if (isIce(x, waterY - 2)) fill(nearEdge ? '#cdeaf6' : XMAS.snowShade, x, waterY - 2);
    if (isIce(x, waterY - 1)) fill('#cdeaf6', x, waterY - 1);
    if (isIce(x, waterY)) fill('#9fd0e6', x, waterY);
    for (let y = waterY + 1; y <= waterY + thick; y += 1) {
      if (!isIce(x, y)) continue;
      let colour = 'rgba(150,206,232,.5)';
      if (y === waterY + thick) colour = 'rgba(214,244,255,.6)';
      else if (grain(x, y) > 0.95) colour = 'rgba(236,250,255,.85)';
      fill(colour, x, y);
    }
  }
  // The broken edge catches the light: a bright line down the face of the ice on each side.
  for (let y = waterY - 1; y <= waterY + 5; y += 1) {
    const under = y > waterY;
    fill(under ? 'rgba(226,250,255,.7)' : '#eefaff', edge(y, -1) - 1, y);
    fill(under ? 'rgba(226,250,255,.7)' : '#eefaff', edge(y, 1) + 1, y);
  }
}

// Decides where everything on the shore and the ice goes. The tree goes on the side away from the
// boat, as tall as it can stand under the title text; the cabin beside it; a pair of small lit
// pines by the cabin; a snowman on the ice by the hole; and the moon somewhere clear in the sky.
function planLake({ w, waterY, boatAt, boatOnRight, text, hole }) {
  const ground = waterY - BANK_ROWS + 2;
  const taken = [[Math.round(boatAt - BOAT.w / 2) - 1, Math.round(boatAt + BOAT.w / 2) + 1]];
  const cols = Array.from({ length: w }, (_, c) => c);
  // The first place nearest `ideal` that's `width` wide, clear of everything already placed, and
  // with `height` rows under the title text.
  const spot = ({ width, height, ideal, foot = ground, within = [1, w - 2], others = taken }) => {
    for (const cx of [...cols].sort((a, b) => Math.abs(a - ideal) - Math.abs(b - ideal))) {
      const x0 = cx - Math.floor(width / 2);
      const x1 = x0 + width - 1;
      if (x0 < within[0] || x1 > within[1]) continue;
      if (others.some(([l, r]) => x1 >= l && x0 <= r)) continue;
      if (reach(text, x0 - 1, x1 + 1) + 3 > foot - height) continue;
      return { cx, x0, x1 };
    }
    return null;
  };
  const side = boatOnRight ? -1 : 1;
  let tree = null;
  const treeSide = side < 0 ? [1, Math.floor(boatAt) - 1] : [Math.ceil(boatAt) + 1, w - 2];
  for (let height = Math.min(68, ground - 12); height >= 20 && !tree; height -= 2) {
    const half = Math.round(height * 0.36);
    const at = spot({ width: half * 2 + 5, height: height + 2, ideal: side < 0 ? w * 0.1 : w * 0.9, within: treeSide });
    if (at) tree = { cx: at.cx, foot: ground, height, half };
  }
  if (tree) taken.push([tree.cx - tree.half - 2, tree.cx + tree.half + 2]);
  let house = null;
  for (let cw = 40; cw >= 28 && !house; cw -= 2) {
    const { wall, roof, over } = cabinSize(cw);
    const toward = tree ? Math.sign(w / 2 - tree.cx) || 1 : side;
    const ideal = tree ? tree.cx + toward * (tree.half + cw / 2 + 8) : w / 2 + side * w * 0.3;
    const at = spot({ width: cw + 2 * over + 2, height: wall + roof + 9, ideal });
    if (at) house = { x0: at.x0 + over + 1, cw, foot: ground, span: [at.x0, at.x1], top: ground - wall - roof - 8 };
  }
  if (house) taken.push(house.span);
  const pines = [];
  const anchors = house
    ? [house.span[0] - 6, house.span[1] + 6]
    : tree ? [tree.cx - tree.half - 8, tree.cx + tree.half + 8] : [];
  for (const ideal of anchors) {
    for (let height = 24; height >= 12; height -= 2) {
      const hw = Math.round((height - 2) * 0.34);
      const at = spot({ width: hw * 2 + 3, height: height + 2, ideal });
      if (at && Math.abs(at.cx - ideal) < 12) {
        pines.push({ cx: at.cx, height });
        taken.push([at.x0, at.x1]);
        break;
      }
    }
  }
  // On the ice: the snowman by the hole, on whichever side has more ice to stand on.
  const iceFoot = waterY - 3;
  const ice = [[1, hole.c0 - 3], [hole.c1 + 3, w - 2]];
  const roomy = hole.c0 > w - hole.c1 ? 0 : 1;
  let snowmanAt = null;
  for (const i of [roomy, 1 - roomy]) {
    const [a, b] = ice[i];
    if (b - a < 16) continue;
    const at = spot({ width: 17, height: 25, foot: iceFoot, ideal: i === 0 ? b - 14 : a + 14, within: [a, b] });
    if (at) {
      snowmanAt = { cx: at.cx, foot: iceFoot, face: i === 0 ? 1 : -1 };
      break;
    }
  }
  const poles = [];
  if (hole.c0 >= 4 && reach(text, hole.c0 - 4, hole.c0) + 3 <= iceFoot - 16) poles.push({ x: hole.c0 - 2, hook: 1 });
  if (hole.c1 <= w - 5 && reach(text, hole.c1, hole.c1 + 4) + 3 <= iceFoot - 16) poles.push({ x: hole.c1 + 2, hook: -1 });
  const keepOut = [{ c0: Math.round(boatAt) - 30, c1: Math.round(boatAt) + 30, top: waterY - 66, row: waterY }];
  if (tree) keepOut.push({ c0: tree.cx - tree.half, c1: tree.cx + tree.half, top: tree.foot - tree.height - 2, row: waterY });
  if (house) keepOut.push({ c0: house.span[0], c1: house.span[1], top: house.top - 6, row: waterY });
  const moonAt = placeMoon({ w, waterY, boxes: [...text, ...keepOut], side: boatOnRight ? 1 : -1 });
  return { ground, tree, house, pines, snowman: snowmanAt, poles, moon: moonAt, iceFoot };
}

// The clear patch of sky nearest the top corner on the boat's side, for the biggest moon that fits.
function placeMoon({ w, waterY, boxes, side }) {
  const ideal = { x: side > 0 ? w * 0.85 : w * 0.15, y: waterY * 0.26 };
  for (let r = 11; r >= 7; r -= 2) {
    let best = null;
    for (let y = r + 5; y <= waterY - 34 - r; y += 2) {
      for (let x = r + 5; x <= w - r - 6; x += 2) {
        const c0 = x - r - 3;
        const c1 = x + r + 3;
        const t0 = y - r - 3;
        const t1 = y + r + 3;
        if (boxes.some((b) => b.c1 >= c0 && b.c0 <= c1 && b.row >= t0 && (b.top ?? -Infinity) <= t1)) continue;
        const d = Math.hypot(x - ideal.x, (y - ideal.y) * 1.5);
        if (!best || d < best.d) best = { x, y, r, d };
      }
    }
    if (best) return { x: best.x, y: best.y, r: best.r };
  }
  return null;
}

// Paints the lake for this screen: `shore` covers the sky down to just under the water (the sky
// itself is left clear, for world.js), and `ice` is painted from `iceTop` down.
export function christmasLake({ w, waterY, boatAt, boatOnRight, text, hole }) {
  const plan = planLake({ w, waterY, boatAt, boatOnRight, text, hole });
  const moonSide = plan.moon ? Math.sign(plan.moon.x - w / 2) || 1 : boatOnRight ? 1 : -1;
  const h = waterY + 4;
  const shore = newCanvas(w, h);
  const ctx = shore.getContext('2d');
  const room = headroom(text, w, waterY);
  const lights = [];
  const glows = [];
  const above = (base) => room.map((r) => r - (waterY - base));
  const peaksBase = waterY - BANK_ROWS + 1;
  mountains(ctx, { w, base: peaksBase, maxH: Math.min(48, Math.round(waterY * 0.3)), room: above(peaksBase), moonSide, seed: 51, colours: FAR_PEAKS, snowLine: 0.58 });
  mountains(ctx, { w, base: peaksBase, maxH: Math.min(28, Math.round(waterY * 0.18)), room: above(peaksBase), moonSide, seed: 77, colours: NEAR_HILLS, snowLine: 0.25 });
  forest(ctx, { w, waterY, room, moonSide });
  bank(ctx, { w, waterY, h });
  const star = plan.tree ? christmasTree(ctx, { ...plan.tree, lights, litFrom: moonSide }) : null;
  plan.pines.forEach(({ cx, height }) => {
    pine(ctx, { cx, foot: plan.ground, height, colours: PINES.lit, litSide: moonSide, lights });
    drift(ctx, cx - Math.round(height * 0.3), cx + Math.round(height * 0.3), plan.ground + 1);
  });
  const chimney = plan.house ? cabin(ctx, { ...plan.house, lights, glows }) : null;

  const iceTop = waterY - ICE_ABOVE;
  const ice = newCanvas(w, ICE_ABOVE + ICE_BELOW);
  const ictx = ice.getContext('2d');
  ictx.translate(0, -iceTop);
  iceSheet(ictx, { w, waterY, hole });
  if (plan.snowman) snowman(ictx, { ...plan.snowman, litSide: moonSide });
  plan.poles.forEach((pole) => markerPole(ictx, { ...pole, foot: plan.iceFoot, glows }));
  return { shore, ice, iceTop, lights, star, glows, chimney, moon: plan.moon };
}

// Two presents on the bow and a little lit tree on the stern, painted onto the boat's front layer.
export function dressBoatForChristmas({ front }) {
  const ctx = front.getContext('2d');
  stamp(ctx, [
    '..Y...Y..',
    '...YYY...',
    'RRRRYRRRd',
    'RRRRYRRRd',
    'YYYYYYYYY',
    'RRRRYRRRd',
    'RRRRYRRRd',
  ], { R: '#c8202e', d: '#8e1420', Y: '#ffd34e' }, 12, 42);
  stamp(ctx, [
    '.W.W..',
    '..W...',
    'GGWGGg',
    'WWWWWW',
    'GGWGGg',
    'GGWGGg',
  ], { G: '#2f9a55', g: '#1d6a38', W: '#fff8f0' }, 22, 43);
  stamp(ctx, [
    '.....Y.....',
    '....YYY....',
    '.....G.....',
    '....GGg....',
    '...GRGGg...',
    '....GGg....',
    '...GGGBg...',
    '..GGYGGGg..',
    '...GGGGg...',
    '..GGGGRGg..',
    '.GBGGGGGYg.',
    'GGGGGGGGGgg',
    '.....T.....',
    '....PPP....',
  ], { Y: '#ffd34e', G: '#2f7a45', g: '#1d5233', R: '#ff5a52', B: '#6cb4ff', T: '#5a3a1a', P: '#c8202e' }, BOAT.w - 25, 35);
}

// Lost decorations that bob in the hole in the ice and sink through the shallows, the way
// Thanksgiving's leaves do: baubles, candy canes, stars and gingerbread men.
export function trinkets() {
  const bauble = (B, b) => paint(['..g..', '.ggg.', '.BBB.', 'BWBBB', 'BBBBb', '.Bbb.'], { g: '#d8a843', B, b, W: '#ffffff' });
  return [
    bauble('#d0283a', '#8e1420'),
    bauble('#3d7be0', '#26478e'),
    bauble('#f2c14e', '#b8862a'),
    bauble('#2f9a55', '#1d6a38'),
    paint(['.RW.', 'W..R', 'R..W', '...R', '...W', '...R', '...W', '...R'], { R: '#d8283a', W: '#fff8f0' }),
    paint(['..Y..', '.YYY.', 'YYWYY', '.YYY.', '.Y.Y.'], { Y: '#ffd34e', W: '#fff8e0' }),
    paint(['..ccc..', '..ece..', 'ccccccc', '.cWcWc.', '..ccc..', '.cc.cc.', '.c...c.'], { c: '#c07a3a', e: '#2a1408', W: '#fff8f0' }),
  ];
}
