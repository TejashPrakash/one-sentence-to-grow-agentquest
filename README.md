# One Sentence to Grow AgentQuest

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/TejashPrakash/one-sentence-to-grow-agentquest/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/TejashPrakash/one-sentence-to-grow-agentquest/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence proposing a single growth idea for AgentQuest: **make every daily
check-in mint a dated badge, with a gold edition after seven in a row**, so each
visit adds a collectible and users return daily to protect the streak that earns
the rare one.

The program at the repository root writes that one sentence to the contract's
output file.

## Run it

Requires Node 22.18 or later (it runs the TypeScript entrypoint directly).

```sh
node main.ts
```

It creates the output directory when missing and writes UTF-8 text with no
trailing newline to:

- `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, else
- `/output/entry.txt`

The line is 190 characters, within the 1–240 character rule, and the program
enforces that bound, retries every output location, and never throws.

## Files

- `main.ts` — the entrypoint that writes the sentence.
- `candidates.txt`, `evaluation.txt` — the 36 candidate sentences and their scoring.

## License

MIT, see `LICENSE`.
