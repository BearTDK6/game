// PROTOTYPE - NOT FOR PRODUCTION
// Question: Canh móc và kéo nhầm sự cố có đủ vui để chơi màn tiếp không?
// Date: 2026-12-28
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  trips_per_day: { value: 10, min: 1, max: 200, step: 1 }, // runs a day
  level_time: { value: 45, min: 15, max: 120, step: 1 }, // seconds in one level
  goal_start: { value: 300, min: 50, max: 3000, step: 10 }, // money the first level asks for
  goal_step: { value: 170, min: 0, max: 1500, step: 10 }, // money more each level
  value_growth: { value: 0.08, min: 0, max: 0.5, step: 0.01 }, // share the gold is worth more each level
  supply_start: { value: 2.4, min: 1.1, max: 6, step: 0.1 }, // money in the ground on level 1, as a multiple of the goal
  supply_end: { value: 1.7, min: 1.1, max: 6, step: 0.1 }, // the same from level 6 on
  swing_angle: { value: 70, min: 30, max: 80, step: 1 }, // degrees the hook swings to each side
  swing_speed: { value: 1.7, min: 0.5, max: 5, step: 0.1 }, // radians per second of the swing
  swing_growth: { value: 0.07, min: 0, max: 0.4, step: 0.01 }, // radians per second faster each level
  drop_speed: { value: 820, min: 200, max: 2000, step: 20 }, // px per second going down
  reel_speed: { value: 1000, min: 200, max: 2500, step: 20 }, // px per second coming up with nothing; divided by the weight
  grab_forgive: { value: 7, min: 0, max: 30, step: 1 }, // px around a thing that still catch
  gold_small_radius: { value: 20, min: 8, max: 90, step: 1 }, // px
  gold_small_value: { value: 45, min: 1, max: 2000, step: 5 }, // money
  gold_small_weight: { value: 1.5, min: 1, max: 20, step: 0.1 }, // 1 is an empty hook
  gold_mid_radius: { value: 34, min: 8, max: 90, step: 1 }, // px
  gold_mid_value: { value: 110, min: 1, max: 2000, step: 5 }, // money
  gold_mid_weight: { value: 2.6, min: 1, max: 20, step: 0.1 }, // weight
  gold_big_radius: { value: 56, min: 8, max: 110, step: 1 }, // px
  gold_big_value: { value: 260, min: 1, max: 2000, step: 5 }, // money
  gold_big_weight: { value: 4.6, min: 1, max: 20, step: 0.1 }, // weight
  diamond_radius: { value: 17, min: 8, max: 90, step: 1 }, // px
  diamond_value: { value: 300, min: 1, max: 3000, step: 5 }, // money
  diamond_weight: { value: 1.2, min: 1, max: 20, step: 0.1 }, // weight
  // One line a rarity: the rarer the treasure, the smaller, the deeper and the more it runs.
  odds_common: { value: 50, min: 0, max: 100, step: 1 }, // how often it comes, as a weight
  odds_rare: { value: 30, min: 0, max: 100, step: 1 }, // how often it comes, as a weight
  odds_epic: { value: 15, min: 0, max: 100, step: 1 }, // how often it comes, as a weight
  odds_legendary: { value: 9, min: 0, max: 100, step: 1 }, // how often it comes, as a weight
  odds_mythic: { value: 6, min: 0, max: 100, step: 1 }, // how often it comes, as a weight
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
  treasures: { value: 3, min: 1, max: 8, step: 1 }, // treasures in a level; one fewer on level 1
  // Flight trouble: the worthless things.
  trouble_start: { value: 2, min: 0, max: 12, step: 1 }, // pieces of trouble on level 1
  trouble_step: { value: 1, min: 0, max: 4, step: 0.5 }, // more each level
  trouble_max: { value: 8, min: 0, max: 16, step: 1 }, // never more
  delay_radius: { value: 46, min: 10, max: 90, step: 1 }, // px
  delay_weight: { value: 14, min: 1, max: 25, step: 0.1 }, // weight
  gate_radius: { value: 42, min: 10, max: 90, step: 1 }, // px
  gate_weight: { value: 1.6, min: 1, max: 25, step: 0.1 }, // weight
  swap_radius: { value: 38, min: 10, max: 90, step: 1 }, // px
  swap_weight: { value: 1.6, min: 1, max: 25, step: 0.1 }, // weight
  cancel_radius: { value: 40, min: 10, max: 90, step: 1 }, // px
  cancel_weight: { value: 1, min: 1, max: 25, step: 0.1 }, // weight
  lost_radius: { value: 50, min: 10, max: 90, step: 1 }, // px
  lost_weight: { value: 5.5, min: 1, max: 25, step: 0.1 }, // weight
  heavy_radius: { value: 52, min: 10, max: 90, step: 1 }, // px
  heavy_weight: { value: 8, min: 1, max: 25, step: 0.1 }, // weight
  cancel_fee: { value: 40, min: 0, max: 500, step: 5 }, // money a cancelled trip takes
  heavy_fee: { value: 50, min: 0, max: 500, step: 5 }, // money heavy luggage takes
  trouble_value: { value: 1, min: 0, max: 100, step: 1 }, // money the rest of it brings
  // The shop.
  bomb_start: { value: 1, min: 0, max: 9, step: 1 }, // dynamite at the start of a run
  bomb_cost: { value: 110, min: 0, max: 2000, step: 10 }, // money
  drink_cost: { value: 180, min: 0, max: 2000, step: 10 }, // money
  time_cost: { value: 140, min: 0, max: 2000, step: 10 }, // money
  drink_power: { value: 1.8, min: 1, max: 4, step: 0.1 }, // how much faster loads come up for one level
  time_extra: { value: 10, min: 1, max: 60, step: 1 }, // seconds more for one level
  cost_growth: { value: 0.12, min: 0, max: 1, step: 0.02 }, // share dearer each level
  // Points and prizes: this game's own. The 50 prizes are split 17 / 17 / 16 over the three games.
  points_common: { value: 10, min: 0, max: 5000, step: 5 }, // points for a new one
  points_rare: { value: 25, min: 0, max: 5000, step: 5 }, // points for a new one
  points_epic: { value: 60, min: 0, max: 5000, step: 5 }, // points for a new one
  points_legendary: { value: 150, min: 0, max: 5000, step: 5 }, // points for a new one
  points_mythic: { value: 400, min: 0, max: 5000, step: 5 }, // points for a new one
  points_continent: { value: 300, min: 0, max: 5000, step: 10 }, // points for a whole continent
  prize_small_stock: { value: 10, min: 0, max: 1000, step: 1 }, // how many there are
  prize_small_cost: { value: 4500, min: 0, max: 20000, step: 100 }, // points it takes
  prize_medium_stock: { value: 5, min: 0, max: 1000, step: 1 }, // how many there are
  prize_medium_cost: { value: 5000, min: 0, max: 20000, step: 100 }, // points it takes
  prize_large_stock: { value: 1, min: 0, max: 1000, step: 1 }, // how many there are
  prize_large_cost: { value: 5500, min: 0, max: 20000, step: 100 }, // points it takes
};
