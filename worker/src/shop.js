// The shop: Flakes, earned by playing, spent on looks for the goldfish. Nothing costs real money.
// What's for sale, prices and earning rates are in js/shop.js, shared with the game. These requests
// come through ranked.js, so a banned player can't shop.
//
//   POST /ranked/shop     {"key"}                -> {"flakes", "owned": [...], "look", "week", "season", "endless", "paid"}
//   POST /ranked/buy      {"key", "item"}        -> {"bought": "skin:koi", "flakes"} or {"error": "flakes"|"owned"|"not-for-sale"}
//   POST /ranked/wear     {"key", "look"}        -> {"look"}, only what the player has
//   POST /ranked/endless  {"key"}                -> {"paid": 2, "left": 4, "flakes"}, for a finished Endless dive
//   POST /ranked/card     {"id"}                 -> a player's card: name, look, badges and stats, never answers
//   POST /ranked/link     {"key"}                -> {"code", "expires"}, to put this player on another device
//                          (the dashboard gives a longer-lasting one to a player whose browser forgot them)
//   POST /ranked/linked   {"code"}               -> {"name", "key"}, a new key for the same player on this device
//   POST /ranked/gift     {"key", "id", "item"}  -> {"picked": "skin:galaxy"} or {"error": "gone"|"not-offered"|"owned"},
//                          keeping one item from a gift the admin offered (/ranked/status has it as "gift")
//
// Flakes are rows in the `flakes` table that each happen once ('run:<day>', 'endless:<day>:<n>',
// 'buy:<item>'), so paying twice or buying twice can't happen however often a request is sent.
import {
  ITEM, GIVEN, SLOTS, FLAKES_PER, FINISH_BONUS, ENDLESS_FLAKES, ENDLESS_PER_DAY, SHOP_OPENS,
  weekItems, weekStart, seasonItems, onSale, cleanLook,
} from '../../js/shop.js';
import { mountainToday } from '../../js/content.js';
import { loadCalendar } from './shared.js';
import { ON_BOARD, sha256 } from './ranked.js';

// Player ids, not names (names change): the first 10 to play ranked, Nov 14-16, leaving out the
// admin's own test account. Banned players keep their badges, but nobody sees them while banned.
const FOUNDERS = [3, 4, 1, 5, 6, 7, 8, 9, 10, 12];
// The player whose feedback asked for a currency and rewards to unlock, which became the shop.
const BRIGHT_IDEA = 40;
const LINK_MS = 10 * 60 * 1000;
export const RECOVER_MS = 24 * 60 * 60 * 1000; // a code from the dashboard, for a player whose browser forgot them
const LINK_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L

export const shopOpen = (env) => Date.now() >= (Date.parse(env.SHOP_FROM || '') || SHOP_OPENS);
// Which season the shop is in. SHOP_DATE pretends it's another date, for trying the Christmas shelf
// on the preview server before December.
const shopDate = (env) => (env.SHOP_DATE ? new Date(`${env.SHOP_DATE}T12:00:00`) : mountainToday());

export async function shop(action, env, player, data) {
  if (!shopOpen(env)) return { error: 'soon', opens: Date.parse(env.SHOP_FROM || '') || SHOP_OPENS };
  if (action === 'shop') return status(env, player);
  if (action === 'buy') return buy(env, player, data);
  if (action === 'wear') return wear(env, player, data);
  if (action === 'endless') return endless(env, player);
  if (action === 'link') return makeLink(env, player);
  if (action === 'gift') return pickGift(env, player, data);
  return null;
}

// Gifts --------------------------------------------------------------------------------------
// The admin offers a player a few items (node admin.mjs gift) and they keep one. The game shows the
// choice when it opens, from /ranked/status, until they pick. Items they already have aren't shown.

