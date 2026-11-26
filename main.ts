// make.fun Mini entry: "One Line to Your Younger Self"
// A tiny Node 22 program (standard library only, no network). It writes a
// single line to send back to a younger self to <output>/entry.txt and
// reports its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, from an older self who has seen how it all turns out: the
// fringe, the boy, and the joke investment that stops being a joke.
// Only an older self could write it: three specific regrets in one
// breath, with the punchline landing on the investment.
const LINE =
  "That fringe is not a personality, the boy who 'needs space' needs it forever, and the bitcoin you keep laughing at will pay for this advice. Trust me — I checked.";

// The bounty's gate: UTF-8 text, 1 to 200 characters, exactly one line,
// and not blank. Count code points, not UTF-16 units, so the em dash
// counts as one character.
function checkLine(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 200 || text.includes("\n")) {
    throw new Error(`line must be one line of 1-200 characters, got ${n}`);
  }
  return n;
}

const chars = checkLine(LINE);

// Write the line. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the line — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
