// The admin's dashboard: one page with how the game is doing, made to read on a phone.
//
//   GET  /admin        the page (dashboard.html); it asks for the password and remembers it
//   GET  /admin/data   everything on it, as JSON           (header X-Admin-Key: the password)
//   POST /admin/anon   {"name": "Sammy"} -> {"name": "anonymous482"}, like node admin.mjs anon
//   POST /admin/name   {"id": 12, "name": "Sam", "approve": true|false} -> a player's name request approved or
//                      turned down, like node admin.mjs approve-name / deny-name
//   POST /admin/referee {"mode": "practice"|"cloudflare"|"all"|"off"} -> which checks try the PC
//                      referee first, from the next check on (refereeMode in shared.js)
//   POST /admin/appeal {"id": 12, "at": 1764..., "lift": true|false, "reply"?: "..."} -> a ban appeal answered:
//                      the ban lifted, with a note the player sees once, or kept (decideAppeal in ranked.js)
//   POST /admin/ban    {"name": "Sam", "hours": 24|null} -> the player banned, for that many hours or until
//                      it's lifted, like node admin.mjs ban ({"id": 12} instead of the name, from the player panel);
//                      "removed": {"day", "score"} when it took their Daily for today off the boards
//   POST /admin/unban  {"id": 12} -> a ban lifted, like node admin.mjs unban
//   GET  /admin/names  every player's name, for the Players box's suggestions as a name is typed
//   POST /admin/player {"id": 12} or {"name": "Sam"}, and "day"? -> the player panel: who they are, their runs
//                      with every answer, the prompts of one run's day (the latest, or "day"), messages, feedback
//   POST /admin/message {"id": 12, "text": "..."} -> a message their game shows once, next time it opens
//   POST /admin/pause  {"id": 12, "paused": true|false} -> off the boards without a ban, like node admin.mjs pause
//   POST /admin/score  {"id": 12, "day": 22, "score": 260} -> a run's score changed by hand (the first score is kept)
//   POST /admin/thank  {"feedback": 31} -> {"name", "first", "flakes"}: that feedback's player thanked, once per
//                      feedback: the Message in a Bottle badge the first time, THANKS_FLAKES each time, and a note in their game
//   POST /admin/warn   {"id": 12, "reason": "...", "items"?: ["skin:koi"], "flakes"?: 200, "quiet"?: true} -> {"name", "id"}:
//                      a warning their game shows until they tap I understand, taking back those items and Flakes
//                      with it; a quiet one only takes them back and keeps the reason as a note (warnPlayer)
//   POST /admin/unwarn {"id": 7} -> {"name", "seen", "quiet"}: a warning undone, and what it took given back
//   POST /admin/code   {"id": 12} -> {"name", "code", "expires"}: a code that puts this player on the device it's
//                      typed into, for a player whose browser forgot them. It lasts RECOVER_MS and works once.
//
// The password is the secret ADMIN_KEY, which only the admin sets (README, "Dashboard"); with no
// ADMIN_KEY the data stays locked. After MAX_TRIES wrong passwords in an hour, every try is turned
// away until the next hour, right password included, so it can't be guessed.
import PAGE from './dashboard.html';
import { POLL, pollOpen } from '../../js/poll.js';
import { TIERS, PROMPTS_PER_DIVE } from '../../js/content.js';
import { EPOCH, utcToday, loadCalendar, findPrompt, parseJSON, REFEREE_MODES, refereeMode } from './shared.js';
import { anonName, decideName, decideAppeal, removeToday, STILL_BANNED, ON_BOARD, MESSAGE_MAX } from './ranked.js';
import { sameKey } from './pc.js';
import { makeLink, RECOVER_MS } from './shop.js';

const MIN_PASSWORD = 12;
const BAN_HOURS_MAX = 24 * 365;
const MAX_TRIES = 20;
const DAYS = 14;
const RUNS_SHOWN = 60; // a player's runs in the panel, newest first
const SCORE_MAX = PROMPTS_PER_DIVE * Math.max(...TIERS.map((tier) => tier.pts));
const THANKS_FLAKES = 100; // for each piece of feedback the admin thanks
const THANKS_BADGE = 'badge:bottle';
const TAKE_ITEMS_MAX = 60; // items taken back with one warning
const ITEM_KEY = /^[a-z]+:[a-z0-9]{1,30}$/; // 'skin:koi', and keys of items that may not be in the shop any more

