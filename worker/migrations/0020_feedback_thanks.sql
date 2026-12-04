-- Thanking a player for helpful feedback from the dashboard (POST /admin/thank): the first thanks
-- gives the Message in a Bottle badge, and every thanks pays Flakes (flakes row 'thanks:<feedback id>')
-- and pops a note in their game. `thanked` is when that feedback was thanked, so it's thanked once.
ALTER TABLE feedback ADD COLUMN thanked INTEGER;
