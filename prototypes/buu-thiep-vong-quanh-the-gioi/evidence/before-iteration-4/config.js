// PROTOTYPE - NOT FOR PRODUCTION
// Question: Chỉ canh và chạm thì có đủ vui để muốn bay thêm chuyến nữa không?
// Date: 2026-12-23
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  trips_per_day: { value: 10, min: 1, max: 200, step: 1 }, // trips a day; raise it to test for longer
  chutes: { value: 3, min: 1, max: 12, step: 1 }, // parachutes per trip; every drop uses one, hit or miss
  plane_speed: { value: 340, min: 100, max: 700, step: 10 }, // px per second at the start of a trip
  speed_per_continent: { value: 30, min: 0, max: 150, step: 5 }, // px per second added per continent traded
  speed_ramp: { value: 6, min: 0, max: 40, step: 1 }, // px per second gained each second of a trip: waiting for an easy island costs
  speed_max: { value: 760, min: 300, max: 1200, step: 10 }, // px per second, never faster
  radius_small: { value: 46, min: 25, max: 120, step: 1 }, // px, the smallest island
  radius_big: { value: 84, min: 50, max: 180, step: 1 }, // px, the biggest island
  radius_shrink: { value: 3, min: 0, max: 10, step: 1 }, // px smaller per continent traded
  easy_drops: { value: 3, min: 0, max: 10, step: 1 }, // very first trip: this many bigger islands
  easy_scale: { value: 1.6, min: 1, max: 2, step: 0.05 }, // how much bigger than radius_big
  forgive: { value: 4, min: 0, max: 50, step: 1 }, // px outside the coast that still count
  gap: { value: 400, min: 100, max: 900, step: 10 }, // px of sea between two islands
  weave: { value: 150, min: 0, max: 200, step: 5 }, // px the route swings left and right
  weave_length: { value: 520, min: 200, max: 1500, step: 20 }, // px per radian of the swing
  fall_time: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 }, // seconds a parachute falls
  teach_slow: { value: 0.35, min: 0.1, max: 1, step: 0.05 }, // speed factor over the very first island
  wind_from_trip: { value: 3, min: 1, max: 20, step: 1 }, // the first trip with wind
  wind: { value: 70, min: 0, max: 200, step: 5 }, // px the strongest wind carries a parachute, first continent
  wind_per_continent: { value: 12, min: 0, max: 60, step: 2 }, // px more per continent traded
  drift: { value: 24, min: 0, max: 120, step: 2 }, // px islands slide sideways, from the second continent
  drift_per_continent: { value: 8, min: 0, max: 40, step: 1 }, // px more per continent after that
  drift_speed: { value: 1.8, min: 0, max: 6, step: 0.1 }, // radians per second of the slide
  odds_common: { value: 60, min: 0, max: 100, step: 0.5 }, // percent; a rarity the continent lacks is shared out
  odds_rare: { value: 26, min: 0, max: 100, step: 0.5 }, // percent
  odds_epic: { value: 10.5, min: 0, max: 100, step: 0.5 }, // percent
  odds_legendary: { value: 3, min: 0, max: 100, step: 0.1 }, // percent
  odds_mythic: { value: 0.5, min: 0, max: 100, step: 0.1 }, // percent
  pity: { value: 200, min: 10, max: 1000, step: 10 }, // envelopes without a mythic before one is certain
  dust_common: { value: 1, min: 0, max: 100, step: 1 }, // pieces for a duplicate
  dust_rare: { value: 3, min: 0, max: 100, step: 1 }, // pieces
  dust_epic: { value: 10, min: 0, max: 200, step: 1 }, // pieces
  dust_legendary: { value: 40, min: 0, max: 400, step: 5 }, // pieces
  dust_mythic: { value: 100, min: 0, max: 1000, step: 5 }, // pieces
  cost_common: { value: 10, min: 1, max: 1000, step: 1 }, // pieces to trade for a missing one
  cost_rare: { value: 30, min: 1, max: 1000, step: 5 }, // pieces
  cost_epic: { value: 100, min: 1, max: 2000, step: 5 }, // pieces
  cost_legendary: { value: 400, min: 1, max: 5000, step: 10 }, // pieces
  craft_when_missing: { value: 3, min: 0, max: 24, step: 1 }, // trading pieces opens when a continent lacks this many or fewer
};
