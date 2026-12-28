// PROTOTYPE - NOT FOR PRODUCTION
// Question: Chỉ canh và chạm thì có đủ vui để muốn bay thêm chuyến nữa không?
// Date: 2026-12-23
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  chutes: { value: 5, min: 1, max: 12, step: 1 },                 // parachutes per trip
  plane_speed: { value: 270, min: 100, max: 700, step: 10 },      // px per second at the start
  speed_per_continent: { value: 55, min: 0, max: 150, step: 5 },  // px per second added per continent traded
  radius_small: { value: 58, min: 25, max: 120, step: 1 },        // px, the smallest country
  radius_big: { value: 138, min: 60, max: 180, step: 1 },         // px, the biggest country
  easy_drops: { value: 3, min: 0, max: 10, step: 1 },             // first cards ever: countries drawn larger
  easy_scale: { value: 1.25, min: 1, max: 1.6, step: 0.05 },      // how much larger
  forgive: { value: 12, min: 0, max: 50, step: 1 },               // px outside the coast that still count
  gap: { value: 330, min: 100, max: 900, step: 10 },              // px of sea between two countries
  weave: { value: 150, min: 0, max: 200, step: 5 },               // px the route swings left and right
  weave_length: { value: 520, min: 200, max: 1500, step: 20 },    // px per radian of the swing
  fall_time: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 },     // seconds a parachute falls
  teach_slow: { value: 0.35, min: 0.1, max: 1, step: 0.05 },      // speed factor over the very first country
  leg_length: { value: 10, min: 3, max: 30, step: 1 },            // countries flown over before the next continent
  card_time: { value: 1.5, min: 0.5, max: 4, step: 0.1 },         // seconds a won postcard is shown
};
