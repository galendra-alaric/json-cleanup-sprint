# JSON Cleanup Sprint

![make.fun bounty](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/galendra-alaric/json-cleanup-sprint/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/galendra-alaric/json-cleanup-sprint/reward.svg)

Entry for the [make.fun](https://make.fun) bounty "JSON Cleanup Sprint: One
Program, Perfect Output"
(https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` writes the judged program to `/output/entry.txt`: a Node.js 22
program (standard library only) that reads a JSON array of records from
stdin, keeps the first record for each `id` in one pass with a `Map`, sorts
the survivors by ascending numeric id (negatives and large safe integers
handled by an explicit comparator, never string order), and writes exactly
the resulting JSON array to stdout with every field preserved.

MIT licensed; see `LICENSE`.
