-- The shop (Dec 2026). Flakes are earned by playing and spent on looks for the goldfish. See src/shop.js
-- and js/shop.js.

-- Every Flake earned or spent, one row each. `why` says what for and can only happen once per
-- player: 'run:<day>' (a ranked Daily), 'endless:<day>:<n>' (the nth paid Endless dive that day),
-- 'buy:<item>' (negative), 'admin:<note>'. A player's Flakes are the sum of their rows.
CREATE TABLE flakes (
  player INTEGER NOT NULL,
  why TEXT NOT NULL,
  amount INTEGER NOT NULL,
  at INTEGER NOT NULL,                    -- ms
  PRIMARY KEY (player, why)
);

-- What each player has: bought, earned (badges, Golden Scales) or given by the admin. Free and
-- default items (the Santa hat, the Open Sea card) aren't stored; everyone has them.
CREATE TABLE owned (
  player INTEGER NOT NULL,
  item TEXT NOT NULL,                     -- 'skin:koi', 'badge:founder'
  how TEXT NOT NULL,                      -- 'buy' | 'earn' | 'gift'
  at INTEGER NOT NULL,
  PRIMARY KEY (player, item)
);

-- Short codes for putting a player's account on another device (a phone, say), so both share one
-- set of Flakes. A code works once, for 10 minutes.
CREATE TABLE links (
  code TEXT PRIMARY KEY,
  player INTEGER NOT NULL,
  expires INTEGER NOT NULL                -- ms
);

-- A linked device gets its own secret key for the same player; players.key_hash stays the first
-- device's. Only hashes are kept, the same as players.key_hash.
CREATE TABLE device_keys (
  key_hash TEXT PRIMARY KEY,
  player INTEGER NOT NULL,
  at INTEGER NOT NULL                     -- ms
);

-- What the player wears, as JSON {"skin": "koi", "hat": "santa", ...}, and the last day their earned
-- badges were checked.
ALTER TABLE players ADD COLUMN look TEXT;
ALTER TABLE players ADD COLUMN shop_day INTEGER;
