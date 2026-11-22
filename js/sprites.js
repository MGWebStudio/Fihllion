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

// Christmas Eve in the bowl's living room, lit by its own lights: dark green wallpaper, a pine
// garland of bulbs along the ceiling, a decorated tree, a long mantel over a fireplace hung with
// stockings, and a window onto a snowy night. The bulbs, the fire, the star and the snow outside
// move live (world.js); everything else is painted once per screen size. The room is darker than
// Thanksgiving's, so the title text turns light (style.css, [data-theme="christmas"]).
const XMAS = {
  wallTop: [16, 40, 30], wallLow: [34, 76, 54],
  trim: '#e9dcc0', trimShade: '#b5a37c',
  wood: '#4e2c18', woodLight: '#7c4c2a', woodDark: '#2a160c', woodEdge: '#a0703f',
  curtain: '#9e1d2b', curtainLight: '#c4313f', curtainDark: '#621019',
  brass: '#d8a843', brassDark: '#8a6420',
  pine: '#1d5233', pineDark: '#113420', pineLight: '#2f7346', pineTip: '#56a06a',
  bricks: ['#7c3427', '#8c3e2d', '#6a2b20', '#82392a'], mortar: '#3a1a14',
  stone: '#a8977c', stoneLight: '#c4b496', stoneDark: '#7e705c',
  red: '#d0283a', redDark: '#8e1420', gold: '#f2c14e', goldLight: '#ffe08a',
};
export const XMAS_WALL = { top: XMAS.wallTop, low: XMAS.wallLow };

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

const XMAS_GARLAND_ROWS = 20; // the ceiling garland and its bulbs hang this far down
const SHELF_ROWS = 4;

// The view out of the window: a snowy night with a moon, pines on the hills and a cabin with its
// lights on, painted at the size of the glass. Snow falls across it live.
export function snowyView(w, h) {
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  for (let y = 0; y < h; y += 2) fill(rgbText(blend([10, 18, 46], [48, 64, 112], Math.min(1, y / (h * 0.72)))), 0, y, w, 2);
  for (let i = 0; i < Math.round((w * h) / 60); i += 1) {
    fill(i % 3 ? 'rgba(220,232,255,.5)' : '#f2f6ff', Math.floor(grain(i, 1) * w), Math.floor(grain(i, 2) * h * 0.55));
  }
  const mx = w * 0.72;
  const my = h * 0.2;
  const mr = Math.max(3, Math.min(5, Math.round(w / 9)));
  for (let y = 0; y < h * 0.5; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (inCircle(x, y, mx, my, mr)) fill('#f3edd2', x, y);
      else if (inCircle(x, y, mx, my, mr + 2)) fill('rgba(244,236,200,.16)', x, y);
    }
  }
  fill('#d8cfae', Math.round(mx), Math.round(my), 1, 1);
  fill('#d8cfae', Math.round(mx - 2), Math.round(my + 1), 1, 1);
  // Far hills in blue shadow, with snowy pines along them.
  const hill = (x) => Math.round(h * 0.6 + Math.sin(x * 0.15) * 1.5 + Math.sin(x * 0.05 + 2) * 2.5);
  for (let x = 0; x < w; x += 1) {
    fill('#8fa3c4', x, hill(x), 1, h - hill(x));
    fill('#b8c8e0', x, hill(x), 1, 1);
  }
  for (let i = 0, cx = 2; cx < w + 2; i += 1, cx += 5 + ((i * 7) % 4)) {
    const th = 5 + ((i * 3) % 4);
    const foot = hill(cx) + 2;
    for (let r = 0; r < th; r += 1) {
      const half = Math.floor(r / 2);
      fill('#1e3550', cx - half, foot - th + r, half * 2 + 1, 1);
      if (r === 0 || (r % 2 === 0 && r < th - 1)) fill('#e8f0fa', cx - half, foot - th + r, 1, 1);
    }
  }
  // Near snow, and a cabin with its windows lit.
  const near = (x) => Math.round(h * 0.82 + Math.sin(x * 0.11 + 1) * 1.4);
  if (w >= 28) {
    const cx = Math.round(w * 0.24);
    const ground = near(cx);
    fill('#4a2c1c', cx - 4, ground - 5, 9, 5);
    fill('#ffcf6a', cx - 2, ground - 4, 2, 2);
    fill('#ffcf6a', cx + 2, ground - 4, 1, 2);
    fill('#e8f0fa', cx - 5, ground - 6, 11, 1);
    fill('#e8f0fa', cx - 4, ground - 7, 9, 1);
    fill('#d0dcec', cx - 3, ground - 8, 7, 1);
    fill('#5a3a2a', cx + 2, ground - 10, 2, 3);
    fill('rgba(255,207,106,.18)', cx - 4, ground, 9, 1);
  }
  for (let x = 0; x < w; x += 1) {
    fill('#e8eff8', x, near(x), 1, h - near(x));
    fill('#c4d2e6', x, near(x) + 2 + (x % 3 === 0 ? 1 : 0), 1, 1);
  }
  return canvas;
}