const PRIVATE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

export async function dashboard(request, env, url) {
  const path = url.pathname.replace(/\/$/, '');
  if (path === '/admin' && request.method === 'GET') return page();
  const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { ...PRIVATE, 'Content-Type': 'application/json' } });
  if (!['/admin/data', '/admin/anon', '/admin/name', '/admin/referee', '/admin/appeal', '/admin/ban', '/admin/unban',
    '/admin/names', '/admin/player', '/admin/message', '/admin/pause', '/admin/score', '/admin/thank', '/admin/warn', '/admin/unwarn', '/admin/code'].includes(path)) {
    return new Response('Not found', { status: 404, headers: PRIVATE });
  }

  const access = await checkPassword(request, env);
  if (access === 'unset') return json(503, { error: 'unset' });
  if (access === 'locked') return json(429, { error: 'locked' });
  if (access === 'wrong') return json(401, { error: 'wrong' });

  if (path === '/admin/data' && request.method === 'GET') return json(200, await collect(env));
  if (path === '/admin/names' && request.method === 'GET') return json(200, await allNames(env));
  if (path === '/admin/anon' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    const result = await makeAnonymous(env, data);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/player' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!(Number.isInteger(data.id) || typeof data.name === 'string') || (data.day !== undefined && !Number.isInteger(data.day))) return json(400, { error: 'Wrong shape' });
    const result = await playerPanel(env, data);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/message' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id) || typeof data.text !== 'string') return json(400, { error: 'Wrong shape' });
    const result = await sendMessage(env, data.id, data.text);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/pause' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id) || typeof data.paused !== 'boolean') return json(400, { error: 'Wrong shape' });
    const result = await setPaused(env, data.id, data.paused);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/score' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id) || !Number.isInteger(data.day) || !Number.isInteger(data.score) || data.score < 0 || data.score > SCORE_MAX) {
      return json(400, { error: `A score is a whole number from 0 to ${SCORE_MAX}.` });
    }
    const result = await setScore(env, data.id, data.day, data.score);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/thank' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.feedback)) return json(400, { error: 'Wrong shape' });
    const result = await thankFeedback(env, data.feedback);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/warn' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    const items = data.items ?? [];
    const flakes = data.flakes ?? 0;
    if (!Number.isInteger(data.id) || typeof data.reason !== 'string' || !Array.isArray(items) || items.length > TAKE_ITEMS_MAX
      || !items.every((item) => typeof item === 'string' && ITEM_KEY.test(item))
      || !Number.isInteger(flakes) || flakes < 0 || (data.quiet !== undefined && typeof data.quiet !== 'boolean')) return json(400, { error: 'Wrong shape' });
    const result = await warnPlayer(env, { id: data.id, reason: data.reason, items: [...new Set(items)], flakes, quiet: Boolean(data.quiet) });
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/unwarn' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id)) return json(400, { error: 'Wrong shape' });
    const result = await undoWarning(env, data.id);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/code' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id)) return json(400, { error: 'Wrong shape' });
    const { found, error } = await findPlayer(env, { id: data.id });
    if (error) return json(400, { error });
    return json(200, { name: found.name, ...(await makeLink(env, found, RECOVER_MS)) });
  }
  if (path === '/admin/name' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id) || typeof data.name !== 'string' || typeof data.approve !== 'boolean') return json(400, { error: 'Wrong shape' });
    const result = await decideName(env, data.id, data.name, data.approve);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/appeal' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id) || !Number.isInteger(data.at) || typeof data.lift !== 'boolean'
      || (data.reply !== undefined && typeof data.reply !== 'string')) return json(400, { error: 'Wrong shape' });
    const result = await decideAppeal(env, data.id, data.at, data.lift, data.reply || '');
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/ban' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    const hours = data.hours ?? null;
    if (!(typeof data.name === 'string' || Number.isInteger(data.id)) || (hours !== null && !(Number.isInteger(hours) && hours >= 1 && hours <= BAN_HOURS_MAX))) return json(400, { error: 'Wrong shape' });
    const result = await banPlayer(env, data, hours);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/unban' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!Number.isInteger(data.id)) return json(400, { error: 'Wrong shape' });
    const result = await unbanPlayer(env, data.id);
    return json(result.error ? 400 : 200, result);
  }
  if (path === '/admin/referee' && request.method === 'POST') {
    const data = parseJSON(await request.text()) || {};
    if (!REFEREE_MODES.includes(data.mode)) return json(400, { error: 'Unknown mode' });
    await env.DB.prepare(`INSERT INTO settings (key, value, at) VALUES ('pc_referee', ?1, ?2)
      ON CONFLICT (key) DO UPDATE SET value = ?1, at = ?2`).bind(data.mode, Date.now()).run();
    return json(200, { mode: await refereeMode(env) });
  }
  return json(405, { error: 'method' });
}

