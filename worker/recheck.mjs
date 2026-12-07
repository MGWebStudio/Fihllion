// A second look at the referee's saved "no" rulings, on this PC's referee (free), most-typed first.
//
// A "no" is kept for good: the next player who types the same thing gets it without the referee
// being asked again. Some were wrong (Cooper Flagg, Dec 2026: the model thought he hadn't played
// yet, and misspellings found nothing on Wikipedia), so this asks again:
//   1. Skips what's settled some other way now (on the list, against a spelling rule, too vague),
//      word prompts (nothing on Wikipedia to check against) and answers with no Wikipedia title
//      spelled close to them.
//   2. Asks the referee the way the game does now (typo-tolerant search, today's date when it
//      matters), about a second a check. This pass goes through every ruling first.
//   3. Then asks once more about what's still no, with the first sentence of each Wikipedia article
//      and time to think (5 to 70 seconds a check, so this takes several nights).
// Nothing in the game changes until --apply. Results go to .recheck/, which has players' answers
// in it: it's ignored by git, never commit it.
//
//   node recheck.mjs [--fast-only | --second-only] [--limit N] [--start 22:30]
//                    [--until 06:45]                 run (picks up where it stopped)
//   node recheck.mjs --report                        list the answers it would count
//   node recheck.mjs --apply [--except 3,17] [--dry] count them in the live game
//                    [--name 149=Boog]               ...under a corrected name
//
// It needs Ollama running with the PC referee's model, and shares it with the live PC referee. The
// quick pass barely slows that down; the second looks would, so run them when few people are
// playing: --start waits until then and --until stops (Mountain Time).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { parsePrompts, TIERS } from '../js/content.js';
import { buildIndex, findAnswer } from '../js/match.js';
import { breaksRule, ruleFor } from '../js/rules.js';
import { describedAnswer, tooVague, finalRuling, refereeMessages, todayLine, FAME_TIER, SUSPICIOUS, MAX_NAME } from './src/shared.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const OUT = join(here, '.recheck');
const ROWS = join(OUT, 'rows.json');
const RESULTS = join(OUT, 'results.jsonl');
const REPORT = join(OUT, 'report.md');

const MODEL = 'qwen3:30b-a3b'; // the PC referee's model (pc-referee/pc-referee.mjs)
const OLLAMA = 'http://127.0.0.1:11434';
const AGENT = 'FihllionReferee/1.0 (https://mgwebstudio.github.io/Fihllion/)';
const MIN_TRIES = 2; // rulings at least this many players ran into
const PAGE = 2000;
const VERDICT = {
  type: 'object',
  properties: { valid: { type: 'boolean' }, name: { type: 'string' }, fame: { type: 'integer', enum: [1, 2, 3] } },
  required: ['valid', 'name', 'fame'],
};
const FAME = { 1: 'well known', 2: 'fans know it', 3: 'obscure' };

