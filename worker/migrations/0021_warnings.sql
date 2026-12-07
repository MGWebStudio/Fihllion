-- Warnings from the admin, sent from the dashboard's player panel (POST /admin/warn), and anything
-- taken back with them: items and Flakes. The game shows a warning once, when it opens, until the
-- player taps I understand (POST /ranked/understood). A quiet one is never shown: it only keeps a
-- record of what was taken back and why. Undoing one gives back what it took and, if it wasn't seen
-- yet, it never shows.
CREATE TABLE warnings (
  id INTEGER PRIMARY KEY,
  player INTEGER NOT NULL,   -- players.id
  reason TEXT NOT NULL,      -- what the player reads (or the admin's own note, when quiet)
  took TEXT,                 -- JSON {"items": ["skin:koi"], "flakes": 200}, or NULL when nothing was taken
  quiet INTEGER NOT NULL DEFAULT 0,
  at INTEGER NOT NULL,       -- when it was sent (ms)
  seen_at INTEGER,           -- when they tapped I understand (ms)
  undone_at INTEGER          -- when the admin undid it (ms)
);
CREATE INDEX warnings_by_player ON warnings (player, seen_at);

-- Items taken back. The row stays while the item is gone, so the shop doesn't give an earned badge
-- (a Crown, Golden Scales) straight back the next time it checks, and undoing puts the item back as
-- it was. A bought item can be bought again; its Flakes stay spent (the flakes row moves from
-- 'buy:<item>' to 'taken:<warning>:<item>').
CREATE TABLE taken (
  player INTEGER NOT NULL,
  item TEXT NOT NULL,        -- 'skin:koi'
  how TEXT NOT NULL,         -- how they had it: 'buy' | 'earn' | 'gift'
  had_at INTEGER NOT NULL,   -- when they got it (owned.at)
  warning INTEGER NOT NULL,  -- warnings.id
  at INTEGER NOT NULL,       -- when it was taken (ms)
  PRIMARY KEY (player, item)
);