// The page itself has nothing private in it; the data comes after the password. Its one script
// runs under a fresh nonce, and nothing else may load except the game's fonts and icon.
function page() {
  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const csp = [
    "default-src 'none'",
    `script-src 'nonce-${nonce}'`,
    "style-src 'unsafe-inline' https://fonts.googleapis.com",
    'font-src https://fonts.gstatic.com',
    'img-src https://mgwebstudio.github.io data:',
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');
  return new Response(PAGE.replaceAll('{{NONCE}}', nonce), {
    headers: { ...PRIVATE, 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': csp },
  });
}

async function checkPassword(request, env) {
  if (typeof env.ADMIN_KEY !== 'string' || env.ADMIN_KEY.trim().length < MIN_PASSWORD) return 'unset';
  const hour = Math.floor(Date.now() / 3600000);
  const tries = await env.DB.prepare('SELECT n FROM admin_tries WHERE hour = ?1').bind(hour).first('n');
  if (tries >= MAX_TRIES) return 'locked';
  let given = '';
  try {
    // The page sends it URI-encoded, since a header can't carry every character a password might use.
    given = decodeURIComponent(request.headers.get('X-Admin-Key') || '');
  } catch {
    // Counts as wrong.
  }
  if (await sameKey(given, env.ADMIN_KEY, MIN_PASSWORD)) return 'ok';
  await env.DB.prepare('INSERT INTO admin_tries (hour, n) VALUES (?1, 1) ON CONFLICT (hour) DO UPDATE SET n = n + 1').bind(hour).run();
  await new Promise((resolve) => setTimeout(resolve, 800));
  return 'wrong';
}

// Everything on the page. Game days (Dailies, ranked, visitors, new players) run midnight to
// midnight Mountain Time; the referee's AI days run 5 PM to 5 PM, when Cloudflare's allowance resets.
async function collect(env) {
  const calendar = await loadCalendar(env);
  const utcDay = utcToday();
  const today = calendar ? calendar.today : utcDay;
  const from = today - DAYS + 1;
  const weekAgo = Date.now() - 7 * 86400000;
  const db = env.DB;
  const [visits, dives, runs, joined, ai, board, names, recent, requests, banned, feedback, votes, failures] = await db.batch([
    db.prepare('SELECT day, n, phone, fresh FROM visit_days WHERE day >= ?1').bind(from),
    db.prepare('SELECT day, n FROM dives WHERE day >= ?1').bind(from),
    db.prepare('SELECT day, COUNT(*) AS n, SUM(finished IS NOT NULL) AS done FROM runs WHERE day >= ?1 GROUP BY day').bind(from),
    db.prepare('SELECT created AS day, COUNT(*) AS n FROM players WHERE created >= ?1 GROUP BY created').bind(from),
    db.prepare('SELECT day, n, units, failed, pc, pc_failed, practice_out_at, ranked_out_at FROM ai_calls WHERE day >= ?1').bind(utcDay - DAYS + 1),
    db.prepare(`SELECT p.id, p.name, r.score, json_array_length(r.rounds) AS answered, r.flags, r.finished IS NOT NULL AS done, p.banned, p.paused
      FROM runs r JOIN players p ON p.id = r.player WHERE r.day = ?1 ORDER BY r.score DESC LIMIT 20`).bind(today),
    db.prepare(`SELECT COUNT(*) AS total, SUM(name_kind = 'own' AND NOT banned) AS own, SUM(name_kind = 'anon' AND NOT banned) AS anon,
      SUM(name_kind IS NULL AND NOT banned) AS waiting FROM players`),
    db.prepare(`SELECT id, name, name_before, name_at FROM players WHERE name_kind = 'own' AND NOT banned AND name_at IS NOT NULL
      ORDER BY name_at DESC LIMIT 40`),
    db.prepare(`SELECT id, name, name_kind, name_before, name_request, name_request_at, paused FROM players
      WHERE name_request IS NOT NULL AND name_request_no = 0 AND NOT banned ORDER BY name_request_at LIMIT 40`),
    // Everyone banned, with their appeal if they sent one; waiting appeals first, oldest first.
    db.prepare(`SELECT id, name, appeal, appeal_at, appeal_state, banned_until FROM players WHERE ${STILL_BANNED}
      ORDER BY appeal_state = 'waiting' DESC, appeal_at, name LIMIT 60`),
    db.prepare(`SELECT f.id AS fid, f.thanked, f.at, f.text, f.device, f.place, p.id, p.name FROM feedback f LEFT JOIN players p ON p.id = f.player
      WHERE f.at > ?1 ORDER BY f.at DESC LIMIT 40`).bind(weekAgo),
    db.prepare('SELECT choice, COUNT(*) AS n FROM poll_votes WHERE poll = ?1 GROUP BY choice').bind(POLL?.id || ''),
    db.prepare('SELECT kind, COUNT(*) AS n FROM ai_failures WHERE at > ?1 GROUP BY kind ORDER BY n DESC').bind(Date.now() - 86400000),
  ]);
  const rows = (result) => result.results || [];

  let pc = null;
  if (env.PC) {
    try {
      pc = await env.PC.get(env.PC.idFromName('pc')).status();
    } catch {
      pc = { connected: false, ready: false, paused: false, unknown: true };
    }
  }
  return {
    now: Date.now(),
    epoch: EPOCH,
    today,
    utcDay,
    days: DAYS,
    visits: rows(visits),
    dives: rows(dives),
    runs: rows(runs),
    joined: rows(joined),
    ai: rows(ai),
    budget: { daily: Number(env.AI_DAILY_UNITS || 0), reserve: Number(env.AI_RANKED_RESERVE || 0) },
    pc: pc && { ...pc, mode: await refereeMode(env) },
    failures: rows(failures),
    board: rows(board),
    names: rows(names)[0] || {},
    recent: rows(recent),
    requests: rows(requests),
    banned: rows(banned),
    feedback: rows(feedback),
    poll: POLL && {
      title: POLL.title,
      question: POLL.question,
      open: pollOpen(),
      closesSaid: POLL.closesSaid,
      options: POLL.options.map((option) => ({ label: option.label, votes: rows(votes).find((row) => row.choice === option.id)?.n ?? 0 })),
    },
  };
}

// A player by id (the player panel's buttons) or by their name as typed (the ban box, the search box).
// A name that doesn't match gives near misses: part of a name, or a name they had before.
async function findPlayer(env, { id, name }, columns = 'id, name') {
  if (Number.isInteger(id)) {
    const found = await env.DB.prepare(`SELECT ${columns} FROM players WHERE id = ?1`).bind(id).first();
    return found ? { found } : { error: 'That player isn’t there any more. Refresh and look again.' };
  }
  const key = typeof name === 'string' ? name.trim().toLowerCase() : '';
  if (!key) return { error: 'Type a player’s name.' };
  const found = await env.DB.prepare(`SELECT ${columns} FROM players WHERE name_key = ?1`).bind(key).first();
  if (found) return { found };
  const { results } = await env.DB.prepare(`SELECT name FROM players
    WHERE instr(name_key, ?1) > 0 OR instr(lower(name_before), ?1) > 0 OR (length(name_key) >= 3 AND instr(?1, name_key) > 0)
    ORDER BY length(name) LIMIT 3`).bind(key).all();
  const close = results.map((row) => row.name);
  return { error: `No player called ${name.trim()}.${close.length ? ` Did you mean ${close.join(', ')}?` : ''}`, close };
}

// Every player's name for the Players box, which suggests names as they're typed, with what helps
// tell them apart: a name they had before, whether they're banned or paused, and the last day they
// played ranked. The page does the matching, so it keeps up with every key.
async function allNames(env) {
  const { results } = await env.DB.prepare(`SELECT p.id, p.name, NULLIF(p.name_before, p.name) AS before, (${STILL_BANNED}) AS banned,
      p.paused, (SELECT MAX(r.day) FROM runs r WHERE r.player = p.id) AS last FROM players p`).all();
  return { players: results.map((row) => ({ ...row, banned: Boolean(row.banned), paused: Boolean(row.paused) })) };
}

// Everything the player panel shows about one player. Prompts come from the game's data, so only one
// day's are looked up per call (the latest run's, or the day asked for); the page asks for the others
// as they're opened.
async function playerPanel(env, data) {
  const { found: player, error, close } = await findPlayer(env, data, `id, name, name_kind, name_before, name_at, created, (${STILL_BANNED}) AS banned,
    banned_until, paused, rename_offer, name_request, name_request_no, appeal, appeal_at, appeal_state, appeal_reply, look`);
  if (error) return { error, close };
  const db = env.DB;
  const [runs, messages, feedback, flakes, owned, warnings] = await db.batch([
    // Each run's place among the players on that day's board, counting this player as if they're on it.
    db.prepare(`SELECT r.day, r.score, r.score_was, r.flags, r.finished, r.rounds,
        (SELECT COUNT(*) FROM runs o JOIN players p ON p.id = o.player WHERE o.day = r.day AND o.player != r.player AND ${ON_BOARD} AND o.score > r.score) + 1 AS place,
        (SELECT COUNT(*) FROM runs o JOIN players p ON p.id = o.player WHERE o.day = r.day AND o.player != r.player AND ${ON_BOARD}) + 1 AS players
      FROM runs r WHERE r.player = ?1 ORDER BY r.day DESC LIMIT ?2`).bind(player.id, RUNS_SHOWN),
    db.prepare('SELECT id, text, at, seen_at FROM messages WHERE player = ?1 ORDER BY at DESC LIMIT 30').bind(player.id),
    db.prepare('SELECT id AS fid, thanked, at, text, device, place FROM feedback WHERE player = ?1 ORDER BY at DESC LIMIT 10').bind(player.id),
    // The shop (shop.js): their Flakes and what they have.
    db.prepare('SELECT COALESCE(SUM(amount), 0) AS n FROM flakes WHERE player = ?1').bind(player.id),
    db.prepare('SELECT item, how FROM owned WHERE player = ?1 ORDER BY at').bind(player.id),
    db.prepare('SELECT id, reason, took, quiet, at, seen_at, undone_at FROM warnings WHERE player = ?1 ORDER BY at DESC LIMIT 30').bind(player.id),
  ]);
  const rows = (result) => result.results || [];
  const list = rows(runs).map((run) => ({ ...run, rounds: parseJSON(run.rounds) || [] }));
  const loaded = await loadCalendar(env);
  const day = Number.isInteger(data.day) ? data.day : list[0]?.day;
  const prompts = {};
  if (loaded && day >= 1 && day <= loaded.today) {
    prompts[day] = await Promise.all(loaded.calendar.idsFor(day).map(async (id) => (await findPrompt(env, id))?.text || id));
  }
  return {
    player: { ...player, banned: Boolean(player.banned), paused: Boolean(player.paused) },
    today: loaded?.today ?? null,
    epoch: EPOCH,
    tiers: TIERS.map((tier) => ({ name: tier.name, color: tier.color })),
    scoreMax: SCORE_MAX,
    messageMax: MESSAGE_MAX,
    runs: list,
    prompts,
    messages: rows(messages),
    feedback: rows(feedback),
    shop: { flakes: rows(flakes)[0]?.n ?? 0, owned: rows(owned), look: parseJSON(player.look) || {} },
    warnings: rows(warnings).map((row) => ({ ...row, quiet: Boolean(row.quiet), took: row.took ? parseJSON(row.took) : null })),
  };
}

// A warning, and whatever's taken back with it, in one go so it all happens or none of it does.
// The game shows the reason until they tap I understand, with what was taken; a quiet one isn't
// shown, so it's a note for the admin. Taken items come off the look, and they can buy a taken item
// again but the Flakes it cost stay spent. An earned badge stays gone even though the shop would
// give it again (the `taken` row, checked in shop.js). Flakes can't go below none.
async function warnPlayer(env, { id, reason, items, flakes, quiet }) {
  const clean = reason.trim().slice(0, MESSAGE_MAX);
  if (!clean) return { error: quiet ? 'Write a note saying why, for your own records.' : 'Write what the warning is for. They’ll read it.' };
  const { found, error } = await findPlayer(env, { id }, 'id, name, look');
  if (error) return { error };
  const db = env.DB;
  const [ownedRows, balanceRow] = await db.batch([
    db.prepare('SELECT item, how, at FROM owned WHERE player = ?1').bind(found.id),
    db.prepare('SELECT COALESCE(SUM(amount), 0) AS n FROM flakes WHERE player = ?1').bind(found.id),
  ]);
  const owned = new Map(ownedRows.results.map((row) => [row.item, row]));
  const missing = items.filter((item) => !owned.has(item));
  if (missing.length) return { error: `${found.name} doesn’t have ${missing.join(', ')} any more. Refresh and look again.` };
  const balance = Math.max(0, balanceRow.results[0].n);
  if (flakes > balance) return { error: `${found.name} only has ${balance} Flakes, so you can take up to ${balance}.` };
  const now = Date.now();
  const took = items.length || flakes ? JSON.stringify({ items, flakes }) : null;
  // The new warning's id, inside the same batch (player and time pick it out).
  const warning = '(SELECT id FROM warnings WHERE player = ?1 AND at = ?2 ORDER BY id DESC LIMIT 1)';
  const statements = [
    db.prepare('INSERT INTO warnings (player, reason, took, quiet, at) VALUES (?1, ?2, ?3, ?4, ?5)').bind(found.id, clean, took, quiet ? 1 : 0, now),
  ];
  for (const item of items) {
    const row = owned.get(item);
    statements.push(
      db.prepare(`INSERT OR REPLACE INTO taken (player, item, how, had_at, warning, at) VALUES (?1, ?3, ?4, ?5, ${warning}, ?2)`).bind(found.id, now, item, row.how, row.at),
      db.prepare('DELETE FROM owned WHERE player = ?1 AND item = ?2').bind(found.id, item),
    );
    if (row.how === 'buy') {
      statements.push(db.prepare(`UPDATE flakes SET why = 'taken:' || ${warning} || ':' || ?3 WHERE player = ?1 AND why = 'buy:' || ?3`).bind(found.id, now, item));
    }
  }
  if (flakes) {
    statements.push(db.prepare(`INSERT INTO flakes (player, why, amount, at) VALUES (?1, 'take:' || ${warning}, ?3, ?2)`).bind(found.id, now, -flakes));
  }
  const look = parseJSON(found.look || '{}') || {};
  const wearing = Object.keys(look).filter((slot) => items.includes(`${slot}:${look[slot]}`));
  if (wearing.length) {
    for (const slot of wearing) delete look[slot];
    statements.push(db.prepare('UPDATE players SET look = ?2 WHERE id = ?1').bind(found.id, JSON.stringify(look)));
  }
  await db.batch(statements);
  const made = await db.prepare(`SELECT id FROM warnings WHERE player = ?1 AND at = ?2 ORDER BY id DESC LIMIT 1`).bind(found.id, now).first();
  return { name: found.name, id: made?.id ?? null, quiet };
}

// Undoing a warning: whatever it took comes back, and if they haven't seen it yet it never shows.
// An item they've got again since (bought it again, say) stays as it is, and the Flakes the first
// one cost come back instead, so they haven't paid twice.
async function undoWarning(env, id) {
  const db = env.DB;
  const row = await db.prepare('SELECT w.player, w.quiet, w.seen_at, w.undone_at, p.name FROM warnings w JOIN players p ON p.id = w.player WHERE w.id = ?1')
    .bind(id).first();
  if (!row) return { error: 'That warning isn’t there any more. Refresh and look again.' };
  if (row.undone_at) return { error: 'That warning is already undone.' };
  const [takenRows, ownedRows] = await db.batch([
    db.prepare('SELECT item, how, had_at FROM taken WHERE player = ?1 AND warning = ?2').bind(row.player, id),
    db.prepare('SELECT item FROM owned WHERE player = ?1').bind(row.player),
  ]);
  const has = new Set(ownedRows.results.map((each) => each.item));
  const statements = [
    db.prepare('UPDATE warnings SET undone_at = ?2 WHERE id = ?1 AND undone_at IS NULL').bind(id, Date.now()),
    db.prepare('DELETE FROM flakes WHERE player = ?1 AND why = ?2').bind(row.player, `take:${id}`),
  ];
  for (const each of takenRows.results) {
    const spent = `taken:${id}:${each.item}`;
    statements.push(db.prepare('DELETE FROM taken WHERE player = ?1 AND item = ?2 AND warning = ?3').bind(row.player, each.item, id));
    if (has.has(each.item)) {
      if (each.how === 'buy') statements.push(db.prepare('DELETE FROM flakes WHERE player = ?1 AND why = ?2').bind(row.player, spent));
      continue;
    }
    statements.push(db.prepare('INSERT OR IGNORE INTO owned (player, item, how, at) VALUES (?1, ?2, ?3, ?4)').bind(row.player, each.item, each.how, each.had_at));
    if (each.how === 'buy') statements.push(db.prepare('UPDATE OR IGNORE flakes SET why = ?3 WHERE player = ?1 AND why = ?2').bind(row.player, spent, `buy:${each.item}`));
  }
  await db.batch(statements);
  return { name: row.name, seen: Boolean(row.seen_at), quiet: Boolean(row.quiet) };
}

// A message for one player, shown once in their game the next time it opens (ranked.js, "messages").
async function sendMessage(env, id, text) {
  const clean = text.trim().slice(0, MESSAGE_MAX);
  if (!clean) return { error: 'Write the message first.' };
  const { found, error } = await findPlayer(env, { id });
  if (error) return { error };
  await env.DB.prepare('INSERT INTO messages (player, text, at) VALUES (?1, ?2, ?3)').bind(found.id, clean, Date.now()).run();
  return { name: found.name };
}

// A thank-you for helpful feedback. Only feedback with the player's name on it can be thanked, and
// each piece only once (`thanked` is set first, so a second tap does nothing). The first thanks
// gives the Message in a Bottle badge; every one pays THANKS_FLAKES, and their game says so once.
async function thankFeedback(env, id) {
  const row = await env.DB.prepare(`SELECT f.player, f.thanked, p.name FROM feedback f LEFT JOIN players p ON p.id = f.player
    WHERE f.id = ?1`).bind(id).first();
  if (!row) return { error: 'That feedback isn’t there any more. Refresh and look again.' };
  if (!row.player || !row.name) return { error: 'That feedback was sent without a name, so there’s nobody to thank.' };
  if (row.thanked) return { error: `You already thanked ${row.name} for that one.` };
  const now = Date.now();
  const marked = await env.DB.prepare('UPDATE feedback SET thanked = ?2 WHERE id = ?1 AND thanked IS NULL').bind(id, now).run();
  if (!marked.meta.changes) return { error: `You already thanked ${row.name} for that one.` };
  const first = !(await env.DB.prepare('SELECT 1 FROM owned WHERE player = ?1 AND item = ?2').bind(row.player, THANKS_BADGE).first());
  const text = first
    ? `Thanks for your feedback! It helped make Fihllion better. You got the Message in a Bottle badge and ${THANKS_FLAKES} Flakes.`
    : `Thanks again for your feedback! It helped make Fihllion better. Here are ${THANKS_FLAKES} more Flakes.`;
  await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO owned (player, item, how, at) VALUES (?1, ?2, 'gift', ?3)").bind(row.player, THANKS_BADGE, now),
    env.DB.prepare('INSERT OR IGNORE INTO flakes (player, why, amount, at) VALUES (?1, ?2, ?3, ?4)').bind(row.player, `thanks:${id}`, THANKS_FLAKES, now),
    env.DB.prepare('INSERT INTO messages (player, text, at) VALUES (?1, ?2, ?3)').bind(row.player, text, now),
  ]);
  return { name: row.name, first, flakes: THANKS_FLAKES };
}