// Where the tree goes: as tall as it can stand (up to 72 rows) on the side of the room away from
// the boat, with its star below whatever text is above it.
function placeTree({ w, rimTop, text, boatAt, side }) {
  const foot = rimTop - 1;
  const boat = [boatAt - BOAT.w / 2 - 2, boatAt + BOAT.w / 2 + 2];
  const ideal = side < 0 ? w * 0.1 : w * 0.9;
  const centres = Array.from({ length: w }, (_, c) => c)
    .filter((c) => (side < 0 ? c < boatAt : c > boatAt))
    .sort((a, b) => Math.abs(a - ideal) - Math.abs(b - ideal));
  for (let height = Math.min(72, foot - XMAS_GARLAND_ROWS - 6); height >= 22; height -= 2) {
    const half = Math.round(height * 0.34);
    for (const cx of centres) {
      const x0 = cx - half - 1;
      const x1 = cx + half + 1;
      if (x0 < 2 || x1 > w - 3 || (x1 >= boat[0] && x0 <= boat[1])) continue;
      if (foot - height >= Math.max(XMAS_GARLAND_ROWS + 4, reach(text, x0 - 2, x1 + 2) + 3)) return { cx, foot, height, half };
    }
  }
  return null;
}

// Where the window goes: across the room from the tree, high on the wall, under the text and clear
// of the bowl. Its curtains reach 11 columns past each side.
function placeWindow({ w, waterY, top, text, boatAt, tree }) {
  const bowl = [boatAt - BOAT.bowl.r - 3, boatAt + BOAT.bowl.r + 3];
  const bowlTop = waterY - (BOAT.waterline - BOAT.bowl.y) - BOAT.bowl.r - 3;
  const ideal = tree && tree.cx > w / 2 ? w * 0.14 : w * 0.86;
  const treeSpan = tree && [tree.cx - tree.half - 2, tree.cx + tree.half + 2];
  const centres = Array.from({ length: w }, (_, c) => c).sort((a, b) => Math.abs(a - ideal) - Math.abs(b - ideal));
  for (const gap of [16, 8]) {
    for (let ww = Math.min(60, Math.max(34, Math.round(w * 0.15))); ww >= 30; ww -= 2) {
      for (const cx of centres) {
        const x = Math.round(cx - ww / 2);
        const x0 = x - 11;
        const x1 = x + ww + 11;
        if (x0 < 1 || x1 > w - 2 || (treeSpan && x1 >= treeSpan[0] && x0 <= treeSpan[1])) continue;
        let bottom = top - gap;
        if (x + ww >= bowl[0] && x <= bowl[1]) bottom = Math.min(bottom, bowlTop);
        const ceiling = Math.max(XMAS_GARLAND_ROWS + 4, reach(text, x0, x1) + 7);
        const wh = Math.min(Math.round(ww * 1.25), bottom - ceiling);
        if (wh >= 30) return { x, y: bottom - wh, w: ww, h: wh };
      }
    }
  }
  return null;
}