export async function openGift(env, player) {
  try {
    const row = await env.DB.prepare('SELECT id, items, note FROM gifts WHERE player = ?1 AND picked IS NULL ORDER BY at LIMIT 1').bind(player.id).first();
    if (!row) return null;
    const have = new Set(await ownedKeys(env, player));
    const items = JSON.parse(row.items).filter((key) => ITEM.has(key) && !have.has(key));
    return items.length ? { id: row.id, items, note: row.note || null } : null;
  } catch (error) {
    // Never worth breaking the status over (a database without migration 0019, say).
    console.log('GIFT', error.message);
    return null;
  }
}

async function pickGift(env, player, data) {
  if (!Number.isInteger(data.id) || typeof data.item !== 'string') return { error: 'not-offered' };
  const row = await env.DB.prepare('SELECT items FROM gifts WHERE id = ?1 AND player = ?2 AND picked IS NULL').bind(data.id, player.id).first();
  if (!row) return { error: 'gone' };
  if (!ITEM.has(data.item) || !JSON.parse(row.items).includes(data.item)) return { error: 'not-offered' };
  if ((await ownedKeys(env, player)).includes(data.item)) return { error: 'owned' };
  // Only one pick can win, so two taps (or two devices) can't keep two items.
  const now = Date.now();
  const [taken] = await env.DB.batch([
    env.DB.prepare('UPDATE gifts SET picked = ?3, picked_at = ?4 WHERE id = ?1 AND player = ?2 AND picked IS NULL').bind(data.id, player.id, data.item, now),
    env.DB.prepare(`INSERT OR IGNORE INTO owned (player, item, how, at) SELECT ?2, ?3, 'gift', ?4
      WHERE EXISTS (SELECT 1 FROM gifts WHERE id = ?1 AND picked = ?3 AND picked_at = ?4)`).bind(data.id, player.id, data.item, now),
  ]);
  return taken.meta.changes ? { picked: data.item } : { error: 'gone' };
}

const balance = async (env, player) => (await env.DB.prepare('SELECT COALESCE(SUM(amount), 0) AS n FROM flakes WHERE player = ?1').bind(player.id).first()).n;
const ownedKeys = async (env, player) => (await env.DB.prepare('SELECT item FROM owned WHERE player = ?1 ORDER BY at').bind(player.id).all()).results.map((row) => row.item);

function lookOf(text) {
  try {
    return cleanLook(JSON.parse(text || '{}'));
  } catch {
    return {};
  }
}

