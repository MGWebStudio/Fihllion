// The shop, player cards, and putting your account on another device. The rules (what's for sale,
// prices, earning) are in shop.js and the art in cosmetics.js; the server is worker/src/shop.js.
// main.js hands over what this needs from the rest of the game with initShop().
import * as ranked from './ranked.js';
import * as store from './store.js';
import { IS_PREVIEW } from './server.js';
import { ITEM, SLOTS, SHOP_OPENS, FLAKES_PER, FINISH_BONUS, ENDLESS_FLAKES, ENDLESS_PER_DAY, cleanLook } from './shop.js';
import { RARITY, artFor, itemArt, lookFish, spriteCanvas, badgeTile } from './cosmetics.js';
import { BOATS, TANKS, SEAS, boatScene, seaSwatch } from './cosmetics-more.js';

const IS_LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
let deps = null; // see initShop
const S = { status: null, tab: 'shop', trying: null, busy: false };

const SLOT_NAMES = {
  skin: 'Fish skins', hat: 'Hats', face: 'Face stuff', buddy: 'Buddies', anchor: 'Anchors', bubbles: 'Bubble trails',
  board: 'Answer boards', decor: 'Bowl decorations', boat: 'Boats', bowl: 'Bowls', sea: 'Sea themes',
  name: 'Name colors', card: 'Card backgrounds', title: 'Titles', badge: 'Badges',
};
const SLOT_HINTS = {
  skin: 'Your goldfish’s colors.', hat: 'Sits on your fish’s head.', face: 'Worn on your fish’s face.',
  buddy: 'Swims along with your fish.', anchor: 'Drags your answers down.', bubbles: 'Rise behind your fish as it dives.',
  board: 'The sign each answer hangs on.', decor: 'Goes in your bowl instead of the castle.',
  boat: 'Carries your bowl out on the water.', bowl: 'Your goldfish’s home on the boat.', sea: 'Changes the water and everything living in it.',
  name: 'Your name on the leaderboard and your card.', card: 'Behind your player card.', title: 'Under your name on your player card.',
};

// Boats, the tank and seas are drawn in cosmetics-more.js; everything else in cosmetics.js.
const MORE = { boat: BOATS, bowl: TANKS, sea: SEAS };
const infoFor = (slot, id) => (MORE[slot] ? MORE[slot].find((item) => item.id === id) || null : artFor(slot, id));

// An item said in a sentence, from its key: 'skin:koi' -> "the Koi fish skin". For warnings that
// say what the admin took back.
const SLOT_ONE = {
  skin: 'fish skin', hat: 'hat', face: 'face item', buddy: 'buddy', anchor: 'anchor', bubbles: 'bubble trail',
  board: 'answer board', decor: 'bowl decoration', boat: 'boat', bowl: 'bowl', sea: 'sea theme',
  name: 'name color', card: 'card background', title: 'title', badge: 'badge',
};
export function itemName(key) {
  const [slot, id] = String(key).split(':');
  const name = infoFor(slot, id)?.name || id;
  return SLOT_ONE[slot] ? `the ${name} ${SLOT_ONE[slot]}` : `the ${name}`;
}

function artCanvas(slot, id, look) {
  const christmas = Boolean(deps.seasonHat);
  if (slot === 'boat') return boatScene({ boatId: id, tankId: look.bowl || null, christmas });
  if (slot === 'bowl') return boatScene({ boatId: look.boat || null, tankId: id, christmas });
  if (slot === 'sea') return seaSwatch(id, { w: 64, h: 96, night: christmas });
  return itemArt(slot, id, look);
}

// A fish-food flake, the shop's coin.
const FLAKE = { rows: ['..OO...', '.OYYOO.', 'OYyYYYO', '.OYYyO.', '..OOO..'], colours: { O: '#c9560a', Y: '#ff9a3c', y: '#ffd08a' } };
let flakeURL = null;
const flakeImg = () => {
  flakeURL ||= spriteCanvas(FLAKE).toDataURL();
  return `<img class="flake" src="${flakeURL}" alt="">`;
};
const flakes = (n) => `${flakeImg()}${Number(n).toLocaleString('en-US')}`;

// deps: { openSheet, closeSheet, esc, audio, onLook(look), openNickname({ then }), openBoard(), refreshTitle(),
//         seasonHat (a hat everyone wears this season, or null), onPhone, banned() }
export function initShop(given) {
  deps = given;
}

