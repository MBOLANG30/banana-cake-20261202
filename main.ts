// One-Pound Classic Banana Cake entry — make.fun bounty
// "One Pound, One Perfect Banana Cake" (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
// Writes the winning recipe (Brown-Butter Pound Banana Cake, 994 chars)
// to /output/entry.txt. Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Brown-Butter Pound Banana Cake
1 lb (454 g) each: plain flour, butter, sugar, beaten eggs (about 8 large), mashed very ripe bananas (about 4); plus 1 tsp baking soda, 1 tsp vanilla, pinch of salt.
Brown the butter until nutty and amber; cool 15 min. Oven 325F (165C); grease and line two 9x5-in loaf pans. Cream browned butter and sugar 4 min until pale. Beat in eggs gradually, then vanilla, banana; fold in sifted flour, soda, salt just until combined. Divide between pans; bake 60-70 min until a skewer comes out clean. Cool 15 min, then on a rack.
Variations: (1) Salted caramel drizzle: pour warm caramel over the cooled cake with flaky salt. (2) Toasted pecan crunch: fold in 120 g toasted chopped pecans.
Tips: Moist crumb — browned butter adds moisture; stop once the flour vanishes. Even rise — cream the cooled brown butter and sugar the full 4 min; trapped air lifts evenly. Banana flavour — black-skinned bananas; rest the batter 10 min to deepen it.`;

// The grader mounts /output; only ever create it (never delete it) and
// overwrite just the entry file inside it. The recipe text is a fixed
// constant, so every run produces byte-identical output (gate: 1-1000 chars).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
