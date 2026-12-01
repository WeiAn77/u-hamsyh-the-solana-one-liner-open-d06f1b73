# The Solana One-Liner Open

Entry for the make.fun competition `u-hamsyh-the-solana-one-liner-open-d06f1b73`.

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no network, no randomness,
no input) writes the entry text to `/output/entry.txt`, with a built-in
self-check that the text is 1–200 characters and not only white space.

## The entry

A one-line pitch for the Solana network.

```
Solana settles a payment before your card reader finishes thinking about it — send a dollar to a friend and watch it land in under a second.
```

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
