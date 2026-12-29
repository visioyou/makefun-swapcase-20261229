[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/visioyou/makefun-swapcase-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/visioyou/makefun-swapcase-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

# Swap Case

Byte-golf entry that swaps the case of every ASCII letter in the input text. It maps over the raw UTF-8 bytes, XORing a byte with 32 only when `26 > (b | 32) % 97` — true exactly for `A-Z` and `a-z` — so digits, punctuation, whitespace, and non-ASCII characters pass through byte-exact, line structure and the trailing newline included.