// Pays every ranked Daily not paid yet (finished ones, and unfinished ones from past days, which
// count on the board too), and gives the badges the player has earned. Founder, Bright Idea and
// Golden Scales are checked every time; the leaderboard ones once a day, since they read more.
// One the admin took back (the `taken` table, from a warning on the dashboard) isn't given again.
async function sync(env, player, today, calendar) {
  const now = Date.now();
  const statements = [
    env.DB.prepare(`INSERT OR IGNORE INTO flakes (player, why, amount, at)
        SELECT player, 'run:' || day, CAST(ROUND(score * 1.0 / ?2) AS INTEGER) + CASE WHEN finished IS NOT NULL THEN ?3 ELSE 0 END, ?4
        FROM runs WHERE player = ?1 AND (finished IS NOT NULL OR day < ?5)`).bind(player.id, FLAKES_PER, FINISH_BONUS, now, today),
  ];
  const notTaken = (item) => `NOT EXISTS (SELECT 1 FROM taken WHERE player = ?1 AND item = '${item}')`;
  const award = (item) => env.DB.prepare(`INSERT OR IGNORE INTO owned (player, item, how, at) SELECT ?1, ?2, 'earn', ?3
      WHERE NOT EXISTS (SELECT 1 FROM taken WHERE player = ?1 AND item = ?2)`).bind(player.id, item, now);
  if (FOUNDERS.includes(player.id)) statements.push(award('badge:founder'));
  if (player.id === BRIGHT_IDEA) statements.push(award('badge:brightidea'));
  // Golden Scales: a One in a Fihllion answer found in a ranked Daily.
  statements.push(env.DB.prepare(`INSERT OR IGNORE INTO owned (player, item, how, at)
      SELECT ?1, 'skin:goldenscales', 'earn', ?2 WHERE EXISTS (SELECT 1 FROM runs WHERE player = ?1 AND rounds LIKE '%"tier":5%')
        AND ${notTaken('skin:goldenscales')}`).bind(player.id, now));
  if (player.shop_day !== today) {
    // Crown Trim: #1 on a day's board (ties count) once the day is over.
    statements.push(env.DB.prepare(`INSERT OR IGNORE INTO owned (player, item, how, at)
        SELECT ?1, 'badge:crown', 'earn', ?3 WHERE EXISTS (SELECT 1 FROM runs r WHERE r.player = ?1 AND r.day < ?2 AND r.score > 0
          AND NOT EXISTS (SELECT 1 FROM runs o JOIN players p ON p.id = o.player WHERE o.day = r.day AND o.score > r.score AND ${ON_BOARD}))
          AND ${notTaken('badge:crown')}`)
      .bind(player.id, today, now));
    // Snowflake: a ranked Daily every day of December 2026, once December is over.
    const first = calendar.dayNumber(new Date(2026, 11, 1, 12));
    const last = calendar.dayNumber(new Date(2026, 11, 31, 12));
    if (today > last) {
      statements.push(env.DB.prepare(`INSERT OR IGNORE INTO owned (player, item, how, at)
          SELECT ?1, 'badge:snowflake', 'earn', ?4 WHERE (SELECT COUNT(*) FROM runs WHERE player = ?1 AND day BETWEEN ?2 AND ?3) = ?3 - ?2 + 1
            AND ${notTaken('badge:snowflake')}`)
        .bind(player.id, first, last, now));
    }
    statements.push(env.DB.prepare('UPDATE players SET shop_day = ?2 WHERE id = ?1').bind(player.id, today));
  }
  await env.DB.batch(statements);
}

async function status(env, player) {
  const loaded = await loadCalendar(env);
  if (!loaded) throw new Error('Schedule unavailable');
  const { today, calendar } = loaded;
  await sync(env, player, today, calendar);
  const [flakes, owned, row, endlessRow, paid] = await env.DB.batch([
    env.DB.prepare('SELECT COALESCE(SUM(amount), 0) AS n FROM flakes WHERE player = ?1').bind(player.id),
    env.DB.prepare('SELECT item FROM owned WHERE player = ?1 ORDER BY at').bind(player.id),
    env.DB.prepare('SELECT look FROM players WHERE id = ?1').bind(player.id),
    env.DB.prepare('SELECT COUNT(*) AS n FROM flakes WHERE player = ?1 AND why LIKE ?2').bind(player.id, `endless:${today}:%`),
    env.DB.prepare('SELECT amount FROM flakes WHERE player = ?1 AND why = ?2').bind(player.id, `run:${today}`),
  ]);
  return {
    flakes: flakes.results[0].n,
    owned: [...GIVEN, ...owned.results.map((r) => r.item)],
    look: lookOf(row.results[0]?.look),
    today,
    week: { items: weekItems(today), ends: weekStart(today) + 7 },
    season: seasonItems(shopDate(env)),
    endless: { left: Math.max(0, ENDLESS_PER_DAY - endlessRow.results[0].n), each: ENDLESS_FLAKES },
    paid: paid.results[0]?.amount ?? null, // what today's ranked Daily paid, once it's done
  };
}

