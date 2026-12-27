// Balanced brackets checker: one verdict (true/false) per input line.
//
// Only the six ASCII bracket bytes ( ) [ ] { } count; every other byte is
// ignored, so scanning raw bytes is exact for valid UTF-8 input (no byte of
// a multi-byte UTF-8 sequence is below 0x80, so none can alias a bracket
// or the LF line separator). A line ends at LF (0x0A) and nowhere else:
// CR, VT, FF, U+0085, U+2028 and U+2029 are ordinary bytes inside a line.
// A stack holds the closing bracket expected for each open bracket, which
// handles nesting up to any depth iteratively (no recursion).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input").find((name) => name.endsWith(".in"));
if (!inputName) throw new Error("no .in file in /input");
const id = inputName.slice(0, -3);
const data = readFileSync(`/input/${inputName}`);

const LF = 0x0a;
// One lookup per byte: the matching closer for an opener, -1 for a closer,
// 0 for every other byte. A flat table keeps the 12 MB scan branch-light.
const KIND = new Int16Array(256);
KIND[0x28] = 0x29; // ( -> )
KIND[0x5b] = 0x5d; // [ -> ]
KIND[0x7b] = 0x7d; // { -> }
KIND[0x29] = KIND[0x5d] = KIND[0x7d] = -1;

const verdicts: string[] = [];
const stack: number[] = [];
let ok = true;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === LF) {
    verdicts.push(ok && stack.length === 0 ? "true" : "false");
    stack.length = 0;
    ok = true;
  } else if (!ok) {
    continue; // verdict already false; still need to find the line end
  } else if (KIND[byte] > 0) {
    stack.push(KIND[byte]);
  } else if (KIND[byte] < 0) {
    if (stack.pop() !== byte) ok = false;
  }
}
// Input ends with a trailing LF, so every line already produced a verdict
// and nothing follows it. A zero-byte input has no lines and no verdicts.

writeFileSync(`/output/${id}.out`, verdicts.length ? verdicts.join("\n") + "\n" : "");
