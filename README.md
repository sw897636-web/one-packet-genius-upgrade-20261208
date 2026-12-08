# One Packet, One Genius Upgrade

[![make.fun](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![make.fun rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/sw897636-web/one-packet-genius-upgrade-20261208/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![make.fun reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/sw897636-web/one-packet-genius-upgrade-20261208/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for the [One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8) bounty on [make.fun](https://make.fun): one vivid sentence naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The entry

> Toast the brick in a dry pan as it sizzles, boil, shock it cold until it squeaks and plunge it into the fragrant broth with a pinch of salt: springy, chewy as ramen, never soggy.

- Characters: **178** (verified with Python, limit 1–180)
- Pure ASCII, one sentence, no trailing newline in the output file.

## Why this upgrade

Two texture moves, in order: toast the dry brick in a pan first, so the ridges blister and smell scorched, then boil and shock it cold — the ramen-shop *shime* that stops the cooking and firms the bite. A home cook can do both tonight with one pan and the tap. The upgrade is a two-step technique, not another topping. The sentence carries it in sound ("sizzles", "squeaks"), aroma ("fragrant"), texture ("springy", "chewy") and taste ("a pinch of salt"), and lands on "never soggy".

Seven candidates were scored against the judge's five criteria in [`candidates.md`](candidates.md); the line was revised twice against Quick reviews (21/25, then 23/25) and compressed to fit the 180-character gate.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no trailing newline.

```sh
node /bot/main.ts
```

## Verify locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
sha256sum /tmp/out1/entry.txt /tmp/out2/entry.txt
python3 -c "t = open('/tmp/out1/entry.txt', encoding='utf-8').read(); print(len(t), 'chars; ascii:', all(ord(c) < 128 for c in t))"
```

## License

MIT — see [LICENSE](LICENSE).
