// Ranked mode admin, run from this PC with the Wrangler login that deploys the Worker.
// Most of what these show is also on the dashboard, /admin on the Worker, for a phone (README, "Dashboard").
// There's no admin password on the server: these commands talk to the database directly.
//
//   node admin.mjs board [day]     today's board (or that day's), with flags for left-the-tab questions
//   node admin.mjs answers <name> [day]   what that player answered on their latest ranked run (or that day's)
//   node admin.mjs feedback [days] what players sent from the feedback box in the last 7 days (or that many)
//   node admin.mjs poll            results of the poll in js/poll.js
//   node admin.mjs referee [days]  the AI referee's calls, units and failures per day, when it ran out, and
//                                  how many checks the PC referee (pc-referee/) answered
//   node admin.mjs ban <name> [24h|3d]   the player can only play Endless: off every board, no Daily, Archive,
//                                  feedback or poll; they see they're banned and can appeal from the game.
//                                  With a length (hours or days), the ban ends by itself and they see when.
//                                  Their Daily for today comes off the boards for good, even once it's lifted.
//   node admin.mjs unban <name>    (also answers a waiting appeal: the ban is lifted)
//   node admin.mjs appeals         who's banned, and what each banned player wrote in an appeal
//   node admin.mjs pause <name>    keep a nickname off the boards and out of ranked for now; it keeps its scores
//   node admin.mjs unpause <name>
//   node admin.mjs offer-rename <name> [name...]   next time they open the game, offer a one-time nickname change
//   node admin.mjs force-rename <name>   off the boards until they pick a new nickname; scores move to the new one
//   node admin.mjs cancel-rename <name>
//   node admin.mjs names           who put in their real name (newest first, with what they were before),
//                                  who went anonymous, and who hasn't answered the name question yet
//   node admin.mjs anon <name> [name...]   change a name that isn't a real name to an anonymous one ("anonymous"
//                                  and a few numbers); the player sees it next time they open the game
//   node admin.mjs requests        names players asked for from the leaderboard, waiting for an answer
//   node admin.mjs approve-name <name> [name...]   give each of these players the name they asked for (use
//                                  the name they have now); they see it next time they open the game
//   node admin.mjs deny-name <name> [name...]      turn their request down; they keep their name and can ask again
//   node admin.mjs gift <name> <item> <item> [...] [--note "text"]   a gift: the game shows them these shop items
//                                  (like skin:galaxy hat:propeller) next time it opens, and they keep one.
//                                  The note shows above the choices instead of "From Fihllion, for free."
//   node admin.mjs gifts           the latest gifts, and what each player picked
//   node admin.mjs thank <#>       thank a player for that feedback (its # from the feedback list), like Thank them on
//                                  the dashboard: 100 Flakes, the Message in a Bottle badge the first time, and a note
//   add --local to any of them to use the test database on this PC instead of the live one
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { TIERS, makeCalendar, parsePrompts, mountainToday } from '../js/content.js';
import { POLL, pollOpen } from '../js/poll.js';
import { anonName, STILL_BANNED } from './src/ranked.js';
import { ITEM, forSale } from '../js/shop.js';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const local = args.includes('--local');
const [command, value, extra] = args.filter((arg) => arg !== '--local');
const names = args.filter((arg) => arg !== '--local').slice(1);