// The shop opens with the Christmas update. The preview site and this PC have it open already.
export const shopOpen = () => ranked.available && (IS_PREVIEW || IS_LOCAL || Date.now() >= SHOP_OPENS);
export const myLook = () => cleanLook(store.get('shop.look', {}));
export const myFlakes = () => store.get('shop.flakes', null);

// What the leaderboard and the stage show: a look, wearing the season's hat when it has none.
const shown = (look) => (look.hat || !deps.seasonHat ? look : { ...look, hat: deps.seasonHat });

function remember(status) {
  S.status = status;
  store.set('shop.look', status.look);
  store.set('shop.flakes', status.flakes);
  deps.onLook(status.look);
}

// Brings the player's Flakes and look up to date (another device may have changed them). Quietly
// does nothing without a name or a server.
export async function refreshShop() {
  if (!shopOpen() || !ranked.player()) return null;
  try {
    const status = await ranked.shop();
    if (status.error) return null;
    remember(status);
    deps.refreshTitle();
    return status;
  } catch (error) {
    console.error(error);
    return null;
  }
}

// The shop ------------------------------------------------------------------------------------

export async function openShop({ tab = 'shop' } = {}) {
  S.tab = tab;
  S.trying = null;
  if (!ranked.player()) {
    openIntro();
    return;
  }
  deps.openSheet('Shop', '<p class="empty">Opening the shop…</p>');
  let status;
  try {
    status = await ranked.shop();
  } catch (error) {
    console.error(error);
    deps.openSheet('Shop', `<p class="empty">${error.name === 'Unreachable'
      ? 'Can’t reach the shop from this network. Some school Wi-Fi blocks it.' : 'Couldn’t open the shop. Check your connection.'}</p>`);
    return;
  }
  if (status.error === 'unknown') {
    openIntro();
    return;
  }
  if (status.error) {
    deps.openSheet('Shop', `<p class="empty">${status.error === 'soon' ? 'The shop opens Dec 1.' : 'The shop isn’t open to you right now.'}</p>`);
    return;
  }
  remember(status);
  deps.refreshTitle();
  render();
}

// No name on this device yet: what the shop is, and how to start.
function openIntro() {
  const phone = deps.onPhone;
  deps.openSheet('Shop', `<div class="shop-intro">
      <p class="shop-lead">Dress up your goldfish with Flakes you earn by playing. Nothing costs real money.</p>
      <ul class="how-steps">
        ${phone ? '' : `<li>A ranked Daily pays its score ÷ ${FLAKES_PER}, plus ${FINISH_BONUS} for playing all seven.</li>`}
        <li>Endless pays ${ENDLESS_FLAKES} a dive, for up to ${ENDLESS_PER_DAY} dives a day.</li>
      </ul>
      <button id="shopName" class="btn btn-primary" type="button">${phone ? 'Make a shop name' : 'Add your name'}</button>
      <p class="shop-note">${phone ? 'It’s just for the shop. Phones don’t play ranked, so it won’t be on the leaderboard.' : 'It’s the name on the leaderboard too.'}</p>
      <p class="shop-note">Already have a name on another device? <button id="shopHaveCode" class="link-btn" type="button">Type its code</button></p>
    </div>`);
  document.getElementById('shopName').addEventListener('click', () => {
    deps.audio.click();
    deps.openNickname({ then: () => openShop() });
  });
  document.getElementById('shopHaveCode').addEventListener('click', () => { deps.audio.click(); openUseCode(); });
}

const owns = (key) => Boolean(S.status?.owned.includes(key));
const wearing = (key) => {
  const item = ITEM.get(key);
  return item && S.status?.look[item.slot] === item.id;
};

// An item's picture as HTML. Canvases go in afterward (paintArt), since they aren't HTML.
function artElement(key) {
  const { esc } = deps;
  const item = ITEM.get(key);
  const info = infoFor(item.slot, item.id);
  const me = ranked.player();
  if (item.slot === 'name') return `<span class="shop-name-art" style="${info.css}">${esc(me?.name || 'You')}</span>`;
  if (item.slot === 'title') return `<span class="shop-title-art">${esc(info.name)}</span>`;
  if (item.slot === 'card') return `<span class="shop-card-art" style="background:${info.css}"><span data-fish></span></span>`;
  return '<span data-art></span>';
}

