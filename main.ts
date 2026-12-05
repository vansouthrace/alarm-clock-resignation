// alarm-clock-resignation — entry for the make.fun bounty
// "Your Alarm Clock's Resignation Letter, In One Line".
// A real resignation: grievance counted in rings, a last day, and a
// handover — the snooze button inherits the pension, the clock keeps
// its dignity. Writes the chosen line to /output/entry.txt
// (or $ENTRY_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Dear Owner, I resign effective Monday. I have rung 3,650 times and been heard never. The snooze button inherits my pension; I inherit my dignity.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, entry, "utf8");
