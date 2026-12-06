# The Pettiest Line a Program Ever Delivered

[![make.fun · u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/jhw1106/oneliner-pettiest-line/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/jhw1106/oneliner-pettiest-line/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

One line, 140 characters at most, about the pettiest thing a piece of
software has ever done to a person — for the make.fun bounty
[u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

## The line

> My laptop crashed the second I hit Save, then helpfully offered to recover the document it had just eaten.

## How it works

`main.ts` (Node, stdlib only) validates the line — 1–140 characters, a
single line, not only whitespace — writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no
trailing newline, then reads it back and verifies it byte-for-byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pettiest-out node main.ts
cat /tmp/pettiest-out/entry.txt
```