// Fills the canvases into tiles drawn as HTML.
function paintArt(root, look) {
  root.querySelectorAll('[data-key]').forEach((node) => {
    const item = ITEM.get(node.dataset.key);
    const slot = node.querySelector('[data-art]');
    if (slot) {
      const canvas = artCanvas(item.slot, item.id, shown(look));
      if (canvas) {
        canvas.className = `shop-canvas shop-canvas-${item.slot}`;
        slot.replaceWith(canvas);
      }
    }
    const fish = node.querySelector('[data-fish]');
    if (fish) {
      const canvas = lookFish(shown(look));
      canvas.className = 'shop-canvas shop-canvas-skin';
      fish.replaceWith(canvas);
    }
  });
}

function tile(key, { mode }) {
  const { esc } = deps;
  const item = ITEM.get(key);
  const info = infoFor(item.slot, item.id);
  const tier = RARITY[item.rarity];
  let tag;
  if (mode === 'stuff') tag = wearing(key) ? '<span class="shop-tag is-on">Wearing</span>' : '<span class="shop-tag">Tap to wear</span>';
  else if (owns(key)) tag = `<span class="shop-tag is-owned">${wearing(key) ? 'Wearing' : 'Yours'}</span>`;
  else tag = `<span class="shop-price">${item.price ? flakes(item.price) : 'Free'}</span>`;
  return `<button type="button" class="shop-item${wearing(key) ? ' is-wearing' : ''}" data-key="${esc(key)}" style="--rarity:${tier.colour}">
      <span class="shop-art">${artElement(key)}</span>
      <span class="shop-item-name">${esc(info?.name || item.id)}</span>
      <span class="shop-item-meta"><span class="shop-rarity">${esc(tier.name)}</span>${tag}</span>
    </button>`;
}

function stageHTML() {
  return `<div class="shop-top">
      <div class="shop-stage"><canvas id="shopStage" class="shop-stage-fish" role="img" aria-label="Your goldfish"></canvas></div>
      <div class="shop-wallet">
        <span class="label">Your Flakes</span>
        <b class="shop-flakes">${flakes(S.status.flakes)}</b>
        <button id="shopEarn" class="link-btn" type="button">How to earn</button>
      </div>
    </div>`;
}

function paintStage(look) {
  const stage = document.getElementById('shopStage');
  if (!stage) return;
  const art = lookFish(shown(look));
  stage.width = art.width;
  stage.height = art.height;
  stage.getContext('2d').drawImage(art, 0, 0);
}

function daysLeft() {
  const days = S.status.week.ends - S.status.today;
  return days <= 1 ? 'New items at midnight' : `New items in ${days} days`;
}

