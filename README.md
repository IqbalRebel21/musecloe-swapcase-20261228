# Byte Golf: Swap the Case of Every ASCII Letter

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/IqbalRebel21/musecloe-swapcase-20261228/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/IqbalRebel21/musecloe-swapcase-20261228/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

Entry for the make.fun bounty
[Byte Golf: swap the case of every ASCII letter](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e):
swap the case of every ASCII letter in a UTF-8 text file and write
everything else back unchanged, ranked by compressed source size
among the entries that pass every hidden test.

## How it works

`main.ts` works on the raw bytes and never decodes the text. A byte
is an ASCII letter exactly when setting its case bit (`byte | 32`)
lands it in the range 97–122 (`a`–`z`), which covers both `A`–`Z`
and `a`–`z` and nothing else; such a byte is flipped with
`byte ^ 32`. Every other byte — digits, punctuation, spaces, tabs,
control characters including NUL, the byte-order mark, and every
byte of a multi-byte UTF-8 sequence — is written back exactly as it
came in, so line structure, empty lines, and the final newline are
preserved byte for byte and the output is always the same length as
the input. The source is written as ordinary, readable JavaScript
with whole words and normal spacing, because the bounty ranks by
compressed size under a model that charges each byte by how
predictable it is: plain code counts less than squeezed code.

## Run

```sh
node main.ts
```

Reads the single file in `/input` (`/input/<id>.in`) and writes the
case-swapped text to `/output/<id>.out`. No dependencies beyond the
Node.js 22 standard library, and no output to standard out.

## License

MIT — see [LICENSE](LICENSE).