async function buy(env, player, data) {
  const key = typeof data.item === 'string' ? data.item : '';
  const item = ITEM.get(key);
  const loaded = await loadCalendar(env);
  if (!loaded) throw new Error('Schedule unavailable');
  if (!item || !onSale(key, loaded.today, shopDate(env))) return { error: 'not-for-sale' };
  const now = Date.now();
  const why = `buy:${key}`;
  // One transaction: the Flakes come off only if there are enough and it isn't owned yet, and the
  // item is added only if they came off.
  const [spent] = await env.DB.batch([
    env.DB.prepare(`INSERT OR IGNORE INTO flakes (player, why, amount, at) SELECT ?1, ?2, ?3, ?4
        WHERE (SELECT COALESCE(SUM(amount), 0) FROM flakes WHERE player = ?1) >= ?5
        AND NOT EXISTS (SELECT 1 FROM owned WHERE player = ?1 AND item = ?6)`).bind(player.id, why, -item.price, now, item.price, key),
    env.DB.prepare(`INSERT OR IGNORE INTO owned (player, item, how, at) SELECT ?1, ?2, 'buy', ?3
        WHERE EXISTS (SELECT 1 FROM flakes WHERE player = ?1 AND why = ?4)`).bind(player.id, key, now, why),
  ]);
  const flakes = await balance(env, player);
  if (spent.meta.changes) return { bought: key, flakes };
  const has = await env.DB.prepare('SELECT 1 FROM owned WHERE player = ?1 AND item = ?2').bind(player.id, key).first();
  return { error: has ? 'owned' : 'flakes', flakes };
}

// Puts on a look. Anything the player doesn't have is left off.
async function wear(env, player, data) {
  const look = cleanLook(data.look);
  const owned = new Set([...GIVEN, ...(await ownedKeys(env, player))]);
  for (const slot of SLOTS) if (look[slot] && !owned.has(`${slot}:${look[slot]}`)) delete look[slot];
  await env.DB.prepare('UPDATE players SET look = ?2 WHERE id = ?1').bind(player.id, JSON.stringify(look)).run();
  return { look };
}

// A finished Endless dive. The server can't see Endless dives, so this pays a little, a few times a day.
async function endless(env, player) {
  const loaded = await loadCalendar(env);
  if (!loaded) throw new Error('Schedule unavailable');
  const prefix = `endless:${loaded.today}:`;
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM flakes WHERE player = ?1 AND why LIKE ?2').bind(player.id, `${prefix}%`).first();
  let paid = 0;
  if (n < ENDLESS_PER_DAY) {
    const result = await env.DB.prepare('INSERT OR IGNORE INTO flakes (player, why, amount, at) VALUES (?1, ?2, ?3, ?4)')
      .bind(player.id, `${prefix}${n + 1}`, ENDLESS_FLAKES, Date.now()).run();
    if (result.meta.changes) paid = ENDLESS_FLAKES;
  }
  return { paid, left: Math.max(0, ENDLESS_PER_DAY - n - (paid ? 1 : 0)), flakes: await balance(env, player) };
}

// Player cards --------------------------------------------------------------------------------
// Anyone can open the card of a player on the boards. It never shows answers: How to play promises
// they stay private.

