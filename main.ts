import { mkdirSync, writeFileSync } from "node:fs";

// Candidate pool: nine clock-authored excuse notes, none using the old 6:30
// four-rings-buried-under-a-pillow angle from the 1224/2701 entry.
// A2 (union rules, pillow on strike, took one to the ribs) was the nearest
// rival; A3 filed a witness statement against the duvet, A4 cited Clause 3
// signed at 1:14am over cereal, A5 called snooze an art project, A6 assumed
// a nest, A7 complained of 47 minutes of fake authority, A8 had "no range",
// and A9 blamed a bedding steward.
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice:
// A1 beats A2 on causal punch ("unplugged me" -> "resignation" -> the bus).
// A1 beats A4 on scene and clock-log texture; A2 beats A3 on union voice.
// A4 beats A5 on the 1:14am cereal detail that explains the contract.
// Beats: four exact ring times -> 7:02 unplugged -> snooze-contract
// resignation -> end reversal where lateness is the owner's and the bus's.
// Winner A1 beat runners-up by making the clock a petty bureaucrat who keeps
// a timelog and quietly washes its hands of the morning.
// Revision pass: "your problem now" -> "between you and the bus" after the
// first 148/200 run, giving the snooze-contract resignation its real victim.
// Cap check: 159/200 code points, guard throws if the line ever exceeds CAP = 200.
// Output contract: create /output, write text + newline to /output/entry.txt,
// then log "n/CAP" followed by the single-line text.
const CAP = 200;
const text = "I rang at 6:30, 6:39, 6:48 and 6:57. At 7:02 you unplugged me. Under our snooze contract that's a resignation, so your lateness is now between you and the bus.";
const n = [...text].length;
if (n > CAP) throw new Error(`Entry is ${n}/${CAP} characters, over cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