// Off the boards without a ban, like node admin.mjs pause: ranked is locked and the game says it's
// paused, but they keep everything else. Unpausing puts them back with their scores.
async function setPaused(env, id, paused) {
  const { found, error } = await findPlayer(env, { id });
  if (error) return { error };
  await env.DB.prepare('UPDATE players SET paused = ?2 WHERE id = ?1').bind(found.id, paused ? 1 : 0).run();
  return { name: found.name, paused };
}

// A run's score changed by hand, like halving a run with looked-up answers. The score before the first
// change is kept (score_was) so it can be put back; putting it back clears it. Only a finished run,
// or one from an earlier day, so a run still in play can't add to a changed score.
async function setScore(env, id, day, score) {
  const run = await env.DB.prepare('SELECT r.score, r.score_was, r.finished, p.name FROM runs r JOIN players p ON p.id = r.player WHERE r.player = ?1 AND r.day = ?2')
    .bind(id, day).first();
  if (!run) return { error: 'That run isn’t there. Refresh and look again.' };
  const loaded = await loadCalendar(env);
  if (!run.finished && day >= (loaded?.today ?? Infinity)) return { error: 'That run isn’t finished yet. Change it once it is.' };
  const first = run.score_was ?? run.score;
  const was = score === first ? null : first;
  await env.DB.prepare('UPDATE runs SET score = ?3, score_was = ?4 WHERE player = ?1 AND day = ?2').bind(id, day, score, was).run();
  return { name: run.name, day, score, was };
}

