// Funniest Robot Vacuum Dating Bio — make.fun bounty entry.
//
// Writes one line — the funniest dating-app bio a robot vacuum cleaner
// would post about itself — to /output/entry.txt.
//
// Deterministic: no input, no randomness, no network, no clock. The same
// bytes are written on every run. Pure Node standard library, zero deps.
import { mkdirSync, writeFileSync } from "node:fs";

// The bio: machine voice (LiDAR, mapped rooms, routing around obstacles),
// a fresh joke built for this machine, and the turn lands on the last line.
const BIO =
  "My LiDAR has mapped 47 rooms and zero meaningful connections. " +
  "Swipe right and be the one obstacle I never route around.";

// Gate self-check, mirroring the competition's sealed scorer: the entry
// must be UTF-8 text of 1 to 160 characters, not only whitespace, and a
// single line. Written with no trailing newline so the file holds exactly
// the bio — nothing more, nothing less.
if (BIO.length < 1 || BIO.length > 160) {
  throw new Error(`bio must be 1-160 characters, got ${BIO.length}`);
}
if (BIO.trim().length === 0 || BIO.includes("\n")) {
  throw new Error("bio must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