const args = process.argv.slice(2);
const option = (name) => {
  const at = args.indexOf(name);
  return at >= 0 ? args[at + 1] : undefined;
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const key = (row) => `${row.prompt}\t${row.typed}`;

// ---- The live database, through wrangler (logged in on this PC).

function d1(query) {
  const wrangler = join(here, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
  const out = execFileSync(process.execPath, [wrangler, 'd1', 'execute', 'fihllion', '--remote', '--json', '--command', query],
    { cwd: here, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return JSON.parse(out);
}

// The "no" rulings to look at, saved on the first run so later runs go through the same list.
function loadRows() {
  if (existsSync(ROWS) && !args.includes('--fresh')) return JSON.parse(readFileSync(ROWS, 'utf8'));
  const rows = [];
  for (let offset = 0; ; offset += PAGE) {
    const page = d1(`SELECT prompt, typed, n FROM verdicts WHERE valid = 0 AND n >= ${MIN_TRIES} ORDER BY n DESC, prompt, typed LIMIT ${PAGE} OFFSET ${offset}`)[0].results;
    rows.push(...page);
    if (page.length < PAGE) break;
  }
  writeFileSync(ROWS, JSON.stringify(rows));
  return rows;
}

function loadPrompts() {
  const index = JSON.parse(readFileSync(join(root, 'data', 'index.json'), 'utf8'));
  const prompts = new Map();
  for (const file of index.files) {
    for (const prompt of parsePrompts(readFileSync(join(root, 'data', file.path), 'utf8'), file.category)) prompts.set(prompt.id, prompt);
  }
  return prompts;
}

const readResults = () => (existsSync(RESULTS) ? readFileSync(RESULTS, 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line)) : []);

// ---- Wikipedia, with the first sentence of each article. null when Wikipedia didn't answer.

async function wiki(params) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&${params}`,
        { headers: { 'User-Agent': AGENT }, signal: AbortSignal.timeout(15000) });
      if (res.ok) return (await res.json())?.query?.pages || [];
      if (res.status !== 429 && res.status < 500) return [];
    } catch {
      // Tried again below.
    }
    await sleep(5000 * (attempt + 1));
  }
  return null;
}

const ABOUT = 'prop=description|extracts&exintro=1&explaintext=1&exsentences=1&exlimit=max';
async function articles(prompt, typed) {
  const subject = prompt.text.replace(/^name\s+(an?|another|any|the)?\s*/i, '');
  const full = (query) => `generator=search&gsrlimit=3&${ABOUT}&gsrsearch=${encodeURIComponent(query)}`;
  const [alone, withSubject, close] = await Promise.all([wiki(full(typed)), wiki(full(`${typed} ${subject}`)),
    wiki(`generator=prefixsearch&gpsprofile=fuzzy&gpslimit=2&${ABOUT}&gpssearch=${encodeURIComponent(typed)}`)]);
  if (!alone && !withSubject && !close) return null;
  const seen = new Set();
  const out = [];
  for (const [pages, spelling] of [[alone, false], [withSubject, false], [close, true]]) {
    for (const page of (pages || []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0))) {
      if (seen.has(page.title)) continue;
      seen.add(page.title);
      out.push({ title: page.title, description: page.description || '', first: (page.extract || '').replace(/\s+/g, ' ').trim().slice(0, 220), spelling });
    }
  }
  return out;
}

const evidenceLine = (a) => `${a.spelling ? '(close spelling) ' : ''}${[a.title + (a.description ? `: ${a.description}` : ''), a.first].filter(Boolean).join('. ')}`;

// Whether a Wikipedia title is spelled close to the answer, or contains it ("lebron" for LeBron
// James), or is contained in it. Answers with nothing like this are made up or describe something,
// and the referee already had its say on those.
const plain = (text) => String(text).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^the /, '');
function distance(a, b) {
  let last = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    last = row;
  }
  return last[b.length];
}
function titleClose(title, typed) {
  const t = plain(title);
  const q = plain(typed);
  if (!t || !q) return false;
  if (distance(t.replace(/ /g, ''), q.replace(/ /g, '')) <= Math.max(1, Math.floor(q.length / 4))) return true;
  return ` ${t} `.includes(` ${q} `) || (t.length >= 4 && ` ${q} `.includes(` ${t} `));
}

// ---- The referee.

// The first (or last) {...} in some text that has a yes or no in it.
function readJSON(text, last = false) {
  const found = String(text || '').match(/\{[^{}]*\}/g) || [];
  for (const candidate of last ? found.reverse() : found) {
    try {
      const parsed = JSON.parse(candidate);
      if (typeof parsed.valid === 'boolean') return parsed;
    } catch {
      // Not this one.
    }
  }
  return null;
}

// null when Ollama didn't answer (tried again later); { unreadable } when it answered with
// something else, like running out of room while thinking.
async function ask(messages, think) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(`${OLLAMA}/api/chat`, {
        method: 'POST',
        signal: AbortSignal.timeout(think ? 240000 : 60000),
        body: JSON.stringify({
          model: MODEL, messages, stream: false, think, format: VERDICT, keep_alive: '6h',
          options: { temperature: 0, num_predict: think ? 4000 : 120 },
        }),
      });
      if (!res.ok) throw new Error(`Ollama ${res.status}`);
      const data = await res.json();
      // The answer is meant to be the reply on its own, but after thinking it has sometimes come
      // with other text around it, or only at the end of the thinking.
      const parsed = readJSON(data.message?.content) || readJSON(data.message?.thinking, true);
      if (!parsed) return { unreadable: data.done_reason || 'not JSON' };
      return {
        valid: parsed.valid === true,
        name: String(parsed.name || '').replace(/[\u0000-\u001f;]/g, ' ').trim(),
        fame: [1, 2, 3].includes(Number(parsed.fame)) ? Number(parsed.fame) : 3,
      };
    } catch (error) {
      console.log(`  Ollama: ${error.message}; waiting a minute`);
      await sleep(60000);
    }
  }
  return null;
}

// Each check returns what happened to one saved "no": { outcome: 'skip' | 'no' | 'yes', via, ... },
// or null to try it again on a later run (Wikipedia or Ollama didn't answer).

// The first pass: the referee asked the way the game asks now, about a second a check.
async function checkFast(prompts, row) {
  const prompt = prompts.get(row.prompt);
  if (!prompt) return { outcome: 'skip', why: 'prompt gone' };
  const { typed } = row;
  const index = buildIndex(prompt);
  if (findAnswer(typed, index) || describedAnswer(prompt, typed, index)) return { outcome: 'skip', why: 'on the list now' };
  if (breaksRule(prompt, typed)) return { outcome: 'skip', why: 'spelling rule' };
  if (tooVague(prompt, typed)) return { outcome: 'skip', why: 'too vague' };
  if (SUSPICIOUS.test(typed)) return { outcome: 'skip', why: 'suspicious' };
  if (prompt.exact || ruleFor(prompt)?.ask) return { outcome: 'skip', why: 'word prompt' };

  const found = await articles(prompt, typed);
  if (!found) return null;
  if (!found.some((a) => titleClose(a.title, typed))) return { outcome: 'skip', why: 'no close title' };
  const started = Date.now();
  const { messages } = await refereeMessages(prompt, typed);
  return ruled(prompt, typed, await ask(messages, false), found, 'fast', started);
}

// The second pass, for what's still no: today's date, the first sentence of each article, and time
// to think (5 to 70 seconds a check).
async function checkSecond(prompts, row) {
  const prompt = prompts.get(row.prompt);
  const found = prompt && await articles(prompt, row.typed);
  if (!found) return null;
  const started = Date.now();
  const { messages } = await refereeMessages(prompt, row.typed);
  let user = messages[1].content
    .replace(/\n\/no_think$/, '')
    .replace(/(Wikipedia search results:|Wikipedia was not searched)[\s\S]*$/, () => (
      found.length ? `Wikipedia search results:\n${found.map((a, i) => `${i + 1}. ${evidenceLine(a)}`).join('\n')}` : 'Wikipedia search results: none'));
  if (!user.includes(todayLine())) user = user.replace("Player's answer:", `${todayLine()}\nPlayer's answer:`);
  return ruled(prompt, row.typed, await ask([messages[0], { role: 'user', content: user }], true), found, 'second look', started);
}

function ruled(prompt, typed, verdict, found, via, started) {
  const secs = Math.round((Date.now() - started) / 100) / 10;
  if (!verdict) return null;
  if (verdict.unreadable) return { outcome: 'no', why: `unreadable (${verdict.unreadable})`, via, secs };
  if (!verdict.valid) return { outcome: 'no', via, secs };

  // The same as the game's own referee: a name that breaks the prompt's spelling rule doesn't
  // count, and a name on the list takes the list's answer and points.
  const index = buildIndex(prompt);
  if (verdict.name && breaksRule(prompt, verdict.name)) return { outcome: 'no', why: 'name breaks rule', via, secs };
  const hit = verdict.name ? findAnswer(verdict.name, index) : null;
  const name = (hit ? hit.name : verdict.name || typed).slice(0, MAX_NAME);
  const tier = hit ? hit.tier : FAME_TIER[verdict.fame] ?? FAME_TIER[3];
  const ruling = finalRuling(prompt, typed, name, tier, hit);
  if (!ruling.valid) return { outcome: 'no', why: ruling.reason, via, secs };
  return {
    outcome: 'yes', name, tier, fame: verdict.fame, listed: Boolean(hit), points: TIERS[ruling.tier]?.pts, via, secs,
    question: prompt.text, evidence: found.slice(0, 3).map(evidenceLine),
  };
}

// ---- Running overnight.

const clock = (ms) => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(ms);
const show = (ms) => new Date(ms).toLocaleString('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: '2-digit' });
// The next time after `after` that it's hh:mm in Mountain Time.
function nextAt(hhmm, after) {
  const want = hhmm.padStart(5, '0');
  for (let t = Math.floor(after / 60000) * 60000 + 60000; t < after + 2 * 86400000; t += 60000) if (clock(t) === want) return t;
  throw new Error(`Not a time: ${hhmm} (use 24-hour, like 22:30)`);
}
function hours() {
  const now = Date.now();
  const start = option('--start');
  const until = option('--until');
  if (!start) return { from: now, to: until ? nextAt(until, now) : Infinity };
  // Already inside tonight's window: start now.
  const lastStart = nextAt(start, now - 86400000);
  if (lastStart <= now && until && now < nextAt(until, lastStart)) return { from: now, to: nextAt(until, lastStart) };
  const from = nextAt(start, now);
  return { from, to: until ? nextAt(until, from) : Infinity };
}

// The quick pass goes through every ruling first, since it finds most of what it'll find at about
// a second a check; the second looks then take the rest of the time, most-typed first.
async function run() {
  mkdirSync(OUT, { recursive: true });
  const prompts = loadPrompts();
  const rows = loadRows();
  const limit = Number(option('--limit')) || Infinity;
  const fastOnly = args.includes('--fast-only');
  const { from, to } = hours();
  const before = readResults();
  const looked = new Set(before.map(key));
  console.log(`${rows.length} saved "no" rulings typed ${MIN_TRIES}+ times; ${looked.size} looked at before.`);
  if (from > Date.now()) console.log(`Waiting until ${show(from)} to start.`);
  while (Date.now() < from) await sleep(Math.min(from - Date.now(), 60000));
  if (to < Infinity) console.log(`Running until ${show(to)}.`);

  const tally = {};
  let checked = 0;
  const pass = async (todo, check, quiet) => {
    for (const row of todo) {
      if (checked >= limit || Date.now() >= to) return;
      const result = await check(prompts, row);
      if (!result) {
        console.log(`  later: ${row.prompt} "${row.typed}" (Wikipedia or Ollama didn't answer)`);
        continue;
      }
      appendFileSync(RESULTS, `${JSON.stringify({ prompt: row.prompt, typed: row.typed, n: row.n, ...result })}\n`);
      checked += 1;
      const label = result.outcome === 'skip' ? `skip (${result.why})` : `${result.outcome} (${result.via})`;
      tally[label] = (tally[label] || 0) + 1;
      if (result.outcome === 'yes' || (!quiet && result.outcome !== 'skip')) {
        const said = result.outcome === 'yes' ? `YES ${result.name} (${FAME[result.fame]})` : `no${result.why ? ` (${result.why})` : ''}`;
        console.log(`${clock(Date.now())} ${row.prompt} "${row.typed}" x${row.n}: ${said}, ${result.via} ${result.secs}s`);
      }
      if (checked % 250 === 0) console.log(`${clock(Date.now())} ${checked} checked: ${JSON.stringify(tally)}`);
    }
  };

  if (!args.includes('--second-only')) await pass(rows.filter((row) => !looked.has(key(row))), checkFast, true);
  if (!fastOnly) {
    // A quick yes isn't enough on its own (it said yes to Toy Story for a movie from the 2000s), so
    // each gets a second look first, then what's still no. One that came back unreadable is tried again.
    const results = readResults();
    const quickYes = new Set(results.filter((r) => r.outcome === 'yes' && r.via === 'fast').map(key));
    const stillNo = new Set(results.filter((r) => r.outcome === 'no').map(key));
    const seen = new Set(results.filter((r) => r.via === 'second look' && !/^unreadable/.test(r.why || '')).map(key));
    const confirm = rows.filter((row) => quickYes.has(key(row)) && !seen.has(key(row)));
    const again = rows.filter((row) => stillNo.has(key(row)) && !quickYes.has(key(row)) && !seen.has(key(row)));
    if (confirm.length + again.length && Date.now() < to) {
      console.log(`${clock(Date.now())} Second looks: ${confirm.length} quick yeses to confirm, then ${again.length} still no.`);
    }
    await pass([...confirm, ...again], checkSecond, false);
  }
  console.log(`Done for now: ${checked} checked. ${JSON.stringify(tally)}`);
  console.log('See what it found with: node recheck.mjs --report');
}

// ---- The answers it would count.

// Only the second look's yes counts (for a quick yes, it has to agree), numbered in the order found
// so the numbers stay put as the run goes on.
function candidates() {
  const results = readResults();
  const last = new Map();
  for (const r of results) if (r.via === 'second look') last.set(key(r), r);
  return results.filter((r) => r.outcome === 'yes' && last.get(key(r)) === r).map((r, i) => ({ ...r, number: i + 1 }));
}

// Where each answer stands now.
function standing(records) {
  const second = records.filter((r) => r.via === 'second look' && !/^unreadable/.test(r.why || '')).pop();
  const first = records[0];
  if (first.outcome === 'skip') return `skipped: ${first.why}`;
  const quick = records.some((r) => r.via === 'fast' && r.outcome === 'yes');
  if (second) return second.outcome === 'yes' ? 'would count' : quick ? 'quick yes, second look said no' : 'still no';
  return quick ? 'quick yes, second look to come' : 'no, second look to come';
}

function report() {
  const byKey = new Map();
  for (const r of readResults()) byKey.set(key(r), [...(byKey.get(key(r)) || []), r]);
  const tally = {};
  for (const records of byKey.values()) {
    const label = standing(records);
    tally[label] = (tally[label] || 0) + 1;
  }
  const results = [...byKey.keys()];
  const yes = candidates();
  const lines = [
    '# Re-checked "no" rulings',
    '',
    `${results.length} checked. ${Object.entries(tally).map(([label, count]) => `${label}: ${count}`).join(' · ')}`,
    '',
    'Each would count in the game after `node recheck.mjs --apply`. Leave any out with `--except 3,17`.',
    '',
  ];
  for (const r of yes) {
    lines.push(`**#${r.number}** · ${r.question} · "${r.typed}" → **${r.name}**${r.listed ? ' (on the list)' : ''} · ${r.points} points · typed ${r.n}× · ${r.via}`);
    for (const line of r.evidence || []) lines.push(`  - ${line}`);
    lines.push('');
  }
  writeFileSync(REPORT, lines.join('\n'));
  console.log(lines.slice(0, 3).join('\n'));
  console.log(`${yes.length} would count. The list is in ${REPORT}`);
}

// ---- Counting them in the game. Only rulings that are still "no" change.

const quote = (text) => `'${String(text).replace(/'/g, "''")}'`;
function apply() {
  const except = new Set(String(option('--except') || '').split(',').filter(Boolean).map(Number));
  const renamed = new Map(String(option('--name') || '').split(',').filter(Boolean)
    .map((pair) => pair.split('=')).map(([n, name]) => [Number(n), String(name || '').trim()]));
  const chosen = candidates().filter((r) => !except.has(r.number))
    .map((r) => (renamed.get(r.number) ? { ...r, name: renamed.get(r.number) } : r));
  for (const r of candidates().filter((c) => except.has(c.number))) console.log(`Left out #${r.number}: "${r.typed}" → ${r.name}`);
  for (const r of chosen.filter((c) => renamed.has(c.number))) console.log(`Renamed #${r.number}: "${r.typed}" → ${r.name}`);
  const statements = [];
  for (const r of chosen) {
    if (/[;\u0000-\u001f]/.test(r.typed)) {
      console.log(`Skipped #${r.number}: its answer has a character the command can't carry.`);
      continue;
    }
    statements.push(`UPDATE verdicts SET valid = 1, name = ${quote(r.name)}, tier = ${Number(r.tier)} WHERE prompt = ${quote(r.prompt)} AND typed = ${quote(r.typed)} AND valid = 0`);
  }
  if (args.includes('--dry')) {
    console.log(statements.join(';\n'));
    console.log(`${statements.length} would change (dry run, nothing sent).`);
    return;
  }
  let changed = 0;
  for (let i = 0; i < statements.length;) {
    const batch = [];
    let size = 0;
    while (i < statements.length && (!batch.length || size + statements[i].length < 6000)) {
      size += statements[i].length + 2;
      batch.push(statements[i]);
      i += 1;
    }
    for (const result of d1(batch.join('; '))) changed += result.meta?.changes || 0;
  }
  console.log(`${changed} rulings now count (${statements.length} sent; any others were already changed).`);
}

if (args.includes('--report')) report();
else if (args.includes('--apply')) apply();
else await run();