function sql(query) {
  const wrangler = join(here, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
  const where = local ? ['--local', '--persist-to', join(here, '.wrangler', 'state')] : ['--remote'];
  const out = execFileSync(process.execPath, [wrangler, 'd1', 'execute', 'fihllion', ...where, '--json', '--command', query], { cwd: here, encoding: 'utf8' });
  return JSON.parse(out)[0].results;
}

// Nicknames are letters and numbers only, so they're safe to put in a query once checked.
function nameKey(name) {
  if (!/^[A-Za-z0-9]{3,16}$/.test(name || '')) throw new Error('Give a nickname: 3-16 letters or numbers.');
  return name.toLowerCase();
}

if (command === 'board') {
  const day = value ? Number(value) : null;
  const dayClause = day ? `r.day = ${Math.floor(day)}` : 'r.day = (SELECT MAX(day) FROM runs)';
  const rows = sql(`SELECT r.day, p.name, r.score, json_array_length(r.rounds) AS answered, r.flags, p.banned
    FROM runs r JOIN players p ON p.id = r.player WHERE ${dayClause} ORDER BY r.score DESC`);
  console.table(rows);
} else if (command === 'ban' || command === 'unban') {
  const key = nameKey(value);
  const found = sql(`SELECT name FROM players WHERE name_key = '${key}'`);
  if (!found.length) throw new Error(`No player called ${value}.`);
  // How long: "24h" or "3d" ends the ban by itself; nothing means until it's lifted.
  const length = command === 'ban' && extra ? /^(\d+)([hd])$/.exec(extra) : null;
  if (command === 'ban' && extra && !length) throw new Error('Give the length as hours or days, like 24h or 3d.');
  const until = length ? Date.now() + Number(length[1]) * (length[2] === 'd' ? 86400000 : 3600000) : null;
  // A ban takes their Daily for today off the boards for good, the same as the dashboard's (removeToday in
  // src/ranked.js): the run moves to removed_runs and the Flakes it paid go with it.
  let removed = '';
  if (command === 'ban') {
    const today = makeCalendar(JSON.parse(readFileSync(join(here, '..', 'data', 'schedule.json'), 'utf8'))).dayNumber(mountainToday());
    const player = `(SELECT id FROM players WHERE name_key = '${key}')`;
    const [run] = sql(`SELECT score FROM runs WHERE player = ${player} AND day = ${today}`);
    if (run) {
      sql(`INSERT OR REPLACE INTO removed_runs (player, day, rounds, score, score_was, flags, finished, removed)
          SELECT player, day, rounds, score, score_was, flags, finished, ${Date.now()} FROM runs WHERE player = ${player} AND day = ${today};
        DELETE FROM runs WHERE player = ${player} AND day = ${today};
        DELETE FROM flakes WHERE player = ${player} AND why = 'run:${today}'`);
      removed = ` Their Daily for today (${run.score}) is off the board for good.`;
    }
  }
  // A new ban starts with no appeal; lifting one answers an appeal that's waiting.
  sql(command === 'ban'
    ? `UPDATE players SET banned = 1, banned_until = ${until ?? 'NULL'}, appeal = NULL, appeal_at = NULL, appeal_state = NULL, appeal_reply = NULL WHERE name_key = '${key}'`
    : `UPDATE players SET banned = 0, banned_until = NULL, appeal_state = CASE WHEN appeal_state = 'waiting' THEN 'yes' ELSE appeal_state END WHERE name_key = '${key}'`);
  const ends = until ? `, until ${new Date(until).toLocaleString('en-US', { timeZone: 'America/Denver', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} MT` : '';
  console.log(`${found[0].name} ${command === 'ban' ? `is banned${ends}: Endless only, off every board, and they can appeal from the game` : 'is back on the boards'}.${removed}`);
} else if (['pause', 'unpause', 'offer-rename', 'force-rename', 'cancel-rename'].includes(command)) {
  if (!names.length) throw new Error('Give at least one nickname.');
  const set = {
    pause: 'paused = 1',
    unpause: 'paused = 0',
    'offer-rename': 'rename_offer = 1',
    'force-rename': 'rename_offer = 2',
    'cancel-rename': 'rename_offer = 0',
  }[command];
  const said = {
    pause: 'is off the boards and can’t play ranked for now',
    unpause: 'can play ranked again and is back on the boards',
    'offer-rename': 'will be offered a new nickname next time they open the game',
    'force-rename': 'is off the boards until they pick a new nickname',
    'cancel-rename': 'won’t be asked to change nickname',
  }[command];
  for (const name of names) {
    const key = nameKey(name);
    const found = sql(`SELECT name FROM players WHERE name_key = '${key}'`);
    if (!found.length) {
      console.log(`No player called ${name}.`);
      continue;
    }
    sql(`UPDATE players SET ${set} WHERE name_key = '${key}'`);
    console.log(`${found[0].name} ${said}.`);
  }
} else if (command === 'names') {
  const mt = (ms) => (ms ? new Date(ms).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
  const rows = sql(`SELECT p.name, p.name_before, p.name_kind, p.name_at, p.banned, (SELECT MAX(day) FROM runs WHERE player = p.id) AS last_day
    FROM players p ORDER BY p.name_at DESC, p.id DESC`);
  const own = rows.filter((row) => row.name_kind === 'own' && !row.banned);
  const anon = rows.filter((row) => row.name_kind === 'anon' && !row.banned);
  const waiting = rows.filter((row) => !row.name_kind && !row.banned).sort((a, b) => (b.last_day ?? 0) - (a.last_day ?? 0));
  console.log(`${own.length} put in their name, ${anon.length} went anonymous, ${waiting.length} haven't answered yet.`);
  console.log('\nTheir own name, newest first. Make one anonymous with: node admin.mjs anon <name>');
  console.table(own.map((row) => ({
    name: row.name,
    before: row.name_before == null ? '(new player)' : row.name_before === row.name ? '(kept it)' : row.name_before,
    when: mt(row.name_at),
  })));
  if (anon.length) console.log(`\nAnonymous: ${anon.map((row) => (row.name_before ? `${row.name} (was ${row.name_before})` : row.name)).join(', ')}`);
  if (waiting.length) console.log(`\nHaven't answered yet, with their last ranked day: ${waiting.map((row) => `${row.name} (${row.last_day ?? 'none'})`).join(', ')}`);
} else if (command === 'appeals') {
  const mt = (ms) => (ms ? new Date(ms).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
  const rows = sql(`SELECT name, appeal, appeal_at, appeal_state, banned_until FROM players WHERE ${STILL_BANNED} ORDER BY appeal_state = 'waiting' DESC, appeal_at, name`);
  if (!rows.length) console.log('Nobody is banned.');
  else {
    console.log('Lift a ban with node admin.mjs unban <name>, or answer on the dashboard.');
    for (const row of rows) {
      const state = { waiting: `appealed ${mt(row.appeal_at)}`, no: 'appeal turned down' }[row.appeal_state] || 'no appeal';
      const ends = row.banned_until ? ` · until ${mt(row.banned_until)}` : '';
      console.log(`\n${row.name}${ends} · ${state}${row.appeal_state === 'waiting' ? `\n  ${row.appeal.replace(/\n/g, '\n  ')}` : ''}`);
    }
  }
} else if (command === 'requests') {
  const mt = (ms) => (ms ? new Date(ms).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
  const rows = sql(`SELECT name, name_before, name_request, name_request_at, paused FROM players
    WHERE name_request IS NOT NULL AND name_request_no = 0 AND NOT banned ORDER BY name_request_at`);
  if (!rows.length) console.log('No name requests waiting.');
  else {
    console.log(`${rows.length} waiting. Answer with: node admin.mjs approve-name <name now>  or  deny-name <name now>`);
    console.table(rows.map((row) => ({
      'name now': row.name,
      'asked for': row.name_request,
      was: row.name_before && row.name_before !== row.name ? row.name_before : '',
      asked: mt(row.name_request_at),
      ...(row.paused ? { paused: 'yes' } : {}),
    })));
  }
} else if (command === 'approve-name' || command === 'deny-name') {
  if (!names.length) throw new Error('Give at least one name: the one they have now.');
  for (const name of names) {
    const key = nameKey(name);
    const [found] = sql(`SELECT id, name, name_request FROM players WHERE name_key = '${key}' AND name_request IS NOT NULL AND name_request_no = 0`);
    if (!found) {
      console.log(`${name} has no name request waiting.`);
      continue;
    }
    // The request passed the same name rules as a new player's when it was made, so it's letters and
    // numbers only; checked again before it goes into a query.
    const asked = found.name_request;
    if (!/^[A-Za-z0-9]{3,16}$/.test(asked)) throw new Error(`Unexpected request: ${asked}`);
    if (command === 'deny-name') {
      sql(`UPDATE players SET name_request_no = 1 WHERE id = ${found.id}`);
      console.log(`Turned down ${asked} for ${found.name}. They keep ${found.name} and can ask again.`);
      continue;
    }
    if (sql(`SELECT 1 FROM players WHERE name_key = '${asked.toLowerCase()}' AND id != ${found.id}`).length) {
      console.log(`Someone else has ${asked} now, so ${found.name} can't have it. Turn it down with: node admin.mjs deny-name ${found.name}`);
      continue;
    }
    sql(`UPDATE players SET name = name_request, name_key = lower(name_request), name_kind = 'own', name_before = COALESCE(name_before, name),
      name_at = ${Date.now()}, rename_offer = 0, name_request = NULL, name_request_at = NULL, name_request_no = 0 WHERE id = ${found.id}`);
    console.log(`${found.name} is ${asked} now. They'll see it next time they open the game.`);
  }
} else if (command === 'anon') {
  if (!names.length) throw new Error('Give at least one name.');
  const taken = new Set(sql("SELECT name_key FROM players WHERE name_key LIKE 'anon%'").map((row) => row.name_key));
  for (const name of names) {
    const key = nameKey(name);
    const found = sql(`SELECT name FROM players WHERE name_key = '${key}'`);
    if (!found.length) {
      console.log(`No player called ${name}.`);
      continue;
    }
    let anon;
    let attempt = 0;
    do anon = anonName(attempt++); while (taken.has(anon.toLowerCase()));
    taken.add(anon.toLowerCase());
    sql(`UPDATE players SET name = '${anon}', name_key = '${anon.toLowerCase()}', name_kind = 'anon', name_before = COALESCE(name_before, name),
      name_at = ${Date.now()}, rename_offer = 0 WHERE name_key = '${key}'`);
    console.log(`${found[0].name} is ${anon} now. They'll see it next time they open the game.`);
  }
} else if (command === 'answers') {
  const key = nameKey(value);
  const dayClause = extra ? `AND r.day = ${Math.floor(Number(extra))}` : '';
  const [run] = sql(`SELECT p.name, r.day, r.rounds, r.score, r.flags FROM runs r JOIN players p ON p.id = r.player
    WHERE p.name_key = '${key}' ${dayClause} ORDER BY r.day DESC LIMIT 1`);
  if (!run) throw new Error(`No ranked run for ${value}${extra ? ` on day ${extra}` : ''}.`);
  // Prompt text comes from this copy of the site's data, which matches the live site once it's pushed.
  const data = join(here, '..', 'data');
  const index = JSON.parse(readFileSync(join(data, 'index.json'), 'utf8'));
  const ids = makeCalendar(JSON.parse(readFileSync(join(data, 'schedule.json'), 'utf8'))).idsFor(run.day);
  const promptText = (id) => {
    const entry = index.prompts.find(([pid]) => pid === id);
    const file = entry && index.files[entry[1]];
    if (!file) return id;
    return parsePrompts(readFileSync(join(data, file.path), 'utf8'), file.category).find((p) => p.id === id)?.text || id;
  };
  const rows = JSON.parse(run.rounds).map((round, i) => ({
    prompt: promptText(ids[i]),
    answer: round.tier >= 0 ? round.name ?? '(not saved)' : '',
    typed: round.typed ?? '',
    result: round.tier >= 0 ? `${TIERS[round.tier].name}, ${round.pts}${round.ref ? ' (referee)' : ''}` : round.flag ? 'Left the tab, 0' : 'No answer, 0',
  }));
  console.log(`${run.name}, day ${run.day}: ${run.score} points${run.flags ? `, ${run.flags} flagged` : ''}.`);
  console.table(rows);
} else if (command === 'feedback') {
  const days = value ? Math.max(1, Math.floor(Number(value)) || 7) : 7;
  const rows = sql(`SELECT f.id, f.thanked, f.at, f.text, f.device, f.place, p.name FROM feedback f LEFT JOIN players p ON p.id = f.player
    WHERE f.at > ${Date.now() - days * 86400000} ORDER BY f.at`);
  if (!rows.length) console.log(`No feedback in the last ${days} days.`);
  for (const row of rows) {
    const when = new Date(row.at).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    const about = [`#${row.id}`, when, row.name || 'no nickname', row.device, row.place, row.thanked ? 'thanked' : ''].filter(Boolean).join(' · ');
    console.log(`${about}\n  ${row.text.replace(/\n/g, '\n  ')}\n`);
  }
  console.log(`${rows.length} in the last ${days} days.`);
} else if (command === 'poll') {
  if (!POLL || !/^[a-z0-9-]+$/.test(POLL.id)) throw new Error('No poll in js/poll.js.');
  const rows = sql(`SELECT choice, named, device, COUNT(*) AS n FROM poll_votes WHERE poll = '${POLL.id}' GROUP BY choice, named, device`);
  const total = rows.reduce((sum, row) => sum + row.n, 0);
  const sum = (test) => rows.filter(test).reduce((s, row) => s + row.n, 0);
  console.log(`${POLL.title}, ${pollOpen() ? `open until ${POLL.closesSaid}` : 'closed'}: ${POLL.question}`);
  console.table(POLL.options.map((option) => {
    const votes = sum((row) => row.choice === option.id);
    return {
      option: option.label,
      votes,
      share: total ? `${Math.round((votes / total) * 100)}%` : '-',
      'with a nickname': sum((row) => row.choice === option.id && row.named),
      'no nickname': sum((row) => row.choice === option.id && !row.named),
      computer: sum((row) => row.choice === option.id && row.device === 'computer'),
      phone: sum((row) => row.choice === option.id && row.device === 'phone'),
    };
  }));
  console.log(`${total} ${total === 1 ? 'vote' : 'votes'}.`);
} else if (command === 'referee') {
  const days = value ? Math.max(1, Math.floor(Number(value)) || 7) : 7;
  // ai_calls counts by UTC day (it resets at 5 PM Mountain Time), numbered like the game's days.
  const mt = (ms) => (ms ? new Date(ms).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
  const rows = sql(`SELECT day, n, units, failed, pc, pc_failed, practice_out_at, ranked_out_at FROM ai_calls ORDER BY day DESC LIMIT ${days}`);
  console.log('AI referee by UTC day (each one runs 5 PM to 5 PM Mountain Time):');
  console.table(rows.map((row) => ({
    day: row.day,
    calls: row.n,
    units: Math.round(row.units),
    failed: row.failed,
    'your PC answered': row.pc,
    'your PC failed': row.pc_failed,
    'practice ran out': mt(row.practice_out_at),
    'ranked ran out': mt(row.ranked_out_at),
  })));
  const since = Date.now() - days * 86400000;
  const kinds = sql(`SELECT kind, COUNT(*) AS n FROM ai_failures WHERE at > ${since} GROUP BY kind ORDER BY n DESC`);
  if (!kinds.length) {
    console.log(`No failed calls recorded in the last ${days} days.`);
  } else {
    console.log('Failed calls recorded (up to 200 a day):', kinds.map((k) => `${k.kind} ${k.n}`).join(', '));
    const common = sql(`SELECT kind, substr(detail, 1, 120) AS detail, COUNT(*) AS n FROM ai_failures WHERE at > ${since}
      GROUP BY kind, substr(detail, 1, 120) ORDER BY n DESC LIMIT 8`);
    console.table(common);
  }
} else if (command === 'gift') {
  // The player and the items, with the note (and its text) taken out first.
  const rest = args.filter((arg) => arg !== '--local').slice(1);
  const at = rest.indexOf('--note');
  const note = at >= 0 ? (rest[at + 1] || '').trim() : '';
  if (at >= 0) rest.splice(at, 2);
  const [who, ...keys] = rest;
  const key = nameKey(who);
  const [found] = sql(`SELECT id, name FROM players WHERE name_key = '${key}'`);
  if (!found) throw new Error(`No player called ${who}.`);
  const notSold = keys.filter((item) => !ITEM.has(item) || !forSale(ITEM.get(item)));
  if (!keys.length || notSold.length) throw new Error(`Give items from the shop, like skin:galaxy hat:propeller${notSold.length ? ` (not shop items: ${notSold.join(', ')})` : ''}.`);
  if (note.length > 200) throw new Error('Keep the note to 200 characters.');
  const have = new Set(sql(`SELECT item FROM owned WHERE player = ${found.id}`).map((row) => row.item));
  const items = [...new Set(keys)].filter((item) => !have.has(item));
  const already = keys.filter((item) => have.has(item));
  if (already.length) console.log(`${found.name} already has ${already.join(', ')}, so it's left out.`);
  if (!items.length) throw new Error('Nothing left to offer.');
  const waiting = sql(`SELECT COUNT(*) AS n FROM gifts WHERE player = ${found.id} AND picked IS NULL`)[0].n;
  // Item keys are letters and a colon only (checked above), so they're safe in the query; the note's quotes are doubled.
  sql(`INSERT INTO gifts (player, items, note, at) VALUES (${found.id}, '${JSON.stringify(items)}', ${note ? `'${note.replace(/'/g, "''")}'` : 'NULL'}, ${Date.now()})`);
  console.log(`${found.name} gets to pick one of: ${items.join(', ')}. The game shows it next time they open it.`
    + (waiting ? ` They have ${waiting} older gift${waiting === 1 ? '' : 's'} waiting, which show first.` : ''));
} else if (command === 'gifts') {
  const when = (ms) => (ms ? new Date(ms).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
  const rows =sql(`SELECT p.name, g.items, g.note, g.at, g.picked, g.picked_at FROM gifts g JOIN players p ON p.id = g.player ORDER BY g.at DESC LIMIT 30`);
  if (!rows.length) console.log('No gifts yet.');
  for (const row of rows) {
    console.log(`${row.name} · ${when(row.at)} · ${JSON.parse(row.items).join(', ')}${row.note ? ` · "${row.note}"` : ''}`);
    console.log(`    ${row.picked ? `kept ${row.picked} (${when(row.picked_at)})` : 'not picked yet'}`);
  }
} else if (command === 'thank') {
  // The same as POST /admin/thank (thankFeedback in src/dashboard.js); keep the two alike.
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new Error('Give the feedback’s number, like: node admin.mjs thank 38');
  const [row] = sql(`SELECT f.player, f.thanked, p.name FROM feedback f LEFT JOIN players p ON p.id = f.player WHERE f.id = ${id}`);
  if (!row) throw new Error(`No feedback #${id}.`);
  if (!row.player || !row.name) throw new Error('That feedback was sent without a name, so there’s nobody to thank.');
  if (row.thanked) throw new Error(`${row.name} was already thanked for #${id}.`);
  const flakes = 100;
  const first = !sql(`SELECT 1 AS y FROM owned WHERE player = ${row.player} AND item = 'badge:bottle'`).length;
  const text = first
    ? `Thanks for your feedback! It helped make Fihllion better. You got the Message in a Bottle badge and ${flakes} Flakes.`
    : `Thanks again for your feedback! It helped make Fihllion better. Here are ${flakes} more Flakes.`;
  const now = Date.now();
  // Every statement waits on the feedback still being unthanked, so running it twice does nothing.
  const open = `EXISTS (SELECT 1 FROM feedback WHERE id = ${id} AND thanked IS NULL)`;
  sql(`INSERT OR IGNORE INTO owned (player, item, how, at) SELECT ${row.player}, 'badge:bottle', 'gift', ${now} WHERE ${open};
    INSERT OR IGNORE INTO flakes (player, why, amount, at) SELECT ${row.player}, 'thanks:${id}', ${flakes}, ${now} WHERE ${open};
    INSERT INTO messages (player, text, at) SELECT ${row.player}, '${text.replace(/'/g, "''")}', ${now} WHERE ${open};
    UPDATE feedback SET thanked = ${now} WHERE id = ${id} AND thanked IS NULL`);
  console.log(`Thanked ${row.name} for #${id}: ${flakes} Flakes${first ? ' and the Message in a Bottle badge' : ''}. They'll see it next time they open the game.`);
} else {
  console.log('Use: node admin.mjs board [day] | answers <name> [day] | feedback [days] | poll | referee [days] | ban | unban | pause | unpause <name> | names | anon <name> | requests | approve-name | deny-name <name>');
  console.log('     | offer-rename <name> [name...] | force-rename | cancel-rename <name> | names | anon <name> [name...]');
  console.log('     | gift <name> <item> <item> [--note "text"] | gifts | thank <feedback #>  [--local]');
}
