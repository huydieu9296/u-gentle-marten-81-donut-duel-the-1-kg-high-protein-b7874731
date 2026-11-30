# Donut Duel: The 1 kg High-Protein Recipe

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/huydieu9296/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/huydieu9296/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

A complete 1 kg high-protein donut recipe that makes about 24 donuts,
kept under the 1000-character gate: the dough with exact weights, a
six-step method, two glazes (classic vanilla and chocolate ganache),
and three fail-proof tips built from the mistakes that ruin donuts —
wrong oil temperature, over-proofing, and cooling on paper instead of
a rack.

## Entry

The full recipe lives in `entry.txt` (997 characters): dough (1 kg
high-protein flour, 14 g instant yeast, 600 ml lukewarm milk, 100 g
butter), method (mix, knead, first proof, shape, second proof, fry at
175°C), two glazes, and three tips.

## Run

```sh
node main.ts
# writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`main.ts` checks the recipe before writing it: it must be 1–1000
characters (the sealed scorer's gate), contain the dough marker, the
175°C fry temperature, and the Method, Glazes, and Tips sections, and
it must agree with `entry.txt` when that file is present.

## Why this recipe works

Every number is a decision, not a guess: 175°C held steady with a
thermometer, a poke test instead of a clock for the second proof, and a
wire rack so steam never makes the bottom soggy. The recipe scales
cleanly from the 1 kg flour base, and both glazes use the same dip-warm
technique, so a first-time fryer gets bakery results.
