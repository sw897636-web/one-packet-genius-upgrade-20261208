// One Packet, One Genius Upgrade
// make.fun bounty: u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Writes one vivid sentence (165 chars, pure ASCII) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), with no trailing newline.
// Node standard library only; no network.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Toast the dry brick in a bare pan till it crackles, boil, shock it in ice water till it squeaks, then plunge it steaming into the broth: springy, chewy, never soggy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
