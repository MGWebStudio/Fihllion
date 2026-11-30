-- A ranked Daily taken off the boards because its player was banned that day (removeToday in
-- ranked.js). It stays off once the ban is lifted. The player still sees their own result and can't
-- dive that Daily again, and the Flakes it paid are taken back. Moving the row back into runs puts it
-- back on the boards.
CREATE TABLE removed_runs (
  player INTEGER NOT NULL,
  day INTEGER NOT NULL,
  rounds TEXT NOT NULL,
  score INTEGER NOT NULL,
  score_was INTEGER,
  flags INTEGER NOT NULL,
  finished INTEGER,
  removed INTEGER NOT NULL, -- when the ban took it off (ms)
  PRIMARY KEY (player, day)
);