// The same change as node admin.mjs anon: an anonymous name the player sees next time they open the game.
async function makeAnonymous(env, data) {
  const { found, error } = await findPlayer(env, data);
  if (error) return { error };
  for (let i = 0; i < 8; i += 1) {
    const anon = anonName(i);
    const taken = await env.DB.prepare('SELECT 1 FROM players WHERE name_key = ?1').bind(anon.toLowerCase()).first();
    if (taken) continue;
    await env.DB.prepare(`UPDATE players SET name = ?2, name_key = ?3, name_kind = 'anon', name_before = COALESCE(name_before, name),
      name_at = ?4, rename_offer = 0 WHERE id = ?1`).bind(found.id, anon, anon.toLowerCase(), Date.now()).run();
    return { was: found.name, name: anon };
  }
  return { error: 'Couldn’t find a free anonymous name. Try again.' };
}

// A ban from the dashboard, the same as node admin.mjs ban: Endless only, off every board, until it
// ends or is lifted. A new ban starts with no appeal. Banning someone who's already banned only
// changes how long it lasts, so an appeal they've sent still waits. Their Daily for today comes off
// the boards for good, even once the ban is lifted (removeToday in ranked.js).
async function banPlayer(env, { id, name }, hours) {
  if (!Number.isInteger(id) && !name.trim()) return { error: 'Type the name of the player to ban.' };
  const { found, error } = await findPlayer(env, Number.isInteger(id) ? { id } : { name }, `id, name, (${STILL_BANNED}) AS still`);
  if (error) return { error };
  const until = hours ? Date.now() + hours * 3600000 : null;
  const removed = await removeToday(env, found.id);
  await env.DB.prepare(found.still
    ? 'UPDATE players SET banned_until = ?2 WHERE id = ?1'
    : 'UPDATE players SET banned = 1, banned_until = ?2, appeal = NULL, appeal_at = NULL, appeal_state = NULL, appeal_reply = NULL WHERE id = ?1')
    .bind(found.id, until).run();
  return { name: found.name, until, already: Boolean(found.still), removed };
}

// Lifting a ban from the dashboard's list, the same as node admin.mjs unban: back on the boards with
// their scores. An appeal that was waiting counts as answered, so the game says it went through.
async function unbanPlayer(env, id) {
  const found = await env.DB.prepare(`SELECT id, name FROM players WHERE id = ?1 AND ${STILL_BANNED}`).bind(id).first();
  if (!found) return { error: 'That player isn’t banned any more. Refresh and look again.' };
  await env.DB.prepare(`UPDATE players SET banned = 0, banned_until = NULL,
    appeal_state = CASE WHEN appeal_state = 'waiting' THEN 'yes' ELSE appeal_state END WHERE id = ?1`).bind(id).run();
  return { name: found.name };
}