// Decides where everything goes. The mantel rises as high as it can (30 rows above the water)
// while its widest gap still fits the gingerbread house and its candles under whatever is above.
function planChristmas({ w, waterY, boatAt, boatOnRight, text }) {
  const rimTop = waterY - 12;
  const tree = placeTree({ w, rimTop, text, boatAt, side: boatOnRight ? -1 : 1 });
  const house = MANTEL.house;
  const centreRow = house.width + 2 * redCandle().width + 2 * DISH_GAP;
  const textBottom = reach(text, 0, w);
  let plan = null;
  for (let rise = Math.max(15, Math.min(30, waterY - textBottom - 3)); rise >= 15; rise -= 1) {
    const top = waterY - rise;
    const base = top + 1;
    const win = placeWindow({ w, waterY, top, text, boatAt, tree });
    const half = rise < 24 ? BOAT.w / 2 + 2 : BOAT.bowl.r + 2;
    const boatSpan = [Math.round(boatAt - half), Math.round(boatAt + half)];
    const treeSpan = tree ? [tree.cx - tree.half - 1, tree.cx + tree.half + 1] : [-9, -9];
    const above = [...text];
    if (win) above.push({ c0: win.x - 11, c1: win.x + win.w + 11, row: win.y + win.h + 3 });
    const caps = Array.from({ length: w }, (_, c) => (
      c < 1 || c > w - 2 || (c >= boatSpan[0] && c <= boatSpan[1]) || (c >= treeSpan[0] && c <= treeSpan[1]) ? null : base - reach(above, c, c)));
    let main = findRun(caps, w, redCandle().height + FLAME_ROWS, centreRow);
    if (main) main.candles = true;
    else if (rise === 15) main = findRun(caps, w, house.height, house.width);
    if (main) main.maxH = Math.min(...caps.slice(main.l, main.r + 1));
    const segments = [];
    caps.forEach((maxH, c) => {
      if (maxH === null || (main && c >= main.l && c <= main.r)) return;
      const last = segments[segments.length - 1];
      if (last && last.r === c - 1 && last.maxH === maxH) last.r = c;
      else segments.push({ l: c, r: c, maxH });
    });
    plan = { rimTop, top, base, win, tree, boatSpan, treeSpan, segments, main };
    if (main) break;
  }
  return plan;
}

// A red taper with a sprig of holly, in a brass holder. Its flame is drawn live.
const redCandle = () => Object.assign(paint([
  '.k..',
  ...Array(8).fill('.Rr.'),
  'GgRG',
  '.BB.',
  'bBBb',
  'BBBB',
], { k: '#3a2a1a', R: '#c8202e', r: '#8e1420', G: '#2f7a45', g: '#1d5233', B: '#d0a040', b: '#8a6420' }), { isCandle: true });

const PRESENT_COLOURS = [
  ['#c8202e', '#8e1420', '#ffd34e'],
  ['#2f8a4f', '#1d5a34', '#fff8f0'],
  ['#3d6fd0', '#26478e', '#ffd34e'],
  ['#f2c14e', '#b8862a', '#c8202e'],
  ['#f4f0e8', '#c9c2b4', '#2f8a4f'],
];
const smallPresent = ([C, c, r]) => paint([
  '.r...r.',
  '..rrr..',
  'CCCrCCc',
  'CCCrCCc',
  'rrrrrrr',
  'CCCrCCc',
  'CCCrCCc',
], { C, c, r });

