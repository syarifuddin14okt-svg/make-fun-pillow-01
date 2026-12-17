[![make.fun · u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078) [![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/syarifuddin14okt-svg/make-fun-pillow-01/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/leaderboard) [![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/syarifuddin14okt-svg/make-fun-pillow-01/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

# The Pillow's Alibi: One Funny Line

> I didn't make you late; I held your head hostage until you honored last night's sleep-talk promise: weekends off, a wash, and less drool.

## Why it wins

The pillow speaks for itself, with a grudge (drool, no wash) and a hostage negotiation nobody saw coming.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/test-pillow node main.ts
cat /tmp/test-pillow/entry.txt
```

Node 22+, standard library only. `main.ts` validates the line against the
160-character gate and the brief's form, writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads it
back and verifies it byte for byte. Deterministic: no network, no model
call, no randomness.

## License

MIT — see [LICENSE](LICENSE).
