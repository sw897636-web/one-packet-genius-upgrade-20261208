// One Packet, One Genius Upgrade
// make.fun bounty: u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Writes one vivid sentence (178 chars, pure ASCII) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), with no trailing newline.
// Node standard library only; no network.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Toast the brick in a dry pan as it sizzles, boil, shock it cold until it squeaks and plunge it into the fragrant broth with a pinch of salt: springy, chewy as ramen, never soggy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