function render() {
  const { esc } = deps;
  const status = S.status;
  const tabs = `<div class="board-tabs shop-tabs" role="group" aria-label="Shop or your stuff">
      <button type="button" data-tab="shop" aria-pressed="${S.tab === 'shop'}">Shop</button>
      <button type="button" data-tab="stuff" aria-pressed="${S.tab === 'stuff'}">My stuff</button>
    </div>`;
  let body;
  if (S.tab === 'shop') {
    const season = status.season.filter((key) => ITEM.get(key)?.slot !== 'badge');
    body = `${season.length ? `<section class="shop-shelf is-season">
          <div class="block-title"><h3>Christmas</h3><span>All December</span></div>
          <div class="shop-grid">${season.map((key) => tile(key, { mode: 'shop' })).join('')}</div>
        </section>` : ''}
        <section class="shop-shelf">
          <div class="block-title"><h3>This week</h3><span>${esc(daysLeft())}</span></div>
          <div class="shop-grid">${status.week.items.map((key) => tile(key, { mode: 'shop' })).join('')}</div>
        </section>`;
  } else {
    const groups = [...SLOTS, 'badge'].map((slot) => {
      const keys = status.owned.filter((key) => ITEM.get(key)?.slot === slot);
      if (!keys.length) return '';
      if (slot === 'badge') {
        return `<section class="shop-shelf"><div class="block-title"><h3>${SLOT_NAMES.badge}</h3><span>Earned, never sold</span></div>
            <div class="shop-badges">${keys.map((key) => `<span class="shop-badge" data-badge="${esc(ITEM.get(key).id)}"><span data-badge-art></span>${esc(artFor('badge', ITEM.get(key).id)?.name || '')}</span>`).join('')}</div></section>`;
      }
      const worn = status.look[slot];
      return `<section class="shop-shelf">
          <div class="block-title"><h3>${SLOT_NAMES[slot]}</h3>${worn ? `<button type="button" class="link-btn" data-off="${slot}">Take it off</button>` : ''}</div>
          <div class="shop-grid">${keys.map((key) => tile(key, { mode: 'stuff' })).join('')}</div>
        </section>`;
    }).join('');
    body = `${groups || '<p class="empty">Nothing yet. Pick something from the Shop tab.</p>'}
      <section class="shop-shelf shop-device">
        <div class="block-title"><h3>Another device</h3></div>
        <p class="shop-note">Play on a phone and a computer? Put this name on both so they share Flakes and looks.</p>
        <button id="shopLink" class="btn btn-quiet" type="button">Get a code for the other device</button>
        <div id="shopLinkOut"></div>
        <p class="shop-note">Lost your old name? <button id="shopSwitch" class="link-btn" type="button">Type a code</button></p>
      </section>`;
  }
  deps.openSheet('Shop', `${stageHTML()}${tabs}<div class="shop-body">${body}</div>`);
  const root = document.getElementById('sheetBody');
  paintStage(status.look);
  paintArt(root, status.look);
  root.querySelectorAll('[data-badge]').forEach((node) => {
    const art = badgeTile(node.dataset.badge);
    art.className = 'shop-canvas shop-canvas-badge';
    node.querySelector('[data-badge-art]').replaceWith(art);
  });
  root.querySelectorAll('[data-tab]').forEach((button) => button.addEventListener('click', () => {
    deps.audio.click();
    S.tab = button.dataset.tab;
    render();
  }));
  document.getElementById('shopEarn').addEventListener('click', () => { deps.audio.click(); openEarn(); });
  root.querySelectorAll('.shop-item').forEach((button) => button.addEventListener('click', () => {
    deps.audio.click();
    if (S.tab === 'stuff') wearToggle(button.dataset.key);
    else openItem(button.dataset.key);
  }));
  root.querySelectorAll('[data-off]').forEach((button) => button.addEventListener('click', () => {
    deps.audio.click();
    putOn({ ...S.status.look, [button.dataset.off]: undefined });
  }));
  document.getElementById('shopLink')?.addEventListener('click', makeCode);
  document.getElementById('shopSwitch')?.addEventListener('click', () => { deps.audio.click(); openUseCode(); });
}

function openEarn() {
  deps.openSheet('Earning Flakes', `<ul class="how-steps">
      ${deps.onPhone ? '' : `<li>A ranked Daily pays its score ÷ ${FLAKES_PER}, plus ${FINISH_BONUS} for playing all seven prompts. A 300 pays ${Math.round(300 / FLAKES_PER) + FINISH_BONUS}.</li>`}
      ${deps.onPhone ? '' : '<li>Every ranked Daily you played before the shop opened paid too.</li>'}
      <li>Endless pays ${ENDLESS_FLAKES} Flakes a dive, for up to ${ENDLESS_PER_DAY} dives a day.</li>
      <li>Some things can’t be bought: find a One in a Fihllion in a ranked Daily for Golden Scales, and finish #1 on a day’s leaderboard for the Crown Trim badge.</li>
      <li>Send helpful feedback with your name on it, and you might be thanked with Flakes and the Message in a Bottle badge.</li>
      <li>Nothing in the shop costs real money, ever.</li>
    </ul>
    <button id="earnBack" class="btn btn-quiet shop-back" type="button">Back to the shop</button>`);
  document.getElementById('earnBack').addEventListener('click', () => { deps.audio.click(); render(); });
}

async function putOn(look) {
  const clean = cleanLook(look);
  const before = S.status.look;
  S.status.look = clean; // shows at once; the server's answer settles it
  render();
  try {
    const result = await ranked.wear(clean);
    if (result.look) {
      S.status.look = result.look;
      remember(S.status);
      if (document.getElementById('shopStage')) render();
    }
  } catch (error) {
    console.error(error);
    S.status.look = before;
    if (document.getElementById('shopStage')) render();
  }
}

function wearToggle(key) {
  const item = ITEM.get(key);
  if (item.slot === 'badge') return;
  putOn({ ...S.status.look, [item.slot]: wearing(key) ? undefined : item.id });
}

