# First to pass: balanced brackets checker

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rizalarkana77/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rizalarkana77/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Entry for the make.fun competition "First to pass: balanced brackets
checker": for each line of the input file, write `true` when its brackets
`( ) [ ] { }` are balanced and properly nested, otherwise `false`, one
verdict per line. `main.ts` (Node.js 22, standard library only) scans the
raw input bytes with an explicit stack of expected closers — exact for
UTF-8 because no multi-byte sequence contains a byte below 0x80 — treats
LF as the only line separator, and writes the verdicts to the matching
`/output/<id>.out` file.