// What stands on the mantel. The gingerbread house goes in the middle, between two candles.
const MANTEL = {
  house: paint([
    '.........W.........',
    '........WrW........',
    '.......WrprW.......',
    '......WrrrrrW......',
    '.....WrgrrrprW.....',
    '....WrrrrrrrrrW....',
    '...WrprrrgrrrprW...',
    '..WWWWWWWWWWWWWWW..',
    '...dDDDDDDDDDDDd...',
    '...dDYYDDDDDYYDd...',
    '...dDYYDWWWDYYDd...',
    '...dDDDDoooDDDDd...',
    '...dDpDDoooDDgDd...',
    '...dDDDDooYDDDDd...',
    '..WWWWWWWWWWWWWWW..',
  ], { W: '#fff8f0', r: '#8a4a22', p: '#ff7aa8', g: '#4ac060', D: '#c07a3a', d: '#7a4420', Y: '#ffd46a', o: '#6a3418' }),
  poinsettia: paint([
    '....R.R....',
    '.R..RRR..R.',
    '.RRRrYrRRR.',
    '..RrYYYrR..',
    '.RRRrYrRRR.',
    'GG.RRRRR.GG',
    '.GGG.R.GGG.',
    '..PPPPPPP..',
    '..PpPPPpP..',
    '...PPPPP...',
  ], { R: '#d8283a', r: '#a01828', Y: '#f2d04a', G: '#2f7a45', P: '#d8a843', p: '#a87a28' }),
  snowGlobe: paint([
    '...ggg...',
    '.ggbbbgg.',
    '.gbbTbsg.',
    'gbsTTTbbg',
    'gbTTTTTsg',
    'gbsbtbbbg',
    '.gWWWWWg.',
    '.BBBBBBB.',
    'BkBBBBBkB',
    'BBBBBBBBB',
  ], { g: '#bfe3ef', b: '#4f86a8', s: '#ffffff', T: '#2f7a45', t: '#5a3a1a', W: '#f4f8ff', B: '#8a5530', k: '#5a3418' }),
  nutcracker: paint([
    '..KKK..',
    '..KKK..',
    '..KKK..',
    '.yYYYy.',
    '..fff..',
    '..efe..',
    '..WWW..',
    '.RRRRR.',
    'yRRyRRy',
    '.RRyRR.',
    '.RRyRR.',
    '.KKKKK.',
    '.BB.BB.',
    '.BB.BB.',
    '.BB.BB.',
    '.KK.KK.',
    'ggggggg',
  ], { K: '#1a1418', y: '#d8a843', Y: '#ffd86a', f: '#f0c8a0', e: '#1a1418', W: '#f4f0e8', R: '#c8202e', B: '#2a4a9a', g: '#d8a843' }),
  cookies: paint([
    '.........ggg',
    '.........WWg',
    '.........WWg',
    '..cCc....WWg',
    '.cCdCc...WWg',
    'cCcCcCc..WWg',
    'PPPPPPPP.ggg',
    '.pppppp.....',
  ], { g: '#cfe7ea', W: '#fbfbf6', C: '#c8863a', c: '#a86a2a', d: '#4a2a18', P: '#f6f3ea', p: '#c9c4b4' }),
  candyJar: paint([
    '.R.W.R.',
    '.W.R.W.',
    '.R.W.R.',
    'ggggggg',
    'gWRWRWg',
    'gRWRWRg',
    'gWRWRWg',
    'gRWRWRg',
    '.ggggg.',
  ], { g: '#cfe7ea', R: '#d8283a', W: '#fff8f0' }),
  lantern: paint([
    '...K...',
    '..K.K..',
    '.KKKKK.',
    '.KyYyK.',
    '.KYWYK.',
    '.KYWYK.',
    '.KyYyK.',
    '.KKKKK.',
    'KKKKKKK',
  ], { K: '#1e1a1a', Y: '#ffd46a', y: '#e8a83a', W: '#fff4c4' }),
};

const STOCKING_ROWS = [
  'WWWWW..',
  'WwWwW..',
  '.SSS...',
  '.sss...',
  '.SSS...',
  '.sss...',
  '.SSS...',
  '.SSSS..',
  '.SSSSss',
  '.SSSSss',
  '..SSSs.',
];
const STOCKING_COLOURS = [
  { S: '#c8202e', s: '#f4f0e8', W: '#f4f0e8', w: '#cfc8bc' },
  { S: '#2f8a4f', s: '#c8202e', W: '#f4f0e8', w: '#cfc8bc' },
  { S: '#f4f0e8', s: '#c8202e', W: '#c8202e', w: '#8e1420' },
];

