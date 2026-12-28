// PROTOTYPE - NOT FOR PRODUCTION
// Question: Né vật cản và chờ dấu nước tiếp theo có đủ cuốn để chơi lại ngay không?
// Date: 2026-12-28
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  music: { value: 0.35, min: 0, max: 1, step: 0.05 }, // loudness of the beat, a share of volume
  speed_start: { value: 21, min: 8, max: 50, step: 1 }, // metres per second at take-off
  speed_ramp: { value: 0.24, min: 0, max: 1, step: 0.02 }, // metres per second gained each second
  speed_max: { value: 47, min: 15, max: 90, step: 1 }, // metres per second, never faster
  row_time_start: { value: 1.25, min: 0.5, max: 3, step: 0.05 }, // seconds between two rows of obstacles at take-off
  row_time_min: { value: 0.68, min: 0.45, max: 2, step: 0.02 }, // seconds between two rows at the hardest; under 0.5 a row can be unfair
  easy_until: { value: 15, min: 0, max: 60, step: 1 }, // seconds of only the easiest rows
  hard_from: { value: 40, min: 10, max: 120, step: 1 }, // seconds until the hard rows join
  hardest_from: { value: 85, min: 20, max: 300, step: 5 }, // seconds until rows are closest and hardest
  lane_time: { value: 0.15, min: 0.05, max: 0.5, step: 0.01 }, // seconds to slide one lane
  jump_time: { value: 0.64, min: 0.3, max: 1.2, step: 0.02 }, // seconds a climb lasts
  jump_height: { value: 2.3, min: 1, max: 5, step: 0.1 }, // metres a climb rises
  dive_time: { value: 0.62, min: 0.2, max: 1.2, step: 0.02 }, // seconds a dive lasts
  buffer_time: { value: 0.18, min: 0, max: 0.5, step: 0.02 }, // seconds an early climb is remembered
  forgive: { value: 0.18, min: 0, max: 0.6, step: 0.02 }, // metres of overlap that still count as a miss
  storm_time: { value: 8, min: 2, max: 20, step: 0.5 }, // seconds of clean flying until the storm falls back
  hit_slow: { value: 0.62, min: 0.2, max: 1, step: 0.02 }, // share of speed left right after a scrape
  hit_recover: { value: 1.8, min: 0.3, max: 5, step: 0.1 }, // seconds to get the speed back
  safe_time: { value: 1.3, min: 0.3, max: 3, step: 0.1 }, // seconds after a scrape when nothing hits
  country_length: { value: 85, min: 30, max: 300, step: 5 }, // metres of the smallest country
  country_size: { value: 18, min: 0, max: 80, step: 2 }, // metres more for each size step, 1 to 5
  first_gate: { value: 165, min: 60, max: 400, step: 10 }, // metres to the first border
  leg_countries: { value: 7, min: 2, max: 24, step: 1 }, // countries before the next continent
  coin_points: { value: 10, min: 0, max: 100, step: 1 }, // points a coin; a metre is 1
  trips_per_day: { value: 20, min: 1, max: 200, step: 1 }, // plays a day
  legendary_from: { value: 6, min: 0, max: 60, step: 1 }, // countries into a flight before a legendary can come
  mythic_from: { value: 15, min: 0, max: 80, step: 1 }, // countries into a flight before a mythic can come
  legendary_chance: { value: 0.25, min: 0, max: 1, step: 0.05 }, // chance a flight holds one missing legendary
  mythic_chance: { value: 0.0012, min: 0, max: 1, step: 0.0001 }, // chance a flight holds one missing mythic
  mythic_boost: { value: 25, min: 1, max: 1000, step: 5 }, // times as often once the player holds one mythic
  fresh_share: { value: 0.3, min: 0, max: 1, step: 0.05 }, // chance a border is picked among the missing countries only
  hard_apart: { value: 5, min: 1, max: 20, step: 1 }, // countries between two of those
  chain_legendary: { value: 4, min: 1, max: 12, step: 1 }, // rows flown clean before a legendary stamp
  chain_mythic: { value: 8, min: 1, max: 16, step: 1 }, // rows flown clean before a mythic stamp
  chain_pace: { value: 0.8, min: 0.6, max: 1, step: 0.02 }, // share of the usual time between rows inside a chain
  chain_time_min: { value: 0.56, min: 0.5, max: 1, step: 0.02 }, // seconds between those rows, never less
  // Coins, upgrades and prizes: this game's own. The 50 prizes are split 17 / 17 / 16 over the three games.
  points_common: { value: 10, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_rare: { value: 25, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_epic: { value: 60, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_legendary: { value: 150, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_mythic: { value: 400, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_continent: { value: 300, min: 0, max: 5000, step: 10 }, // coins for a whole continent
  extra_per_day: { value: 30, min: 0, max: 200, step: 1 }, // plays a day that coins and spare cards can buy, together
  up_levels: { value: 5, min: 1, max: 10, step: 1 }, // levels of each upgrade
  play_cost: { value: 500, min: 10, max: 20000, step: 10 }, // coins for one extra play
  up_cost: { value: 150, min: 10, max: 50000, step: 10 }, // coins for the first level of an upgrade
  up_growth: { value: 1.8, min: 1, max: 4, step: 0.05 }, // times dearer each level
  fuel_time: { value: 35, min: 5, max: 200, step: 1 }, // seconds in a full tank
  fuel_can: { value: 18, min: 1, max: 200, step: 1 }, // seconds one can gives
  fuel_gap: { value: 13, min: 3, max: 60, step: 1 }, // seconds of flight between two cans
  up_fuel: { value: 4, min: 0, max: 30, step: 1 }, // seconds more a level
  up_magnet: { value: 0.45, min: 0, max: 3, step: 0.05 }, // metres further a level
  up_armor: { value: 0.7, min: 0, max: 1.5, step: 0.1 }, // seconds sooner a level that the storm gives up
  scrap_coin_common: { value: 1, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_rare: { value: 2, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_epic: { value: 5, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_legendary: { value: 30, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_mythic: { value: 100, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_need_common: { value: 90, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_rare: { value: 60, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_epic: { value: 25, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_legendary: { value: 5, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_mythic: { value: 2, min: 1, max: 500, step: 1 }, // spares for one play
  prize_small_stock: { value: 10, min: 0, max: 1000, step: 1 }, // how many there are
  prize_small_sets: { value: 2, min: 1, max: 5, step: 1 }, // whole continents given up for it
  prize_medium_stock: { value: 5, min: 0, max: 1000, step: 1 }, // how many there are
  prize_medium_sets: { value: 3, min: 1, max: 5, step: 1 }, // whole continents given up for it
  prize_large_stock: { value: 2, min: 0, max: 1000, step: 1 }, // how many there are
  prize_large_sets: { value: 4, min: 1, max: 5, step: 1 }, // whole continents given up for it
};
