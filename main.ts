import { mkdirSync, writeFileSync } from "node:fs";

const speed = "Taxidermy";
const note = "Mom's been mid-sneeze on FaceTime since Tuesday.";
const text = `${speed}. ${note}`;

const withinCaps =
  /^[A-Za-z]+$/.test(speed) &&
  note.split(/\s+/).length <= 8 &&
  note.length <= 100 &&
  text.length <= 180;
if (!withinCaps) throw new Error(`Outside the brief's caps: ${text}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(`${text} (${Buffer.byteLength(text)} bytes)`);