export async function card(env, data) {
  const id = Number(data.id);
  if (!Number.isInteger(id) || id < 1) return { error: 'unknown' };
  const loaded = await loadCalendar(env);
  if (!loaded) throw new Error('Schedule unavailable');
  const { today } = loaded;
  const player = await env.DB.prepare(`SELECT p.id, p.name, p.look FROM players p WHERE p.id = ?1 AND ${ON_BOARD}`).bind(id).first();
  if (!player) return { error: 'unknown' };
  const counts = '(finished IS NOT NULL OR day < ?2)';
  const [runs, place, badges, taken] = await env.DB.batch([
    env.DB.prepare(`SELECT day, score, rounds FROM runs WHERE player = ?1 AND ${counts} ORDER BY day`).bind(id, today),
    // Their best finish on a day's board, and on a day that's over (for the Crown Trim badge).
    env.DB.prepare(`SELECT MIN(place) AS best, MIN(CASE WHEN day < ?2 AND score > 0 THEN place END) AS done FROM (
        SELECT r.day, r.score, 1 + (SELECT COUNT(*) FROM runs o JOIN players p ON p.id = o.player
          WHERE o.day = r.day AND o.score > r.score AND ${ON_BOARD} AND (o.finished IS NOT NULL OR o.day < ?2)) AS place
        FROM runs r WHERE r.player = ?1 AND (r.finished IS NOT NULL OR r.day < ?2))`).bind(id, today),
    env.DB.prepare("SELECT item FROM owned WHERE player = ?1 AND item LIKE 'badge:%' ORDER BY at").bind(id),
    env.DB.prepare("SELECT item FROM taken WHERE player = ?1 AND item LIKE 'badge:%'").bind(id),
  ]);
  // Badges already given, plus the ones the card can tell are earned before the player next opens
  // the shop (which gives them for good), less any the admin took back.
  const has = new Set(badges.results.map((row) => row.item));
  const earned = new Set([...has].map((item) => item.slice('badge:'.length)));
  if (FOUNDERS.includes(id)) earned.add('founder');
  if (id === BRIGHT_IDEA) earned.add('brightidea');
  if (place.results[0]?.done === 1) earned.add('crown');
  for (const row of taken.results) if (!has.has(row.item)) earned.delete(row.item.slice('badge:'.length));
  const rows = runs.results;
  const scores = rows.map((row) => row.score);
  let gems = 0;
  for (const row of rows) {
    try {
      gems += JSON.parse(row.rounds).filter((round) => round.tier === 5).length;
    } catch {
      // A broken row just doesn't count.
    }
  }
  // Days in a row up to today, or up to yesterday while today's isn't played yet.
  const days = new Set(rows.map((row) => row.day));
  let streak = 0;
  for (let day = days.has(today) ? today : today - 1; days.has(day); day -= 1) streak += 1;
  const week = weekStart(today);
  return {
    id: player.id,
    name: player.name,
    look: lookOf(player.look),
    badges: [...earned],
    stats: {
      dailies: rows.length,
      best: scores.length ? Math.max(...scores) : 0,
      average: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
      gems,
      streak,
      bestFinish: place.results[0]?.best ?? null,
      week: rows.filter((row) => row.day >= week).reduce((sum, row) => sum + row.score, 0),
    },
  };
}

// Another device ------------------------------------------------------------------------------
// A player puts their account on a second device with a short code: the first device asks for one,
// the second types it in and gets its own key for the same player. Flakes, looks and the name are
// shared. One ranked Daily a day still means one, whichever device plays it.
// The dashboard makes the same code for a player whose browser forgot them (/admin/code), lasting
// RECOVER_MS, so the admin can pass it on at school. A device that already has a name can type one
// too, and becomes this player; the other name stays, just no longer on that device.

export async function makeLink(env, player, ms = LINK_MS) {
  const now = Date.now();
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const code = [...bytes].map((b) => LINK_LETTERS[b % LINK_LETTERS.length]).join('');
  await env.DB.batch([
    env.DB.prepare('DELETE FROM links WHERE player = ?1 OR expires < ?2').bind(player.id, now),
    env.DB.prepare('INSERT INTO links (code, player, expires) VALUES (?1, ?2, ?3)').bind(code, player.id, now + ms),
  ]);
  return { code, expires: now + ms };
}

export async function useLink(env, data) {
  const code = typeof data.code === 'string' ? data.code.toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
  if (code.length !== 6) return { error: 'code' };
  const now = Date.now();
  const link = await env.DB.prepare('SELECT l.player, p.name, p.banned FROM links l JOIN players p ON p.id = l.player WHERE l.code = ?1 AND l.expires >= ?2')
    .bind(code, now).first();
  if (!link) return { error: 'code' };
  // Used up, whatever happens next.
  const used = await env.DB.prepare('DELETE FROM links WHERE code = ?1').bind(code).run();
  if (!used.meta.changes) return { error: 'code' };
  const key = [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, '0')).join('');
  await env.DB.prepare('INSERT INTO device_keys (key_hash, player, at) VALUES (?1, ?2, ?3)').bind(await sha256(key), link.player, now).run();
  return { name: link.name, key };
}
