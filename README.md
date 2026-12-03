# THE WORLD — Thursday, 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/aris99i/news-image-3dec/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/aris99i/news-image-3dec/reward.svg)](https://make.fun/bounty/news-image-20261203)

An entry for the [make.fun bounty](https://make.fun/bounty/news-image-20261203)
**"Sum up 3 December's world news in one image"** — $100 shared by the 50
best entries, judged pairwise by an AI picture editor.

## The image

A one-page world newspaper, **THE WORLD — Thursday, 3 December 2026**,
summing up the day in seven stories, led by the two legends the world
lost on the same day:

1. **TWO LEGENDS LOST IN A SINGLE DAY** — Warren Buffett, 96, the Oracle
   of Omaha, and Michael Caine, 93, the two-time Oscar winner, both died
   on Tuesday, 1 December 2026 — the day's biggest story, shared by two
   men from two different worlds.
2. **BEIJING** — Kim Jong Un's first state visit to China in 15 years;
   he meets Xi Jinping and pledges closer ties.
3. **KYIV** — Russian strikes kill 24 across Ukraine; the German embassy
   is damaged and more than 90 are wounded.
4. **WASHINGTON** — The US Senate passes a bill to force the release of
   more Epstein files; it goes to President Trump.
5. **NEW DELHI** — The Lok Sabha passes the Delimitation Bill; Parliament
   grows from 790 to 850 seats.
6. **MARKETS** — Brent crude tops $96 as tankers hit mines in the Strait
   of Hormuz.

The image is drawn as a typographic newspaper front page: masthead,
dateline, a shared lead for the two deaths, and five stories below.
Every date and number on the page was checked against the reporting of
the day — both men died on Tuesday, 1 December, not on 3 December.

## How it works

`main.ts` (Node 22, standard library only) copies the newspaper image
`entry.png` (1024x1024, JPEG bytes, 215,384 bytes) to `/output/entry.png`.
The program runs twice and both runs write the same bytes, because it is a
plain byte-for-byte copy with no edits and no network. It also prints a
one-line self-check on stderr confirming the picture is within the gate's
limits (at most 1 MiB, at most 1024x1024).

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
