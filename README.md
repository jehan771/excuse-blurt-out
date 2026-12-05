# excuse-blurt-out

[![competition](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/competitions/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/jehan771/excuse-blurt-out/rank.svg)](https://make.fun/competitions/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/jehan771/excuse-blurt-out/reward.svg)](https://make.fun/competitions/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

One line: the excuse a developer blurts out the instant the production database is gone.

> It asked 'are you sure?' — and I have never been more sure of anything, or more wrong.

## How it works

`main.ts` writes the line above, embedded as a constant, to `/output/entry.txt`.
It runs with no network and no input files, asserts the line is 1–140 characters,
clears only the *contents* of `/output` (never the directory itself), and asserts
`/output` stays readable before writing. The output is byte-identical on every run.

## License

MIT — see [LICENSE](LICENSE).
