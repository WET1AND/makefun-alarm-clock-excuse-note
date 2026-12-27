// Candidate pool (8): 6:30 + eleven minutes / phone, bra, Tuesday receipt / can't see their face;
// nine-minute negotiation with a self who owns a house in Portugal;
// full-fidelity chirp / snooze bar as emotional support button, seven times;
// unplugged Sunday for earbuds / screaming into a wall; 8:12 arrival / sock thrown at face;
// face-down under a 2018 novel; 85 decibels / finishing a dream in which they were late;
// before the sun, before the kettle, before mercy / duvet until 7:19.
// Ranking axes: specificity, twist, numbers, scene, memorability, voice.
// Pairwise: buried-under-objects beats the 2018 novel (three objects and airtight logic),
// beats Portugal (psychology instead of clock mechanics), beats before-mercy (no concrete excuse),
// beats unplugged (owner's fault, not a petty excuse), beats dream (absurd, not almost reasonable),
// beats sock and emotional support button (weaker clock voice).
// Beats: exact 6:30 performance, three ordinary bedside objects, a number, then the cold
// mechanical conclusion that a clock cannot wake a face it cannot see.
// Why winner: petty, specific and almost reasonable, with the object's own dignity intact.
// Cap: code-point guard throws above 200; aim 130-195.
// Output contract: mkdirSync /output, write entry.txt with newline, log n/CAP plus text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text = "I rang punctually at 6:30, four times and at full volume, but they had buried me under a phone, a bra and a receipt from Tuesday, and I cannot wake a face I cannot see.";

const n = [...text].length;
if (n > CAP) {
  throw new Error(`Over cap: ${n}/${CAP}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
