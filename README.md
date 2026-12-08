# One Packet, One Genius Upgrade

[![make.fun](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![make.fun rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/sw897636-web/one-packet-genius-upgrade-20261208/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![make.fun reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/sw897636-web/one-packet-genius-upgrade-20261208/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for the [One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8) bounty on [make.fun](https://make.fun): one vivid sentence naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The entry

> Toast the dry brick in a bare pan till it crackles, boil, shock it in ice water till it squeaks, then plunge it into steaming broth: nutty, springy, never soggy.

- Characters: **161** (verified with Python, limit 1–180)
- Pure ASCII, one sentence, no trailing newline in the output file.

## Why this upgrade

Three moves, in order: toast the dry brick in a bare pan till it crackles, boil, then shock it in ice water — the ramen-shop *shime* that stops the cooking and firms the bite — and plunge it into steaming broth. A home cook can do it tonight with one pan and ice. The upgrade is a technique, not another topping. The sentence carries it in sound ("crackles", "squeaks"), taste ("nutty", the toast echoing back at the end) and texture ("springy"), and lands on "never soggy".

Seven candidates were scored against the judge's five criteria in [`candidates.md`](candidates.md); the line was revised four times against Quick reviews (21/25, then 23/25, then 24/25, then 24/25).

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