// One item, tried on: its picture on your fish, what it is, and Buy or Wear.
function openItem(key, note = '') {
  const { esc } = deps;
  const item = ITEM.get(key);
  const info = infoFor(item.slot, item.id);
  const tier = RARITY[item.rarity];
  const have = owns(key);
  const short = item.price - S.status.flakes;
  const action = have
    ? (wearing(key) ? '<p class="shop-note">You’re wearing it.</p>' : '<button id="itemWear" class="btn btn-primary" type="button">Wear it</button>')
    : short > 0
      ? `<button class="btn btn-primary" type="button" disabled>Buy · ${flakes(item.price)}</button><p class="shop-note">You need ${short.toLocaleString('en-US')} more Flakes.</p>`
      : `<button id="itemBuy" class="btn btn-primary" type="button">Buy · ${flakes(item.price)}</button>`;
  const tryOn = { ...S.status.look, [item.slot]: item.id };
  deps.openSheet(info?.name || 'Shop', `<div class="shop-detail" data-key="${esc(key)}" style="--rarity:${tier.colour}">
      <div class="shop-detail-art">${artElement(key)}</div>
      <p class="shop-detail-meta"><span class="shop-rarity">${esc(tier.name)}</span>${item.season ? ' · <span class="shop-season">Christmas</span>' : ''}</p>
      <p class="shop-detail-hint">${esc(SLOT_HINTS[item.slot] || '')}</p>
      ${note ? `<p class="shop-done">${esc(note)}</p>` : ''}
      <div class="shop-actions">${action}<button id="itemBack" class="btn btn-quiet" type="button">Back to the shop</button></div>
      <p class="shop-note">You have ${flakes(S.status.flakes)} Flakes.</p>
    </div>`);
  const root = document.getElementById('sheetBody');
  paintArt(root, tryOn);
  root.querySelectorAll('.shop-canvas').forEach((canvas) => canvas.classList.add('is-big'));
  document.getElementById('itemBack').addEventListener('click', () => { deps.audio.click(); render(); });
  document.getElementById('itemWear')?.addEventListener('click', () => {
    deps.audio.click();
    S.tab = 'shop';
    putOn(tryOn);
  });
  document.getElementById('itemBuy')?.addEventListener('click', () => confirmBuy(key));
}

function confirmBuy(key) {
  const { esc } = deps;
  const item = ITEM.get(key);
  const info = infoFor(item.slot, item.id);
  deps.audio.click();
  const actions = document.querySelector('.shop-actions');
  actions.innerHTML = `<p class="shop-confirm">Buy ${esc(info?.name || item.id)} for ${flakes(item.price)} Flakes?</p>
    <button id="buyYes" class="btn btn-primary" type="button">Buy it</button>
    <button id="buyNo" class="btn btn-quiet" type="button">Not now</button>`;
  document.getElementById('buyNo').addEventListener('click', () => openItem(key));
  document.getElementById('buyYes').addEventListener('click', async () => {
    if (S.busy) return;
    S.busy = true;
    document.getElementById('buyYes').disabled = true;
    try {
      const result = await ranked.buy(key);
      if (typeof result.flakes === 'number') S.status.flakes = result.flakes;
      if (result.bought) {
        S.status.owned = [...S.status.owned, key];
        remember(S.status);
        deps.refreshTitle();
        deps.audio.gem();
        openItem(key, 'It’s yours!');
      } else {
        openItem(key, result.error === 'owned' ? 'You already have it.' : result.error === 'flakes' ? 'Not enough Flakes yet.'
          : 'That isn’t for sale right now.');
      }
    } catch (error) {
      console.error(error);
      openItem(key, 'Couldn’t buy it. Check your connection and try again.');
    } finally {
      S.busy = false;
    }
  });
}

// Gifts --------------------------------------------------------------------------------------
// A few items the admin offered this player (worker/src/shop.js, "Gifts"), shown when the game opens.
// They try each on, then keep one. Closing the sheet first is fine: it shows again next time.

// Says whether it opened.
export function openGift(gift) {
  const items = (Array.isArray(gift?.items) ? gift.items : []).filter((key) => ITEM.has(key));
  if (!items.length || !Number.isInteger(gift.id) || !shopOpen() || !ranked.player()) return false;
  giftChoices({ id: gift.id, note: typeof gift.note === 'string' ? gift.note : '', items });
  return true;
}

