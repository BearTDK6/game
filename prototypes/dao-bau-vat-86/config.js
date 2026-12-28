// PROTOTYPE - NOT FOR PRODUCTION
// Question: Canh móc và kéo nhầm sự cố có đủ vui để chơi màn tiếp không?
// Date: 2026-12-28
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  trips_per_day: { value: 20, min: 1, max: 200, step: 1 }, // runs a day
  level_time: { value: 38, min: 15, max: 120, step: 1 }, // seconds in one level
  goal_start: { value: 200, min: 50, max: 3000, step: 10 }, // money the first level asks for
  goal_step: { value: 75, min: 0, max: 1500, step: 10 }, // money more each level
  supply_min: { value: 1.3, min: 1.1, max: 6, step: 0.1 }, // the stamps in the ground are worth at least this many times the goal
  boxes_start: { value: 9, min: 3, max: 20, step: 1 }, // mystery boxes on level 1
  boxes_step: { value: 1, min: 0, max: 4, step: 0.5 }, // more each level
  boxes_max: { value: 14, min: 3, max: 24, step: 1 }, // never more
  trouble_start: { value: 0.22, min: 0, max: 0.9, step: 0.02 }, // share of the boxes that hold trouble on level 1
  trouble_step: { value: 0.04, min: 0, max: 0.2, step: 0.01 }, // more each level
  trouble_max: { value: 0.42, min: 0, max: 0.9, step: 0.02 }, // never more
  true_rarity: { value: 0.65, min: 0, max: 1, step: 0.05 }, // chance a hard box holds its own rarity; otherwise one step lower, never higher
  home_share: { value: 0.5, min: 0, max: 1, step: 0.05 }, // chance a stamp comes from the continent on screen
  read_time: { value: 1.2, min: 0.3, max: 5, step: 0.1 }, // seconds an opened box ignores taps, so a stray one never hides the joke; then it stays until a tap
  value_growth: { value: 0.08, min: 0, max: 0.5, step: 0.01 }, // share a stamp is worth more each level
  swing_angle: { value: 70, min: 30, max: 80, step: 1 }, // degrees the hook swings to each side
  swing_speed: { value: 1.7, min: 0.5, max: 5, step: 0.1 }, // radians per second of the swing
  swing_growth: { value: 0.07, min: 0, max: 0.4, step: 0.01 }, // radians per second faster each level
  drop_speed: { value: 820, min: 200, max: 2000, step: 20 }, // px per second going down
  reel_speed: { value: 1000, min: 200, max: 2500, step: 20 }, // px per second coming up with nothing; divided by the weight
  grab_forgive: { value: 7, min: 0, max: 30, step: 1 }, // px around a thing that still catch
  // One line a kind of box: the smaller, the deeper and the more it runs, the rarer the stamp it can hold.
  odds_common: { value: 52, min: 0, max: 100, step: 1 }, // how often such a box comes, as a weight
  odds_rare: { value: 31, min: 0, max: 100, step: 1 }, // how often such a box comes, as a weight
  odds_epic: { value: 12, min: 0, max: 100, step: 1 }, // how often such a box comes, as a weight
  odds_legendary: { value: 6, min: 0, max: 100, step: 1 }, // how often such a box comes, as a weight
  odds_mythic: { value: 0.009, min: 0, max: 100, step: 0.001 }, // how often such a box comes, as a weight
  mythic_boost: { value: 40, min: 1, max: 1000, step: 5 }, // times as often once the player holds one mythic
  radius_common: { value: 44, min: 8, max: 90, step: 1 }, // px
  radius_rare: { value: 35, min: 8, max: 90, step: 1 }, // px
  radius_epic: { value: 29, min: 8, max: 90, step: 1 }, // px
  radius_legendary: { value: 22, min: 8, max: 90, step: 1 }, // px
  radius_mythic: { value: 18, min: 8, max: 90, step: 1 }, // px
  depth_common: { value: 0.02, min: 0, max: 1, step: 0.02 }, // the highest it can lie, as a share of the ground
  depth_rare: { value: 0.25, min: 0, max: 1, step: 0.02 }, // the highest it can lie, as a share of the ground
  depth_epic: { value: 0.5, min: 0, max: 1, step: 0.02 }, // the highest it can lie, as a share of the ground
  depth_legendary: { value: 0.62, min: 0, max: 1, step: 0.02 }, // the highest it can lie, as a share of the ground
  depth_mythic: { value: 0.84, min: 0, max: 1, step: 0.02 }, // the highest it can lie, as a share of the ground
  depth_end_common: { value: 0.55, min: 0, max: 1, step: 0.02 }, // the deepest it can lie
  depth_end_rare: { value: 0.72, min: 0, max: 1, step: 0.02 }, // the deepest it can lie
  depth_end_epic: { value: 0.92, min: 0, max: 1, step: 0.02 }, // the deepest it can lie
  depth_end_legendary: { value: 0.95, min: 0, max: 1, step: 0.02 }, // the deepest it can lie
  depth_end_mythic: { value: 1, min: 0, max: 1, step: 0.02 }, // the deepest it can lie
  run_common: { value: 0, min: 0, max: 500, step: 5 }, // px per second it runs from side to side
  run_rare: { value: 0, min: 0, max: 500, step: 5 }, // px per second it runs from side to side
  run_epic: { value: 0, min: 0, max: 500, step: 5 }, // px per second it runs from side to side
  run_legendary: { value: 95, min: 0, max: 500, step: 5 }, // px per second it runs from side to side
  run_mythic: { value: 165, min: 0, max: 500, step: 5 }, // px per second it runs from side to side
  weight_common: { value: 1.7, min: 1, max: 20, step: 0.1 }, // weight
  weight_rare: { value: 1.7, min: 1, max: 20, step: 0.1 }, // weight
  weight_epic: { value: 1.9, min: 1, max: 20, step: 0.1 }, // weight
  weight_legendary: { value: 1.9, min: 1, max: 20, step: 0.1 }, // weight
  weight_mythic: { value: 2.2, min: 1, max: 20, step: 0.1 }, // weight
  money_common: { value: 60, min: 0, max: 3000, step: 10 }, // money it brings in as well
  money_rare: { value: 90, min: 0, max: 3000, step: 10 }, // money it brings in as well
  money_epic: { value: 150, min: 0, max: 3000, step: 10 }, // money it brings in as well
  money_legendary: { value: 300, min: 0, max: 3000, step: 10 }, // money it brings in as well
  money_mythic: { value: 600, min: 0, max: 3000, step: 10 }, // money it brings in as well
  from_level_common: { value: 1, min: 1, max: 20, step: 1 }, // the first level it can come
  from_level_rare: { value: 1, min: 1, max: 20, step: 1 }, // the first level it can come
  from_level_epic: { value: 2, min: 1, max: 20, step: 1 }, // the first level it can come
  from_level_legendary: { value: 3, min: 1, max: 20, step: 1 }, // the first level it can come
  from_level_mythic: { value: 5, min: 1, max: 20, step: 1 }, // the first level it can come
  mythic_hide: { value: 0.42, min: 0, max: 0.8, step: 0.02 }, // share of the time a mythic is hidden, and cannot be caught
  mythic_blink: { value: 3.2, min: 1, max: 10, step: 0.1 }, // seconds from one hiding to the next
  // Flight trouble: what a box holds when it holds no stamp.
  delay_weight: { value: 14, min: 1, max: 25, step: 0.1 }, // weight
  lost_weight: { value: 5.5, min: 1, max: 25, step: 0.1 }, // weight
  heavy_weight: { value: 8, min: 1, max: 25, step: 0.1 }, // weight
  cancel_fee: { value: 40, min: 0, max: 500, step: 5 }, // money a cancelled trip takes
  heavy_fee: { value: 50, min: 0, max: 500, step: 5 }, // money heavy luggage takes
  trouble_value: { value: 1, min: 0, max: 100, step: 1 }, // money the rest of it brings
  // The shop.
  bomb_start: { value: 1, min: 0, max: 9, step: 1 }, // rope cuts at the start of a run
  bomb_cost: { value: 110, min: 0, max: 2000, step: 10 }, // money
  drink_cost: { value: 180, min: 0, max: 2000, step: 10 }, // money
  time_cost: { value: 140, min: 0, max: 2000, step: 10 }, // money
  drink_power: { value: 1.8, min: 1, max: 4, step: 0.1 }, // how much faster loads come up for one level
  time_extra: { value: 10, min: 1, max: 60, step: 1 }, // seconds more for one level
  cost_growth: { value: 0.12, min: 0, max: 1, step: 0.02 }, // share dearer each level
  // Coins, upgrades and prizes: this game's own. The 50 prizes are split 17 / 17 / 16 over the three games.
  points_common: { value: 0, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_rare: { value: 0, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_epic: { value: 0, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_legendary: { value: 0, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_mythic: { value: 0, min: 0, max: 5000, step: 5 }, // coins for a new one
  points_continent: { value: 3000, min: 0, max: 5000, step: 10 }, // coins for a whole continent
  extra_per_day: { value: 30, min: 0, max: 200, step: 1 }, // plays a day that coins and spare cards can buy, together
  up_levels: { value: 5, min: 1, max: 10, step: 1 }, // levels of each upgrade
  play_cost: { value: 8000, min: 10, max: 50000, step: 50 }, // coins for one extra play
  up_cost: { value: 2000, min: 10, max: 50000, step: 50 }, // coins for the first level of an upgrade
  up_growth: { value: 1.6, min: 1, max: 4, step: 0.05 }, // times dearer each level
  up_fuel: { value: 1, min: 0, max: 30, step: 1 }, // seconds more a level
  up_reel: { value: 0.04, min: 0, max: 0.5, step: 0.01 }, // share faster a level
  up_hook: { value: 1.5, min: 0, max: 20, step: 0.5 }, // px a level around cargo that still catch
  scrap_coin_common: { value: 20, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_rare: { value: 50, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_epic: { value: 120, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_legendary: { value: 400, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_coin_mythic: { value: 1500, min: 0, max: 10000, step: 1 }, // coins for one spare
  scrap_need_common: { value: 60, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_rare: { value: 25, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_epic: { value: 8, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_legendary: { value: 2, min: 1, max: 500, step: 1 }, // spares for one play
  scrap_need_mythic: { value: 1, min: 1, max: 500, step: 1 }, // spares for one play
  prize_small_stock: { value: 10, min: 0, max: 1000, step: 1 }, // how many there are
  prize_small_sets: { value: 2, min: 1, max: 5, step: 1 }, // whole continents given up for it
  prize_medium_stock: { value: 5, min: 0, max: 1000, step: 1 }, // how many there are
  prize_medium_sets: { value: 3, min: 1, max: 5, step: 1 }, // whole continents given up for it
  prize_large_stock: { value: 1, min: 0, max: 1000, step: 1 }, // how many there are
  prize_large_sets: { value: 4, min: 1, max: 5, step: 1 }, // whole continents given up for it
};
