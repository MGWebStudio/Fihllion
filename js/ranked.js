// Ranked mode's side of the conversation with the server (worker/src/ranked.js). The nickname and
// the secret key that owns it live on this device only. The server runs ranked dives: it sends each
// question, keeps the clock and scores every answer.
import * as store from './store.js';
import { HAS_SERVER, post, urlNow } from './server.js';

const TIMEOUT_MS = 12000; // long enough for the referee, which can take a few seconds

export const available = HAS_SERVER;
export const player = () => store.get('ranked.player', null); // { name, key }
export const forget = () => store.remove('ranked.player');

async function call(action, body = {}) {
  const res = await post(`/ranked/${action}`, body, { timeout: TIMEOUT_MS });
  if (!res.ok) throw new Error(`ranked ${action}: ${res.status}`);
  return res.json();
}

const withKey = (body = {}) => ({ ...body, key: player()?.key });

// The player's own name, or `anonymous: true` for a name like anonymous482 picked by the server.
// Resolves to { name } or { error: 'invalid' | 'blocked' | 'anon' | 'taken' }.
export async function join(name, { anonymous = false } = {}) {
  const result = await call('join', anonymous ? { anonymous: true } : { name });
  if (result.key) store.set('ranked.player', { name: result.name, key: result.key });
  return result;
}

export const status = () => call('status', withKey());

// A new name for the name question (real name or anonymous), or when the admin offered or required
// one. The scores stay with the key.
export async function rename(name, { anonymous = false } = {}) {
  const result = await call('rename', withKey(anonymous ? { anonymous: true } : { name }));
  if (result.name && !result.error) store.set('ranked.player', { ...player(), name: result.name });
  return result;
}
export const keepName = () => call('rename', withKey({ keep: true }));

// Asks for a different name on the boards, from the leaderboard. It changes once the admin approves
// it. Resolves to { request: { name, state: 'waiting' } } or { error }; cancelling to { request: null }.
export const requestName = (name) => call('request', withKey({ name }));
export const cancelRequest = () => call('request', withKey({ cancel: true }));

// A banned player asks for the ban to be lifted. Resolves to { appeal: { state: 'waiting', at } } or
// { error: 'empty' | 'waiting' | 'not-banned' }.
export const appeal = (text) => call('appeal', withKey({ text }));

// Says which of the admin's messages the game has shown, so the dashboard shows them as seen.
export const read = (ids) => call('read', withKey({ ids }));

// Says which of the admin's warnings the player tapped I understand on, so they stop showing.
export const understood = (ids) => call('understood', withKey({ ids }));

// The server's name wins, so a nickname the admin changed shows up on this device too.
export function syncName(name) {
  const me = player();
  if (me && name && me.name !== name) store.set('ranked.player', { ...me, name });
}
// `day` is the Daily this page is playing. If midnight passed, the server says so instead of starting
// the next day's dive early.
export const question = (day) => call('question', withKey({ day }));
export const guess = (day, round, typed, final = false) => call('guess', withKey({ day, round, typed, final }));
export const board = (day) => call('board', withKey(day ? { day } : {}));

// The shop (worker/src/shop.js). Flakes and looks belong to the player, so these need a name.
export const shop = () => call('shop', withKey());
export const buy = (item) => call('buy', withKey({ item }));
export const wear = (look) => call('wear', withKey({ look }));
export const endlessPaid = () => call('endless', withKey());
// Keeping one item from a gift the admin offered (it comes with status). Resolves to { picked } or
// { error: 'gone' | 'not-offered' | 'owned' }.
export const pickGift = (id, item) => call('gift', withKey({ id, item }));
// A player's card from the leaderboard. Anyone can open one, name or not.
export const card = (id) => call('card', { id });
// Putting this player on another device: this one gets a code, the other types it in.
export const linkCode = () => call('link', withKey());
export async function useLink(code) {
  const result = await call('linked', { code });
  if (result.key) store.set('ranked.player', { name: result.name, key: result.key });
  return result;
}

// Sent as the page hides, so it has to survive the tab closing.
export function voidRound(day, round) {
  const body = JSON.stringify(withKey({ day, round }));
  const url = urlNow('/ranked/void');
  if (navigator.sendBeacon?.(url, new Blob([body], { type: 'text/plain' }))) return;
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body, keepalive: true }).catch(() => {});
}
