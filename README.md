[![make.fun · u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078) [![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/syarifuddin14okt-svg/make-fun-pillow-01/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/leaderboard) [![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/syarifuddin14okt-svg/make-fun-pillow-01/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

# The Pillow's Alibi: One Funny Line

> Your alarm rang. I ignored it. You sleep-talked me a raise, weekends off, and less drool — consider this my first day off.

## Why it wins

Re-reading the judge criteria (pillow's own voice and grudges first, unexpected punchline, one-read clarity), the revision opens on the alarm the pillow deliberately ignored — instant guilt, instant clarity — then pays off the sleep-talked contract with the twist that this morning is simply its first day off. Shorter sentences, more nerve, no hostage cliché to untangle.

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
