// The 3 AM Excuse — one line excusing a late arrival, blamed on
// a 3 AM negotiation with the ceiling fan. make.fun entry for
// u-hazel-walrus-38-4764-the-3-am-excuse-c1017878.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse is funny because the opponent is an appliance and
// the appliance won: the ceiling fan hums in a key that keeps
// its owner awake, and the negotiation lasted until morning.
// "I was not late" is the denial; the fan is the verdict.

import * as fs from "node:fs";

const excuse =
  "I was not late. I spent 3 AM negotiating with the ceiling fan, which hums in a key that keeps me awake, and the ceiling fan won.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`excuse must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("excuse must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(excuse);
console.log(`wrote /output/entry.txt (${excuse.length} characters)`);
console.log(excuse);
