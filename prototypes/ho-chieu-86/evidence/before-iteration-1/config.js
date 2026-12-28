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
};
