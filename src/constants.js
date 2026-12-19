// Truck / world dimensions (CSS pixels, truck local coordinates).
// Origin = centre of the cargo container. +x = truck front, +y = down, +z = towards viewer.
export const CARGO = { L: 380, H: 200, W: 180 };
export const WHEEL = { r: 38, y: 141, half: 14 };

export const START_X = -1500; // where the truck starts (far off the left edge)
export const TRUCK_CENTER_X = 92; // visual centre of the whole long-nose truck (cab included)

// Scroll timeline. Every pair is [start, end] as a fraction (0 → 1) of the page scroll.
export const T = {
  drive: [0.0, 0.28], // truck drives in from the left and brakes in the centre
  orbit: [0.33, 0.55], // camera swings around to the back of the truck
  doors: [0.57, 0.7], // rear container doors open
  packs: [0.68, 1.0], // noodle packs come out
};