// The long mantel: its shelf, the brick below it down to the tank's rim, the fireplace under the
// middle of the shelf, stockings along its edge, and everything standing on it. Returns where the
// candle flames go and the fireplace's opening, where the fire is drawn live.
function mantel(ctx, { w, plan }) {
  const { rimTop, top, base, boatSpan, treeSpan, segments, main } = plan;
  const fill = (color, x, y, cw = 1, ch = 1) => {
    if (cw <= 0 || ch <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  const brickTop = top + SHELF_ROWS;
  fill(XMAS.mortar, 0, brickTop, w, rimTop - brickTop);
  for (let row = 0, y = brickTop; y < rimTop; row += 1, y += 3) {
    for (let x = row % 2 ? -4 : 0; x < w; x += 8) {
      fill(XMAS.bricks[Math.floor(grain(x, y) * XMAS.bricks.length)], x, y, 7, 2);
    }
  }
  fill('rgba(0,0,0,.35)', 0, brickTop, w, 1);

  let fire = null;
  let gap = [-9, -9];
  if (main && rimTop - brickTop >= 8) {
    const mid = Math.round((main.l + main.r) / 2);
    const fw = Math.max(14, Math.min(26, main.r - main.l - 8)) & ~1;
    const fx = mid - fw / 2;
    const fy = brickTop + 2;
    fill(XMAS.stone, fx - 3, brickTop, fw + 6, rimTop - brickTop);
    fill(XMAS.stoneLight, fx - 3, brickTop, fw + 6, 1);
    fill(XMAS.stoneDark, fx + fw + 2, brickTop + 1, 1, rimTop - brickTop - 1);
    fill('#160a07', fx, fy, fw, rimTop - fy);
    for (let y = fy + 2; y < rimTop; y += 1) fill(`rgba(150,52,18,${(((y - fy) / (rimTop - fy)) * 0.45).toFixed(2)})`, fx + 1, y, fw - 2, 1);
    fill(XMAS.stone, fx, fy, 2, 1);
    fill(XMAS.stone, fx, fy + 1, 1, 1);
    fill(XMAS.stone, fx + fw - 2, fy, 2, 1);
    fill(XMAS.stone, fx + fw - 1, fy + 1, 1, 1);
    fire = { x: fx, y: fy, w: fw, h: rimTop - fy };
    gap = [fx - 5, fx + fw + 4];
  }

  // The shelf, with a pine rope along its front edge, berries where it's tied up.
  fill(XMAS.woodEdge, 0, top, w, 1);
  fill(XMAS.woodLight, 0, top + 1, w, 1);
  fill(XMAS.wood, 0, top + 2, w, 1);
  fill(XMAS.woodDark, 0, top + 3, w, 1);
  for (let x = 0; x < w; x += 1) {
    const y = top + 3 + Math.round(Math.sin(((x % 16) / 16) * Math.PI) * 2);
    for (let dy = -1; dy <= 1; dy += 1) {
      const g = grain(x, y + dy + 500);
      if (dy !== 0 && g < 0.4) continue;
      fill(dy < 0 && g > 0.65 ? XMAS.pineLight : dy > 0 ? XMAS.pineDark : g > 0.92 ? XMAS.pineTip : XMAS.pine, x, y + dy);
    }
    if (x % 16 === 0) {
      fill(XMAS.red, x - 1, top + 2, 2, 1);
      fill(XMAS.red, x, top + 3, 1, 1);
    }
  }

  // A few stockings either side of the fireplace, only where they'd show above the tank's rim.
  const shown = rimTop - (top + 6);
  const centre = fire ? fire.x + fire.w / 2 : main ? (main.l + main.r) / 2 : null;
  if (centre !== null && shown >= 6) {
    const rows = STOCKING_ROWS.slice(0, shown);
    const first = fire ? fire.w / 2 + 7 : 16;
    let n = 0;
    for (const dir of [-1, 1]) {
      for (let k = 0; k < 3; k += 1) {
        const x = Math.round(centre + dir * (first + k * 12) - (dir < 0 ? 7 : 0));
        const clear = (span) => x + 7 < span[0] || x > span[1];
        if (x < 1 || x + 7 > w - 1 || !clear(boatSpan) || !clear(treeSpan)) break;
        fill(XMAS.brass, x + 2, top + 5, 1, 1);
        stamp(ctx, rows, STOCKING_COLOURS[n % STOCKING_COLOURS.length], x, top + 6);
        n += 1;
      }
    }
  }

  // What stands on the shelf: the gingerbread house between two candles in the middle, then one
  // piece about every 30 columns along the rest, spread out evenly, each as tall as its gap allows.
  const order = ['poinsettia', 'snowGlobe', 'nutcracker', 'cookies', 'lantern', 'candyJar'];
  let next = 0;
  let gifts = 0;
  const pick = (maxH) => {
    for (let k = 0; k < order.length; k += 1) {
      const img = MANTEL[order[(next + k) % order.length]];
      if (img.height <= maxH) {
        next += k + 1;
        return img;
      }
    }
    const gift = smallPresent(PRESENT_COLOURS[gifts % PRESENT_COLOURS.length]);
    gifts += 1;
    return gift.height <= maxH ? gift : null;
  };
  const candles = [];
  const put = (img, x) => {
    ctx.drawImage(img, x, base - img.height + 1);
    if (img.isCandle) candles.push({ x: x + 1, y: base - img.height });
  };
  const spread = (l, r, maxH) => {
    const count = Math.floor((r - l + 7) / 30);
    const picks = Array.from({ length: count }, () => pick(maxH)).filter(Boolean);
    picks.forEach((img, i) => put(img, Math.round(l + ((r - l + 1) * (i + 0.5)) / picks.length - img.width / 2)));
  };
  if (main) {
    const row = main.candles ? [redCandle(), MANTEL.house, redCandle()] : [MANTEL.house];
    let x = Math.round((main.l + main.r + 1 - rowWidth(row)) / 2);
    const rowL = x;
    for (const img of row) {
      put(img, x);
      x += img.width + DISH_GAP;
    }
    spread(main.l, rowL - 6, main.maxH);
    spread(x + 3, main.r, main.maxH);
  }
  segments.filter((seg) => seg !== main).sort((a, b) => b.r - b.l - (a.r - a.l))
    .forEach((seg) => spread(seg.l, seg.r, seg.maxH));
  return { candles, fire };
}

const ORNAMENTS = [['#d0283a', '#ff8a8a'], ['#f2c14e', '#fff1b0'], ['#3d7be0', '#a8cbff'], ['#d9e4ec', '#ffffff']];

// A decorated tree `height` rows tall from its star to its lowest boughs, which reach `half`
// columns each side of `cx`. Its trunk goes down behind the tank's rim, with presents in front.
// Its lights are added to `lights`; returns where the star is.
function christmasTree(ctx, { cx, foot, height, half, rimTop, lights, litFrom }) {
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
  fill('#4a2c18', cx - 2, foot - 3, 5, rimTop - foot + 6);
  fill('#6a4024', cx - 2, foot - 3, 2, rimTop - foot + 6);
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
  // Presents under the tree, standing behind the rim.
  const bw = Math.max(6, Math.min(11, Math.round(half * 0.5)));
  const gifts = [
    { x: cx - half + 1, w: bw, h: Math.round(bw * 0.8), c: 0 },
    { x: cx + half - bw, w: bw + 1, h: Math.round(bw * 0.7), c: 2 },
    { x: cx - Math.round(bw * 0.4), w: bw - 2, h: Math.round(bw * 0.6), c: 3 },
  ];
  gifts.forEach(({ x, w: gw, h: gh, c }) => {
    const [body, shade, ribbon] = PRESENT_COLOURS[c];
    const y = rimTop + 2 - gh;
    fill(body, x, y, gw, gh);
    fill(shade, x + gw - 1, y, 1, gh);
    const rx = x + Math.floor(gw / 2);
    fill(ribbon, rx, y, 1, gh);
    fill(ribbon, x, y + Math.floor(gh * 0.4), gw, 1);
    for (const [dx, dy] of [[-2, -2], [-1, -1], [0, -1], [1, -1], [2, -2]]) fill(ribbon, rx + dx, y + dy);
  });
  return { x: cx, y: top + 2 };
}

// A pine garland swagged along the ceiling between red bows, with a bulb hanging every 8 columns.
function ceilingGarland(ctx, w, lights) {
  const fill = (color, x, y) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };
  const swags = Math.max(2, Math.round(w / 90));
  for (let s = 0; s < swags; s += 1) {
    const x0 = Math.round((s * w) / swags);
    const x1 = Math.round(((s + 1) * w) / swags);
    const half = (x1 - x0) / 2;
    const cord = (x) => Math.round(5 + 7 * (1 - ((x - x0 - half) / half) ** 2));
    for (let x = x0; x <= x1; x += 1) {
      const y = cord(x);
      for (let dy = -2; dy <= 2; dy += 1) {
        const g = grain(x, y + dy);
        if (Math.abs(dy) === 2 && g < 0.55) continue;
        fill(dy < 0 && g > 0.6 ? XMAS.pineLight : dy > 0 && g > 0.5 ? XMAS.pineDark : g > 0.9 ? XMAS.pineTip : XMAS.pine, x, y + dy);
      }
    }
    for (let x = x0 + 4; x < x1 - 2; x += 8) {
      const y = cord(x) + 3;
      const c = lights.length % LIGHT_COLOURS.length;
      fill('#3a3a3a', x, y - 1);
      fill(LIGHT_COLOURS[c].off, x, y);
      lights.push({ x, y, c });
    }
    stamp(ctx, ['RRR.RRR', 'RrRRRrR', '.RRrRR.', '..R.R..', '.R...R.'], { R: XMAS.red, r: XMAS.redDark }, x0 - 3, 3);
  }
}

// The window: frosted glass onto the night, a white frame, a sill, and red velvet curtains.
function xmasWindow(ctx, win) {
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  const { x, y, w: ww, h: wh } = win;
  ctx.clearRect(x + 3, y + 3, ww - 6, wh - 6);
  // Frost creeping in from the corners of the glass.
  const gx0 = x + 3;
  const gy0 = y + 3;
  const gx1 = x + ww - 4;
  const gy1 = y + wh - 4;
  for (const [cx, cy, dx, dy] of [[gx0, gy0, 1, 1], [gx1, gy0, -1, 1], [gx0, gy1, 1, -1], [gx1, gy1, -1, -1]]) {
    for (let i = 0; i < 6; i += 1) {
      for (let j = 0; j < 6 - i; j += 1) {
        if (grain(cx + i * dx, cy + j * dy) < 0.75 - (i + j) * 0.08) fill('rgba(228,240,255,.5)', cx + i * dx, cy + j * dy);
      }
    }
  }
  fill(XMAS.trimShade, x, y, ww, 3);
  fill(XMAS.trimShade, x, y + wh - 3, ww, 3);
  fill(XMAS.trimShade, x, y, 3, wh);
  fill(XMAS.trimShade, x + ww - 3, y, 3, wh);
  fill(XMAS.trim, x + 1, y + 1, ww - 2, 1);
  fill(XMAS.trim, x + 1, y + 1, 1, wh - 2);
  fill(XMAS.trim, x + ww - 2, y + 1, 1, wh - 2);
  const midX = x + Math.floor(ww / 2) - 1;
  const midY = y + 3 + Math.round((wh - 6) * 0.42);
  fill(XMAS.trim, midX, y + 3, 2, wh - 6);
  fill(XMAS.trim, x + 3, midY, ww - 6, 2);
  fill(XMAS.trimShade, midX + 1, y + 3, 1, wh - 6);
  fill(XMAS.trim, x - 3, y + wh, ww + 6, 2);
  fill(XMAS.trimShade, x - 3, y + wh + 2, ww + 6, 1);
  fill('rgba(0,0,0,.25)', x - 2, y + wh + 3, ww + 4, 1);
  // Curtains gathered with gold ties, hanging from a brass rod.
  const rodY = y - 4;
  fill(XMAS.brassDark, x - 9, rodY, ww + 18, 2);
  fill(XMAS.brass, x - 9, rodY, ww + 18, 1);
  fill(XMAS.brass, x - 11, rodY - 1, 2, 4);
  fill(XMAS.brass, x + ww + 9, rodY - 1, 2, 4);
  const tieY = y + Math.round(wh * 0.56);
  const bottom = y + wh + 6;
  for (let row = rodY + 2; row < bottom; row += 1) {
    const into = row < tieY
      ? 8 - Math.round(((row - rodY) / (tieY - rodY)) * 9)
      : -1 + Math.round(((row - tieY) / (bottom - tieY)) * 4);
    for (let i = 0; i < 8 + into; i += 1) {
      const fold = i % 3 === 0 ? XMAS.curtainDark : i % 3 === 1 ? XMAS.curtainLight : XMAS.curtain;
      fill(fold, x - 8 + i, row);
      fill(fold, x + ww + 7 - i, row);
    }
  }
  fill(XMAS.gold, x - 8, tieY, 7, 2);
  fill(XMAS.gold, x + ww + 1, tieY, 7, 2);
}

// Everything above the water, painted once per screen size at sprite scale. The window's glass is
// left clear so the view and its snow can be drawn underneath. Rows from waterY down sit behind
// the waves.
export function christmasRoom({ w, h, waterY, boatAt, boatOnRight, text }) {
  const plan = planChristmas({ w, waterY, boatAt, boatOnRight, text });
  const { rimTop, win, tree } = plan;
  const canvas = newCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const fill = (color, x, y, cw = 1, ch = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cw, ch);
  };
  const lights = [];

  // Wallpaper: dark green, deeper toward the ceiling, with pale pinstripes and small gold diamonds.
  for (let y = 0; y < h; y += 2) {
    const t = Math.min(1, Math.floor((y / rimTop) * 14) / 14);
    fill(rgbText(blend(XMAS.wallTop, XMAS.wallLow, t)), 0, y, w, 2);
  }
  for (let x = 0; x < w; x += 16) {
    fill('rgba(255,236,190,.06)', x, 0, 1, h);
    fill('rgba(255,236,190,.06)', x + 3, 0, 1, h);
    for (let y = 14 + ((x / 16) % 2) * 9; y < rimTop; y += 18) {
      fill('rgba(232,190,96,.16)', x + 9, y, 1, 3);
      fill('rgba(232,190,96,.16)', x + 8, y + 1, 3, 1);
    }
  }

  // Crown moulding along the ceiling.
  fill(XMAS.trimShade, 0, 0, w, 1);
  fill(XMAS.trim, 0, 1, w, 2);
  fill(XMAS.trimShade, 0, 3, w, 1);
  fill('rgba(0,0,0,.3)', 0, 4, w, 1);

  if (win) xmasWindow(ctx, win);
  ceilingGarland(ctx, w, lights);
  const { candles, fire } = mantel(ctx, { w, plan });
  const star = tree ? christmasTree(ctx, { ...tree, rimTop, lights, litFrom: tree.cx < w / 2 ? 1 : -1 }) : null;

  // The back rim of the tank, with the wall showing through the glass below it.
  fill(XMAS.woodLight, 0, rimTop, w, 1);
  fill(XMAS.wood, 0, rimTop + 1, w, 2);
  fill(XMAS.woodDark, 0, rimTop + 3, w, 1);
  fill('rgba(127,231,220,.22)', 0, rimTop + 4, w, h - rimTop - 4);
  fill('rgba(240,255,250,.5)', 0, rimTop + 4, w, 1);

  return { canvas, candles, win, lights, fire, star };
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

// Lost decorations that bob on the surface and sink through the shallows, the way Thanksgiving's
// leaves do: baubles, candy canes, stars and gingerbread men.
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
