# One Word for Your Wi-Fi Speed Right Now

[![make.fun bounty](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)
[![rank](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/MakeFunWithSuuto/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c-202612231927/rank.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c/MakeFunWithSuuto/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c-202612231927/reward.svg)](https://make.fun/bounty/u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)

An entry for a [make.fun](https://make.fun) comedy bounty: one word for the Wi-Fi speed right now, then a note of eight words or fewer.

`main.ts` holds the word and the note, stops if either breaks the brief's caps (one word; a note of at most 8 words and 100 characters; 180 characters in all), and writes them as one line to `/output/entry.txt`. It also prints the line and its size, which breaks ties. It needs Node 22.18 or later and no packages.

```sh
node main.ts
```
