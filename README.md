# The Alarm Clock's Funniest Excuse

[![Competition](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/ZhangHaozhi001/alarm-clock-funniest-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/ZhangHaozhi001/alarm-clock-funniest-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

My alarm clock had one job this morning, and it failed. This is the excuse it gave me — in its own words, one line, 95 characters, no apologies, just a contract dispute.

> I rang. You said "five more minutes" in your sleep, so I took it as a legally binding contract.

## How it works

Run `main.ts` and it writes that line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–100 characters, pure ASCII and non-empty; after writing it reads the file back and compares it character by character, so what lands on disk is exactly the line above — 95 characters, no trailing newline.

## License

MIT. See [LICENSE](LICENSE).
