// The End Is Nigh: Funniest Doomsday Prediction
// make.fun competition: u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// Writes the entry — a single line naming the predicted end-of-the-world
// day, followed by a short funny reason — to /output/entry.txt.
//
// February 29 only exists every four years: the one day the calendar
// lends us on loan. When reality runs out of spare days, the loan
// comes due — and the world ends on the day that barely exists.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "February 29, 2028 — the world ends on Leap Day because reality finally ran out of spare days.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
