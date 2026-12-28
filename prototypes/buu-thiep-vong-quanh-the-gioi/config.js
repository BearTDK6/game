// PROTOTYPE - NOT FOR PRODUCTION
// Question: Chỉ canh và chạm thì có đủ vui để muốn bay thêm chuyến nữa không?
// Date: 2026-12-23
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  trips_per_day: { value: 20, min: 1, max: 200, step: 1 }, // trips a day; raise it to test for longer
  chutes: { value: 3, min: 1, max: 12, step: 1 }, // parachutes per trip; every drop uses one, hit or miss
  plane_speed: { value: 340, min: 100, max: 700, step: 10 }, // px per second at the start of a trip
  speed_per_continent: { value: 30, min: 0, max: 150, step: 5 }, // px per second added per continent traded
  speed_ramp: { value: 6, min: 0, max: 40, step: 1 }, // px per second gained each second of a trip: waiting for an easy island costs
  speed_max: { value: 760, min: 300, max: 1200, step: 10 }, // px per second, never faster
  easy_drops: { value: 3, min: 0, max: 10, step: 1 }, // very first trip: this many bigger islands
  easy_scale: { value: 1.6, min: 1, max: 2, step: 0.05 }, // how much bigger than radius_big
  forgive: { value: 4, min: 0, max: 50, step: 1 }, // px outside the coast that still count
  gap: { value: 400, min: 100, max: 900, step: 10 }, // px of sea between two islands
  weave: { value: 150, min: 0, max: 200, step: 5 }, // px the route swings left and right
  weave_length: { value: 520, min: 200, max: 1500, step: 20 }, // px per radian of the swing
  fall_time: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 }, // seconds a parachute falls
  teach_slow: { value: 0.35, min: 0.1, max: 1, step: 0.05 }, // speed factor over the very first island
  wind_from_trip: { value: 3, min: 1, max: 20, step: 1 }, // the first trip with wind
  cost_common: { value: 50, min: 1, max: 10000, step: 10 }, // coins to buy a missing one
  cost_rare: { value: 150, min: 1, max: 10000, step: 10 }, // coins to buy a missing one
  cost_epic: { value: 500, min: 1, max: 10000, step: 10 }, // coins to buy a missing one
  craft_when_missing: { value: 3, min: 0, max: 24, step: 1 }, // buying opens when a continent lacks this many or fewer
  // One line a rarity: the rarer the island, the harder the drop.
  odds_common: { value: 44, min: 0, max: 100, step: 1 }, // how often such an island comes, as a weight
  odds_rare: { value: 28, min: 0, max: 100, step: 1 }, // how often such an island comes, as a weight
  odds_epic: { value: 16, min: 0, max: 100, step: 1 }, // how often such an island comes, as a weight
  odds_legendary: { value: 5, min: 0, max: 100, step: 1 }, // how often such an island comes, as a weight
  odds_mythic: { value: 0.008, min: 0, max: 100, step: 0.001 }, // how often such an island comes, as a weight
  mythic_boost: { value: 40, min: 1, max: 1000, step: 5 }, // times as often once the player holds one mythic
  radius_common: { value: 92, min: 14, max: 180, step: 1 }, // px, the island
  radius_rare: { value: 60, min: 14, max: 180, step: 1 }, // px, the island
  radius_epic: { value: 42, min: 14, max: 180, step: 1 }, // px, the island
  radius_legendary: { value: 30, min: 14, max: 180, step: 1 }, // px, the island
  radius_mythic: { value: 22, min: 14, max: 180, step: 1 }, // px, the island
  wind_common: { value: 0, min: 0, max: 250, step: 5 }, // px the wind carries the parachute, at most
  wind_rare: { value: 50, min: 0, max: 250, step: 5 }, // px the wind carries the parachute, at most
  wind_epic: { value: 75, min: 0, max: 250, step: 5 }, // px the wind carries the parachute, at most
  wind_legendary: { value: 100, min: 0, max: 250, step: 5 }, // px the wind carries the parachute, at most
  wind_mythic: { value: 130, min: 0, max: 250, step: 5 }, // px the wind carries the parachute, at most
  slide_common: { value: 0, min: 0, max: 150, step: 2 }, // px the island slides forward and back
  slide_rare: { value: 0, min: 0, max: 150, step: 2 }, // px the island slides forward and back
  slide_epic: { value: 40, min: 0, max: 150, step: 2 }, // px the island slides forward and back
  slide_legendary: { value: 62, min: 0, max: 150, step: 2 }, // px the island slides forward and back
  slide_mythic: { value: 84, min: 0, max: 150, step: 2 }, // px the island slides forward and back
  slide_speed_common: { value: 0, min: 0, max: 6, step: 0.1 }, // radians per second of the slide
  slide_speed_rare: { value: 0, min: 0, max: 6, step: 0.1 }, // radians per second of the slide
  slide_speed_epic: { value: 2, min: 0, max: 6, step: 0.1 }, // radians per second of the slide
  slide_speed_legendary: { value: 2.4, min: 0, max: 6, step: 0.1 }, // radians per second of the slide
  slide_speed_mythic: { value: 2.7, min: 0, max: 6, step: 0.1 }, // radians per second of the slide
  radius_shrink: { value: 1.5, min: 0, max: 10, step: 0.5 }, // px smaller per continent traded
  trip_islands: { value: 16, min: 4, max: 60, step: 1 }, // islands in one trip: the fuel
  mythic_from: { value: 8, min: 0, max: 60, step: 1 }, // islands into a trip before a mythic can come
  // Coins, upgrades and prizes: this game's own. The 50 prizes are split 17 / 17 / 16 over the three games.
  points_common: { value: 10, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_rare: { value: 25, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_epic: { value: 60, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_legendary: { value: 150, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_mythic: { value: 400, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_continent: { value: 300, min: 0, max: 5000, step: 10 }, // coins for a whole continent
  extra_per_day: { value: 30, min: 0, max: 200, step: 1 }, // plays a day that coins and spare cards can buy, together
  up_levels: { value: 5, min: 1, max: 10, step: 1 }, // levels of each upgrade
  play_cost: { value: 250, min: 10, max: 20000, step: 10 }, // coins for one extra play
  up_cost: { value: 150, min: 10, max: 50000, step: 10 }, // coins for the first level of an upgrade
  up_growth: { value: 1.8, min: 1, max: 4, step: 0.05 }, // times dearer each level
  up_fuel: { value: 2, min: 0, max: 10, step: 1 }, // islands more a level
  up_chute: { value: 2, min: 0, max: 20, step: 0.5 }, // px a level around an island that still count
  up_wing: { value: 0.08, min: 0, max: 0.2, step: 0.01 }, // share of the wind taken away a level
  coin_common: { value: 5, min: 0, max: 5000, step: 1 }, // coins for a hit
  coin_rare: { value: 10, min: 0, max: 5000, step: 1 }, // coins for a hit
  coin_epic: { value: 20, min: 0, max: 5000, step: 1 }, // coins for a hit
  coin_legendary: { value: 40, min: 0, max: 5000, step: 1 }, // coins for a hit
  coin_mythic: { value: 100, min: 0, max: 5000, step: 1 }, // coins for a hit
  scrap_coin_common: { value: 5, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_rare: { value: 15, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_epic: { value: 50, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_legendary: { value: 200, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_mythic: { value: 500, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_need_common: { value: 20, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_rare: { value: 8, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_epic: { value: 3, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_legendary: { value: 1, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_mythic: { value: 1, min: 1, max: 500, step: 1 }, // spares for one play
  prize_small_stock: { value: 10, min: 0, max: 1000, step: 1 }, // how many there are
  prize_small_sets: { value: 2, min: 1, max: 5, step: 1 }, // whole continents given up for it
  prize_medium_stock: { value: 5, min: 0, max: 1000, step: 1 }, // how many there are
  prize_medium_sets: { value: 3, min: 1, max: 5, step: 1 }, // whole continents given up for it
  prize_large_stock: { value: 2, min: 0, max: 1000, step: 1 }, // how many there are
  prize_large_sets: { value: 4, min: 1, max: 5, step: 1 }, // whole continents given up for it
};
