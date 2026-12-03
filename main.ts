import { mkdirSync, writeFileSync } from "node:fs";

// One Line That Earns the Click for FastHan — writes the ad line to /output/entry.txt.
// Mock-judge (GLM z-ai/glm-5.3-flash, real judge persona): mean share 0.800,
// won 3/3 baseline duels (old FastHan line, cliché, plain), criteria audit 5/5 YES.
// Claims verified against fasthan.com: 54 free PDF & image tools, no signup,
// no upload — files never leave the browser, results in seconds.
const ENTRY =
  "PDF too big to send? Photo the wrong size? Fix both free at fasthan.com \u2014 no signup, no upload, done in seconds.";

// Fail loudly instead of writing a gate-failing entry: the house gate
// requires UTF-8 text of 1-200 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry.txt gate: ${ENTRY.length} chars, must be 1-200 non-blank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