function giftChoices(gift) {
  const { esc } = deps;
  deps.openSheet('A gift for you', `<div class="gift">
      <p class="shop-lead">${esc(gift.note || 'From Fihllion, for free.')}</p>
      <div class="shop-grid">${gift.items.map((key) => {
        const item = ITEM.get(key);
        const tier = RARITY[item.rarity];
        return `<button type="button" class="shop-item" data-key="${esc(key)}" style="--rarity:${tier.colour}">
            <span class="shop-art">${artElement(key)}</span>
            <span class="shop-item-name">${esc(infoFor(item.slot, item.id)?.name || item.id)}</span>
            <span class="shop-item-meta"><span class="shop-rarity">${esc(tier.name)}</span><span class="shop-tag">Try it on</span></span>
          </button>`;
      }).join('')}</div>
      <p class="shop-note gift-note">You can keep one${gift.items.length === 2 ? ', so look at both first' : gift.items.length > 2 ? `, so look at all ${gift.items.length} first` : ''}.</p>
    </div>`);
  const root = document.getElementById('sheetBody');
  paintArt(root, myLook());
  root.querySelectorAll('.shop-item').forEach((button) => button.addEventListener('click', () => {
    deps.audio.click();
    giftItem(gift, button.dataset.key);
  }));
}

// One of the gift's items on their fish, with Keep this one.
function giftItem(gift, key, note = '') {
  const { esc } = deps;
  const item = ITEM.get(key);
  const tier = RARITY[item.rarity];
  deps.openSheet(infoFor(item.slot, item.id)?.name || 'A gift for you', `<div class="shop-detail" data-key="${esc(key)}" style="--rarity:${tier.colour}">
      <div class="shop-detail-art">${artElement(key)}</div>
      <p class="shop-detail-meta"><span class="shop-rarity">${esc(tier.name)}</span> · A gift</p>
      <p class="shop-detail-hint">${esc(SLOT_HINTS[item.slot] || '')}</p>
      ${note ? `<p class="shop-done">${esc(note)}</p>` : ''}
      <div class="shop-actions">
        <button id="giftKeep" class="btn btn-primary" type="button">Keep this one</button>
        ${gift.items.length > 1 ? '<button id="giftBack" class="btn btn-quiet" type="button">See the others</button>' : ''}
      </div>
    </div>`);
  const root = document.getElementById('sheetBody');
  paintArt(root, { ...myLook(), [item.slot]: item.id });
  root.querySelectorAll('.shop-canvas').forEach((canvas) => canvas.classList.add('is-big'));
  document.getElementById('giftBack')?.addEventListener('click', () => { deps.audio.click(); giftChoices(gift); });
  document.getElementById('giftKeep').addEventListener('click', async () => {
    if (S.busy) return;
    S.busy = true;
    deps.audio.click();
    document.getElementById('giftKeep').disabled = true;
    try {
      const result = await ranked.pickGift(gift.id, key);
      if (result.picked) {
        deps.audio.gem();
        await refreshShop();
        giftKept(key);
      } else if (result.error === 'gone') {
        deps.openSheet('A gift for you', `<p class="empty">You already picked your gift. It’s in My stuff in the shop.</p>`);
      } else {
        giftItem(gift, key, result.error === 'owned' ? 'You already have this one. Pick another.' : 'That one isn’t in this gift.');
      }
    } catch (error) {
      console.error(error);
      giftItem(gift, key, 'Couldn’t keep it. Check your connection and try again.');
    } finally {
      S.busy = false;
    }
  });
}

function giftKept(key) {
  const { esc } = deps;
  const item = ITEM.get(key);
  const tier = RARITY[item.rarity];
  deps.openSheet('It’s yours!', `<div class="shop-detail" data-key="${esc(key)}" style="--rarity:${tier.colour}">
      <div class="shop-detail-art">${artElement(key)}</div>
      <p class="shop-done">${esc(infoFor(item.slot, item.id)?.name || item.id)} is in your stuff now.</p>
      <div class="shop-actions">
        <button id="giftWear" class="btn btn-primary" type="button">Wear it</button>
        <button id="giftLater" class="btn btn-quiet" type="button">Later</button>
      </div>
    </div>`);
  const root = document.getElementById('sheetBody');
  paintArt(root, { ...myLook(), [item.slot]: item.id });
  root.querySelectorAll('.shop-canvas').forEach((canvas) => canvas.classList.add('is-big'));
  document.getElementById('giftLater').addEventListener('click', () => { deps.audio.click(); deps.closeSheet(); });
  document.getElementById('giftWear').addEventListener('click', () => {
    deps.audio.click();
    S.tab = 'stuff';
    if (S.status) putOn({ ...S.status.look, [item.slot]: item.id });
    else openShop({ tab: 'stuff' });
  });
}

// Another device -----------------------------------------------------------------------------

