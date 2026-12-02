-- Gifts from the admin (node admin.mjs gift): a few items for one player to pick from, one to keep.
-- The game shows an open one when it opens and sends the pick to /ranked/gift (worker/src/shop.js);
-- the item goes in `owned` with how = 'gift'.
CREATE TABLE gifts (
  id INTEGER PRIMARY KEY,
  player INTEGER NOT NULL,   -- players.id
  items TEXT NOT NULL,       -- JSON, the item keys to pick from: ["skin:galaxy", "hat:propeller"]
  note TEXT,                 -- shown above the choices, or the game's own line when NULL
  at INTEGER NOT NULL,       -- when it was offered (ms)
  picked TEXT,               -- the item they kept, NULL until they pick
  picked_at INTEGER
);
CREATE INDEX gifts_by_player ON gifts (player, picked);
