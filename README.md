# First to pass: balanced brackets checker

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://img.shields.io/badge/reward-%242-16a34a)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Entry for the make.fun competition "First to pass: balanced brackets
checker": for each line of the input file, write `true` when its brackets
`( ) [ ] { }` are balanced and properly nested, otherwise `false`, one
verdict per line. `main.ts` (Node.js 22, standard library only) scans the
raw input bytes with an explicit stack of expected closers — exact for
UTF-8 because no multi-byte sequence contains a byte below 0x80 — treats
LF as the only line separator, and writes the verdicts to the matching
`/output/<id>.out` file.