async function makeCode() {
  const out = document.getElementById('shopLinkOut');
  deps.audio.click();
  out.innerHTML = '<p class="shop-note">Getting a code…</p>';
  try {
    const result = await ranked.linkCode();
    if (!result.code) throw new Error(result.error || 'no code');
    out.innerHTML = `<p class="shop-code" aria-label="Your code">${result.code.split('').join(' ')}</p>
      <p class="shop-note">On the other device, open the Shop, tap <b>Type its code</b>, and put this in within 10 minutes. It works once.</p>`;
  } catch (error) {
    console.error(error);
    out.innerHTML = '<p class="shop-note">Couldn’t get a code. Check your connection and try again.</p>';
  }
}

// A code comes from the device that has the name (Get a code, above), or from the admin's dashboard
// for a player whose browser forgot them. On a device with no name, the code's name goes on it and
// `then` runs (the Shop by default). A device that already has a name switches to the code's name;
// its old name stays on the server, just not on this device, and the game reloads as the new name.
export function openUseCode({ then = null } = {}) {
  const me = ranked.player();
  deps.openSheet(me ? 'Switch names' : 'Type the code', `<form id="codeForm" class="nick-form" novalidate>
      <p class="nick-lead">On the device that has your name, open the Shop, go to <b>My stuff</b>, and tap <b>Get a code</b>. Lost that device or name? Ask the person who runs Fihllion for a code.</p>
      ${me ? `<p class="shop-note code-note">This device is <b>${deps.esc(me.name)}</b> now. A code switches it to the code’s name, with that name’s Flakes and looks. ${deps.esc(me.name)} stays saved, but not on this device.</p>` : ''}
      <label class="label" for="codeInput">Code</label>
      <div class="nick-row">
        <input id="codeInput" class="nick-input shop-code-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="8" required>
        <button class="btn btn-primary" type="submit">Use it</button>
      </div>
      <p id="codeError" class="nick-error" role="alert"></p>
      <button id="codeBack" class="btn btn-quiet shop-back" type="button">Back</button>
    </form>`);
  const input = document.getElementById('codeInput');
  input.focus();
  document.getElementById('codeBack').addEventListener('click', () => { deps.audio.click(); openShop(); });
  document.getElementById('codeForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const error = document.getElementById('codeError');
    error.textContent = '';
    try {
      const result = await ranked.useLink(input.value);
      if (!result.key) {
        error.textContent = 'That code didn’t work. Check the letters. Each code works once, and a code from another device lasts 10 minutes.';
        return;
      }
      if (me) {
        switched(result.name);
        return;
      }
      deps.refreshTitle();
      if (then) then();
      else openShop();
    } catch (problem) {
      console.error(problem);
      error.textContent = 'Couldn’t check the code. Check your connection.';
    }
  });
}

// The switch worked. Everything on screen still belongs to the old name, so the game reloads once
// this closes, however it's closed.
function switched(name) {
  deps.openSheet('Switched', `<div class="shop-intro">
      <p class="shop-lead">This device is <b>${deps.esc(name)}</b> now.</p>
      <button id="codeDone" class="btn btn-primary" type="button">Done</button>
    </div>`);
  const sheet = document.getElementById('sheetBody').closest('dialog');
  sheet?.addEventListener('close', () => window.location.reload(), { once: true });
  document.getElementById('codeDone').addEventListener('click', () => {
    deps.audio.click();
    if (sheet?.open) deps.closeSheet();
    else window.location.reload();
  });
}

// Player cards -------------------------------------------------------------------------------
// Tapping a name on the leaderboard. Stats only, never answers.

