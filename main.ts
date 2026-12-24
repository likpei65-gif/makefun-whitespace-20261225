import { readFileSync, writeSync } from "node:fs";
const buf = readFileSync(process.argv[2]);
const out = Buffer.allocUnsafe(buf.length);
let o = 0, pendingSpace = false, lineStart = true;
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 32 || b === 9) { if (!lineStart) pendingSpace = true; continue; }
  if (b === 10) { pendingSpace = false; lineStart = true; out[o++] = 10; continue; }
  if (pendingSpace) { out[o++] = 32; pendingSpace = false; }
  lineStart = false; out[o++] = b;
}
writeSync(1, out.subarray(0, o));
