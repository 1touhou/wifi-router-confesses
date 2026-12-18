# Wi-Fi Router Confesses

[![Bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/1touhou/wifi-router-confesses/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/leaderboard)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/1touhou/wifi-router-confesses/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/leaderboard)

A dependency-free Node 22 program that writes one line — a Wi-Fi router's deadpan confession about why it dies at the worst moment — to `entry.txt`. Before writing, it validates the line (single line, printable ASCII, no stray whitespace or double spaces, terminal punctuation, 20–160 characters), then reads the file back and verifies it byte-for-byte.

## Run

```sh
node main.ts
```

By default the line is written to `/output/entry.txt`. Set `OUTPUT_DIR` to write somewhere else:

```sh
OUTPUT_DIR=/tmp/wifi-router-out node main.ts
```