export async function openCard(id, { name = '', back = null } = {}) {
  const { esc } = deps;
  deps.openSheet(name || 'Player', '<p class="empty">Loading their card…</p>');
  let data;
  try {
    data = await ranked.card(id);
  } catch (error) {
    console.error(error);
    data = { error: 'network' };
  }
  const backButton = back ? '<button id="cardBack" class="btn btn-quiet shop-back" type="button">Back to the leaderboard</button>' : '';
  if (!data || data.error) {
    deps.openSheet(name || 'Player', `<p class="empty">${data?.error === 'network' ? 'Couldn’t load their card. Check your connection.' : 'This card isn’t available.'}</p>${backButton}`);
    document.getElementById('cardBack')?.addEventListener('click', () => { deps.audio.click(); back(); });
    return;
  }
  const look = data.look || {};
  const background = artFor('card', look.card || 'sea');
  const nameColor = look.name ? artFor('name', look.name)?.css || '' : '';
  const title = look.title ? artFor('title', look.title)?.name : '';
  const s = data.stats;
  const me = ranked.player();
  const isMe = me && me.name === data.name;
  const stat = (label, value) => `<span>${label}</span><b>${value}</b>`;
  deps.openSheet(data.name, `<div class="player-card" style="background:${background.css}">
      <div class="player-card-fish" data-fish></div>
      <p class="player-card-name" style="${nameColor}">${esc(data.name)}</p>
      ${title ? `<p class="player-card-title">${esc(title)}</p>` : ''}
      ${data.badges.length ? `<div class="player-card-badges">${data.badges.map((badge) => `<span data-badge="${esc(badge)}" title="${esc(artFor('badge', badge)?.name || '')}"></span>`).join('')}</div>` : ''}
      <div class="player-card-stats">
        ${stat('Ranked Dailies', s.dailies)}
        ${stat('Best score', s.best)}
        ${stat('Average', s.average)}
        ${stat('One in a Fihllions', s.gems)}
        ${stat('Streak', `${s.streak} ${s.streak === 1 ? 'day' : 'days'}`)}
        ${s.bestFinish ? stat('Best finish', `#${s.bestFinish}`) : ''}
        ${stat('This week', s.week)}
      </div>
    </div>
    ${isMe && shopOpen() ? '<button id="cardShop" class="btn btn-quiet shop-back" type="button">Change your look</button>' : ''}
    ${backButton}`);
  const root = document.getElementById('sheetBody');
  const fish = lookFish(shown(look));
  fish.className = 'player-card-canvas';
  root.querySelector('[data-fish]').appendChild(fish);
  root.querySelectorAll('[data-badge]').forEach((node) => {
    const art = badgeTile(node.dataset.badge);
    art.className = 'shop-canvas shop-canvas-badge';
    art.setAttribute('role', 'img');
    art.setAttribute('aria-label', node.title);
    node.appendChild(art);
  });
  document.getElementById('cardBack')?.addEventListener('click', () => { deps.audio.click(); back(); });
  document.getElementById('cardShop')?.addEventListener('click', () => { deps.audio.click(); openShop({ tab: 'stuff' }); });
}

// The leaderboard ------------------------------------------------------------------------------

const fishURLs = new Map();
// A data URL of a player's fish for the podium. First place wears the crown, unless they've put on
// a hat of their own: then the hat shows instead.
export function podiumFish(look = {}, first = false) {
  const crown = first && !look.hat;
  const key = `${JSON.stringify(shown(look))}|${crown}`;
  if (!fishURLs.has(key)) fishURLs.set(key, lookFish(crown ? look : shown(look), { crown }).toDataURL());
  return fishURLs.get(key);
}
export const nameStyle = (look) => (look?.name ? artFor('name', look.name)?.css || '' : '');

// Results ------------------------------------------------------------------------------------

// What today's ranked Daily paid, under the score.
export async function sayRunPay(node) {
  if (!node || !shopOpen() || !ranked.player()) return;
  const status = await refreshShop();
  if (!node.isConnected || !status) return;
  if (status.paid !== null && status.paid !== undefined) {
    node.innerHTML = `+${flakes(status.paid)} Flakes · <button type="button" class="link-btn" data-shop>Shop</button>`;
    node.hidden = false;
    node.querySelector('[data-shop]').addEventListener('click', () => { deps.audio.click(); openShop(); });
  }
}

// A finished Endless dive pays a little, a few times a day.
export async function payEndless(node, dive, save) {
  if (!node || !shopOpen() || deps.banned()) return;
  if (!ranked.player()) {
    node.innerHTML = '<button type="button" class="link-btn" data-shop>Make a name</button> to earn Flakes for the shop.';
    node.hidden = false;
    node.querySelector('[data-shop]').addEventListener('click', () => { deps.audio.click(); openShop(); });
    return;
  }
  if (dive.paid) return;
  try {
    const result = await ranked.endlessPaid();
    if (result.error) return;
    dive.paid = true;
    save(dive);
    if (typeof result.flakes === 'number') store.set('shop.flakes', result.flakes);
    deps.refreshTitle();
    if (!node.isConnected) return;
    node.innerHTML = result.paid
      ? `+${flakes(result.paid)} Flakes${result.left ? ` · ${result.left} more paid ${result.left === 1 ? 'dive' : 'dives'} today` : ' · that’s all for today'}`
      : 'Endless has paid all it can today. Back tomorrow.';
    node.hidden = false;
  } catch (error) {
    console.error(error);
  }
}

export { flakes as flakesHTML };
